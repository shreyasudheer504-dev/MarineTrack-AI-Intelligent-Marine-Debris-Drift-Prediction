
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
import xarray as xr
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(__file__)

FRONTEND_DIR = os.path.abspath(
    os.path.join(BASE_DIR, "..", "06_Frontend")
)

MODEL_PATH = os.path.join(
    BASE_DIR, "..", "04_Trained_Models",
    "random_forest_drifter_model.pkl"
)

COPERNICUS_PATH = os.environ.get(
    "COPERNICUS_DATA_PATH",
    os.path.join(
        BASE_DIR, "..", "01_Datasets",
        " 02_Copernicus_Marine_Data",
        "copernicus_kerala_ocean_combined_final.nc"
    )
)

model = joblib.load(MODEL_PATH)

# Copernicus data is optional for starting the backend.
# Set COPERNICUS_DATA_PATH to enable ocean-data predictions.
ocean_dataset = (
    xr.open_dataset(COPERNICUS_PATH)
    if os.path.isfile(COPERNICUS_PATH)
    else None
)

FEATURE_COLUMNS = [
    "latitude", "longitude", "past_ve", "past_vn",
    "uo", "vo", "thetao", "so",
    "ocean_current_speed", "past_drifter_speed"
]

# ==========================================
# AUTOMATIC NOAA TRAJECTORY INTEGRATION
# ==========================================

NOAA_PATH = os.path.join(
    BASE_DIR, "..", "03_Preprocessed_Data",
    "kerala_continuous_trajectories.csv"
)

trajectory_df = pd.read_csv(NOAA_PATH)

trajectory_df["ID"] = pd.to_numeric(
    trajectory_df["ID"], errors="coerce"
)

trajectory_df["time"] = pd.to_datetime(
    trajectory_df["time"], utc=True
)


def get_noaa_features(drifter_id, observation_time):

    current_rows = trajectory_df[
        (trajectory_df["ID"] == float(drifter_id)) &
        (trajectory_df["time"] == observation_time)
    ]

    if len(current_rows) != 1:
        raise ValueError(
            "Expected exactly one matching NOAA observation."
        )

    current = current_rows.iloc[0]

    segment_data = trajectory_df[
        (trajectory_df["ID"] == float(drifter_id)) &
        (trajectory_df["regional_segment_id"] ==
         current["regional_segment_id"])
    ].sort_values("time").reset_index(drop=True)

    current_index = segment_data.index[
        segment_data["time"] == observation_time
    ][0]

    if current_index == 0:
        raise ValueError("Previous NOAA observation is unavailable.")

    previous = segment_data.iloc[current_index - 1]

    time_seconds = (
        current["time"] - previous["time"]
    ).total_seconds()

    if time_seconds != 21600:
        raise ValueError(
            "Previous NOAA observation is not exactly 6 hours earlier."
        )

    prev_lat = float(previous["latitude"])
    prev_lon = float(previous["longitude"])
    curr_lat = float(current["latitude"])
    curr_lon = float(current["longitude"])

    earth_radius = 6371000

    mean_latitude = np.radians(
        (prev_lat + curr_lat) / 2
    )

    delta_north = (
        np.radians(curr_lat - prev_lat) * earth_radius
    )

    delta_east = (
        np.radians(curr_lon - prev_lon)
        * earth_radius
        * np.cos(mean_latitude)
    )

    past_ve = delta_east / time_seconds
    past_vn = delta_north / time_seconds

    past_drifter_speed = np.sqrt(
        past_ve**2 + past_vn**2
    )

    return {
        "latitude": curr_lat,
        "longitude": curr_lon,
        "past_ve": float(past_ve),
        "past_vn": float(past_vn),
        "past_drifter_speed": float(past_drifter_speed),
        "regional_segment_id": str(current["regional_segment_id"])
    }


@app.route("/predict_from_noaa", methods=["POST"])
def predict_from_noaa():

    try:
        if ocean_dataset is None:
            return jsonify({
                "error": "Copernicus ocean dataset is unavailable. "
                         "Configure COPERNICUS_DATA_PATH to enable this endpoint."
            }), 503

        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "A JSON object is required."
            }), 400

        required = ["drifter_id", "observation_time"]

        missing = [f for f in required if f not in data]

        if missing:
            return jsonify({
                "error": "Missing required inputs",
                "missing_features": missing
            }), 400

        try:
            drifter_id = float(data["drifter_id"])

            observation_time = pd.to_datetime(
                data["observation_time"],
                utc=True,
                errors="coerce"
            )

        except (TypeError, ValueError):
            return jsonify({
                "error": "Invalid drifter ID or timestamp."
            }), 400

        if not np.isfinite(drifter_id) or pd.isna(observation_time):
            return jsonify({
                "error": "Invalid drifter ID or timestamp."
            }), 400

        noaa = get_noaa_features(
            drifter_id,
            observation_time
        )

        latitude = noaa["latitude"]
        longitude = noaa["longitude"]

        previous_day = (
            observation_time - pd.Timedelta(days=1)
        ).date()

        copernicus_date = np.datetime64(str(previous_day))

        if copernicus_date not in ocean_dataset.time.values:
            return jsonify({
                "error": "Previous-day Copernicus data is unavailable.",
                "requested_date": str(previous_day)
            }), 400

        ocean = ocean_dataset.sel(
            time=copernicus_date,
            latitude=latitude,
            longitude=longitude,
            method="nearest"
        ).isel(depth=0)

        uo = float(ocean["uo"].values)
        vo = float(ocean["vo"].values)
        thetao = float(ocean["thetao"].values)
        so = float(ocean["so"].values)

        ocean_current_speed = float(
            np.sqrt(uo**2 + vo**2)
        )

        feature_values = {
            "latitude": latitude,
            "longitude": longitude,
            "past_ve": noaa["past_ve"],
            "past_vn": noaa["past_vn"],
            "uo": uo,
            "vo": vo,
            "thetao": thetao,
            "so": so,
            "ocean_current_speed": ocean_current_speed,
            "past_drifter_speed": noaa["past_drifter_speed"]
        }

        input_data = pd.DataFrame(
            [[feature_values[f] for f in FEATURE_COLUMNS]],
            columns=FEATURE_COLUMNS
        )

        prediction = model.predict(input_data)

        delta_lat = float(prediction[0][0])
        delta_lon = float(prediction[0][1])

        return jsonify({
            "status": "success",
            "forecast_interval": "6 hours",
            "drifter_id": str(data["drifter_id"]),
            "observation_time": observation_time.isoformat(),
            "regional_segment_id": noaa["regional_segment_id"],
            "noaa_movement_features": {
                "past_ve": noaa["past_ve"],
                "past_vn": noaa["past_vn"],
                "past_drifter_speed": noaa["past_drifter_speed"]
            },
            "copernicus_date": str(previous_day),
            "ocean_conditions": {
                "uo": uo,
                "vo": vo,
                "thetao": thetao,
                "so": so,
                "ocean_current_speed": ocean_current_speed
            },
            "predicted_displacement": {
                "latitude": delta_lat,
                "longitude": delta_lon
            },
            "predicted_next_position": {
                "latitude": latitude + delta_lat,
                "longitude": longitude + delta_lon
            }
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 400

    except Exception as e:
        app.logger.exception("Automatic NOAA prediction failed")
        return jsonify({"error": str(e)}), 500



@app.route("/dashboard/")
def dashboard():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/dashboard/<path:filename>")
def dashboard_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "project": "MarineTrack AI",
        "message": "MarineTrack AI backend is running!",
        "model": "Random Forest",
        "status": "Active"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({"error": "A JSON object is required."}), 400

        missing = [
            f for f in FEATURE_COLUMNS if f not in data
        ]

        if missing:
            return jsonify({
                "error": "Missing required features",
                "missing_features": missing
            }), 400

        input_data = pd.DataFrame(
            [[data[f] for f in FEATURE_COLUMNS]],
            columns=FEATURE_COLUMNS
        ).apply(pd.to_numeric, errors="coerce")

        if not np.isfinite(input_data.to_numpy()).all():
            return jsonify({
                "error": "All features must contain valid finite numbers."
            }), 400

        prediction = model.predict(input_data)

        delta_lat = float(prediction[0][0])
        delta_lon = float(prediction[0][1])

        return jsonify({
            "status": "success",
            "forecast_interval": "6 hours",
            "predicted_displacement": {
                "latitude": delta_lat,
                "longitude": delta_lon
            },
            "predicted_next_position": {
                "latitude": float(data["latitude"]) + delta_lat,
                "longitude": float(data["longitude"]) + delta_lon
            }
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/predict_with_ocean_data", methods=["POST"])
def predict_with_ocean_data():
    try:
        if ocean_dataset is None:
            return jsonify({
                "error": "Copernicus ocean dataset is unavailable. "
                         "Configure COPERNICUS_DATA_PATH to enable this endpoint."
            }), 503

        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({"error": "A JSON object is required."}), 400

        required = [
            "latitude", "longitude", "observation_time",
            "past_ve", "past_vn", "past_drifter_speed"
        ]

        missing = [f for f in required if f not in data]

        if missing:
            return jsonify({
                "error": "Missing required inputs",
                "missing_features": missing
            }), 400

        values = pd.to_numeric(
            pd.Series({
                f: data[f] for f in [
                    "latitude", "longitude",
                    "past_ve", "past_vn",
                    "past_drifter_speed"
                ]
            }),
            errors="coerce"
        )

        if not np.isfinite(values.to_numpy()).all():
            return jsonify({
                "error": "Movement and coordinate inputs must be finite numbers."
            }), 400

        latitude = float(values["latitude"])
        longitude = float(values["longitude"])

        if not -90 <= latitude <= 90 or not -180 <= longitude <= 180:
            return jsonify({"error": "Invalid coordinates."}), 400

        observation_time = pd.to_datetime(
            data["observation_time"], utc=True, errors="coerce"
        )

        if pd.isna(observation_time):
            return jsonify({
                "error": "Invalid observation_time. Provide an ISO date/time."
            }), 400

        previous_day = (
            observation_time - pd.Timedelta(days=1)
        ).date()

        copernicus_date = np.datetime64(str(previous_day))

        if copernicus_date not in ocean_dataset.time.values:
            return jsonify({
                "error": "Previous-day Copernicus data is unavailable.",
                "requested_date": str(previous_day)
            }), 400

        ocean = ocean_dataset.sel(
            time=copernicus_date,
            latitude=latitude,
            longitude=longitude,
            method="nearest"
        ).isel(depth=0)

        uo = float(ocean["uo"].values)
        vo = float(ocean["vo"].values)
        thetao = float(ocean["thetao"].values)
        so = float(ocean["so"].values)

        ocean_current_speed = float(np.sqrt(uo**2 + vo**2))

        feature_values = {
            "latitude": latitude,
            "longitude": longitude,
            "past_ve": float(values["past_ve"]),
            "past_vn": float(values["past_vn"]),
            "uo": uo,
            "vo": vo,
            "thetao": thetao,
            "so": so,
            "ocean_current_speed": ocean_current_speed,
            "past_drifter_speed": float(values["past_drifter_speed"])
        }

        input_data = pd.DataFrame(
            [[feature_values[f] for f in FEATURE_COLUMNS]],
            columns=FEATURE_COLUMNS
        )

        prediction = model.predict(input_data)

        delta_lat = float(prediction[0][0])
        delta_lon = float(prediction[0][1])

        return jsonify({
            "status": "success",
            "forecast_interval": "6 hours",
            "copernicus_date": str(previous_day),
            "ocean_conditions": {
                "uo": uo,
                "vo": vo,
                "thetao": thetao,
                "so": so,
                "ocean_current_speed": ocean_current_speed
            },
            "predicted_displacement": {
                "latitude": delta_lat,
                "longitude": delta_lon
            },
            "predicted_next_position": {
                "latitude": latitude + delta_lat,
                "longitude": longitude + delta_lon
            }
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
