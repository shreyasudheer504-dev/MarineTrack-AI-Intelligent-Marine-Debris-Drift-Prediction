# MarineTrack AI
## AI-Powered Marine Debris Drift Prediction & Coastal Pollution Intelligence System

### 1. Project Overview

MarineTrack AI is a machine-learning-based system designed
to predict marine drifter movement and support coastal
pollution intelligence.

It integrates NOAA Global Drifter Program observations
with Copernicus Marine ocean conditions to estimate
future drifter positions.

### 2. Main Objectives

- Analyze marine drifter trajectories.
- Integrate ocean current and environmental features.
- Predict six-hour future displacement.
- Visualize current and predicted positions.
- Present model evaluation and prediction history.

### 3. System Architecture

Data Sources:
- NOAA Global Drifter Program
- Copernicus Marine Service

Data Processing:
- Trajectory processing
- Regional segmentation
- Ocean feature extraction
- Feature preparation

Machine Learning:
- Random Forest Regressor
- XGBoost comparison
- Grouped cross-validation
- Model evaluation

Backend:
- Python
- Flask
- Pandas
- NumPy
- Xarray
- Joblib

Frontend:
- HTML
- CSS
- JavaScript
- Chart.js
- Leaflet

### 4. Model Information

Selected model: Random Forest Regressor

Number of input features: 10

Forecast interval: 6 hours

Previously recorded evaluation:
- Mean test error: approximately 3.071 km
- Median test error: approximately 2.850 km
- Persistence baseline: approximately 5.675 km

These are recorded project evaluation results, not
guarantees of future prediction accuracy.

### 5. Input Features

1. latitude
2. longitude
3. past_ve
4. past_vn
5. uo
6. vo
7. thetao
8. so
9. ocean_current_speed
10. past_drifter_speed

### 6. Backend API Endpoints

GET /
- Backend health information.

POST /predict_from_noaa
- Accepts drifter_id and observation_time.
- Extracts NOAA movement features.
- Retrieves previous-day Copernicus conditions.
- Returns predicted next position.

POST /predict
- Accepts all ten model features directly.

POST /predict_with_ocean_data
- Accepts movement and coordinate inputs.
- Retrieves ocean conditions and predicts displacement.

GET /dashboard/
- Serves the frontend dashboard.

### 7. Dashboard Features

- Marine drifter prediction form
- Current and predicted coordinates
- Live ocean map
- Forecast route visualization
- Ocean conditions
- Model comparison charts
- Feature importance
- Drifter performance
- Prediction history

### 8. Project Evaluation

Previously recorded results:
- Training samples: 1,130
- Testing samples: 652
- Grouped training drifters: 17
- Unseen testing drifters: 5
- Grouped cross-validation Random Forest error:
  approximately 3.479 km

### 9. Important Project Limitations

- NOAA drifters are proxies for ocean transport,
  not direct measurements of plastic debris.
- Copernicus daily mean ocean conditions are used
  with a previous-day temporal approximation.
- Nearest-grid-cell extraction is used.
- Model performance on unseen drifters may differ
  from the recorded evaluation.

### 10. Project Directory

MarineTrack_AI/
- 01_Datasets/
- 02_Colab_Notebooks/
- 03_Preprocessed_Data/
- 04_Trained_Models/
- 05_Backend/
- 06_Frontend/
- 07_Reports/
- 08_Documentation/

### 11. Execution

1. Mount Google Drive in Google Colab.
2. Install the required Python dependencies.
3. Ensure the datasets and trained model are available.
4. Start the Flask backend using app.py.
5. Open the dashboard through the /dashboard/ route.
6. Submit a valid NOAA drifter ID and UTC observation time.

### 12. Project Status

The main model, backend prediction workflow,
and dashboard prediction workflow have been tested.

Final documentation and backup verification
remain part of project finalization.
