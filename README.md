# MarineTrack-AI-Intelligent-Marine-Debris-Drift-Prediction
An AI-powered marine intelligence system that combines NOAA drifter trajectories, Copernicus Marine ocean data, and machine learning to predict six-hour-ahead ocean drift patterns. Features Random Forest and XGBoost models, ocean condition analysis, Flask REST APIs, and an interactive geospatial dashboard for coastal pollution intelligence.
#  MARINETRACK AI
## Intelligent Marine Debris Drift Prediction & Coastal Pollution Intelligence System

**<p align="center">**
   An AI-powered platform for ocean transport analysis, marine drifter trajectory prediction, and coastal pollution intelligence. 
</p>

## SCREENSHOT DOCUMENTATION AND SYSTEM INTERFACE DESCRIPTION

### 1. MAIN DASHBOARD – REAL-TIME MARINE MONITORING

![a](screenshots/a1.jpeg)

The Main Dashboard serves as the central monitoring interface of the MarineTrack AI system. It provides an integrated overview of marine drifter observations, ocean movement, prediction performance, and important system information. The dashboard is designed to present multiple categories of information in a structured and visually accessible format, allowing users to understand the current state of the marine monitoring system without navigating through individual modules.

The Drifter Status panel displays important dataset statistics, including the total number of observations, training observations, test observations, and the number of test drifters. These values provide an overview of the data used for developing and evaluating the prediction model. The Live Ocean Map occupies the central section of the dashboard and provides a geographical representation of marine movement. It includes current and predicted position markers connected through a forecast route, allowing users to visualize the movement of a selected drifter.

The Statistics panel presents a comparison of prediction performance between different models, including Random Forest, XGBoost, and the Persistence Baseline. The displayed values represent their respective mean prediction errors in kilometers. The Warnings panel provides information about prediction records, data limitations, and model validation status.

The dashboard also includes navigation options for Fleet Overview, Routes, Reports, Alerts, and Settings. These separate modules allow users to access more detailed information while maintaining the dashboard as the primary monitoring interface.

Overall, this screen acts as the main control center of MarineTrack AI by combining geographical visualization, dataset statistics, model performance information, and system alerts into a single interface.

### 2. DASHBOARD – MODEL ANALYTICS AND PREDICTION HISTORY

![a](screenshots/a2.jpeg)

This screenshot presents the lower analytical section of the Main Dashboard, which focuses on model performance, ocean conditions, individual drifter information, and prediction history. It provides a more detailed understanding of how the prediction system performs and how marine movement information is represented.

The Drifter Details panel displays information about a selected ocean drifter, including its identification number, availability status, data source, geographical region, and observation unit. This helps users identify the drifter associated with the displayed monitoring information.

The Model Analytics section provides a graphical comparison of prediction errors across different models. Bar charts are used to represent the mean prediction error in kilometers, while a circular performance indicator highlights the selected Random Forest model's reported mean test error of 3.07 km. These visualizations make it easier to compare model performance and understand the relative accuracy of the selected prediction approach.

The Ocean Conditions panel presents environmental information such as sea temperature, eastward and northward current components, and salinity. These parameters are important for understanding the oceanographic conditions associated with marine drifter movement. The panel also identifies Copernicus Marine Service as the source of oceanographic information.

The Drifter Performance section provides a comparison of prediction errors for individual drifters. This helps identify variations in model performance across different drifter records rather than relying exclusively on an overall performance value.

At the bottom of the dashboard, the Drifter-wise Mean Prediction Error chart presents individual prediction error values, while the Prediction History table maintains a record of previously generated predictions. In the displayed example, Drifter ID 81938 has a completed prediction associated with the observation timestamp 2010-05-21 06:00.

This section provides analytical support for the monitoring system by combining individual drifter information, environmental parameters, model evaluation, and prediction history.

### 3. FLEET OVERVIEW – GEOSPATIAL INTELLIGENCE

![a](screenshots/a3.jpeg)

The Fleet Overview module provides a dedicated geographical visualization interface for examining the spatial distribution of marine drifters and understanding their geographical context. It is designed as a separate map-based page rather than displaying the geographical visualization exclusively within the Main Dashboard.

The interface contains a Geospatial Intelligence panel with an interactive Leaflet map integrated using OpenStreetMap as its geographical tile provider. The map provides geographical information about the Indian Ocean region, including surrounding coastal areas, islands, and oceanic locations. Users can interact with the map using the zoom controls to examine geographical regions at different levels of detail.

Leaflet is used to render the interactive map within the frontend, while the OpenStreetMap tile service provides the underlying geographical representation. The map is initialized independently from the map available on the Main Dashboard. This separation allows the Fleet Overview module and the Dashboard to maintain their own map instances.

The Fleet Overview page is intended to serve as the geographical workspace for marine drifter visualization and future integration of observed trajectories and predicted movement paths. The current implementation establishes the interactive map interface and its geographical foundation.

This module improves the geographical organization of the system by providing a dedicated space for marine spatial analysis and visualization.

### 4. DRIFTER PREDICTION – MARINE MOVEMENT FORECASTING

![a](screenshots/a4.jpeg)

The Drifter Prediction module is one of the primary functional components of MarineTrack AI. It allows users to generate predictions of future marine drifter positions using historical movement observations and oceanographic information.

The interface contains a Drifter Forecast panel with two main input fields: Drifter ID and Observation Time (UTC). The user provides the identification number of a marine drifter and selects the corresponding observation timestamp. These inputs allow the backend to identify the relevant historical observation and retrieve the associated movement information.

In the displayed example, Drifter ID 81938 is selected with an observation timestamp of 21 May 2010 at 06:00 UTC. When the user selects the Generate Prediction button, the frontend sends the input information to the Flask backend through the prediction API.

The backend retrieves the corresponding NOAA drifter observation and extracts the relevant movement features. It also accesses the available Copernicus oceanographic information, including ocean current components, temperature, and salinity. These features are organized into the required input structure and passed to the trained Random Forest prediction model.

The model generates the predicted latitude and longitude displacement for the next six-hour forecast interval. The resulting displacement is combined with the current geographical coordinates to calculate the predicted future position.

After successful processing, the interface displays a confirmation message indicating that the prediction has been generated successfully. It presents the Current Position and Predicted Position in separate information cards for easy comparison.

In the demonstrated test, the current position is latitude 8.6190 and longitude 74.0280, while the predicted position is latitude 8.6092 and longitude 74.0019.

This module demonstrates the integration of historical marine observations, oceanographic environmental features, machine learning inference, and frontend visualization within a single prediction workflow.

### 5. REPORTS – MODEL ANALYTICS AND FEATURE IMPORTANCE

![a](screenshots/a5.jpeg)

The Reports module provides a dedicated analytical interface for examining machine learning model performance and understanding the contribution of different input features to marine drifter movement prediction.

The Model Comparison section presents a graphical comparison of different prediction approaches. It includes Random Forest, XGBoost, and Persistence Baseline results, with mean prediction error measured in kilometers. The graphical representation allows users to compare the performance of the selected machine learning model against alternative approaches and a baseline method.

The Feature Importance section illustrates the relative contribution of individual input features to the prediction model. The displayed features include past northward velocity (past_vn), past eastward velocity (past_ve), past drifter speed, ocean current components, temperature, salinity, latitude, longitude, and ocean current speed.

The horizontal bar chart provides a visual comparison of feature importance values. In the displayed result, past_vn has the highest feature importance, followed by past_ve and past_drifter_speed. This indicates that historical movement information contributes significantly to the model's predictions.

The Reports module supports model interpretation and performance evaluation by presenting numerical model results and feature contribution information in a graphical format. It helps users understand not only which model is being used but also which input features have a greater influence on its predictions.

### 6. ALERTS – MODEL VALIDATION AND PERFORMANCE MONITORING

![a](screenshots/a6.jpeg)

The Alerts module provides a centralized interface for reviewing important warnings, model validation information, and experimental performance results. Its purpose is to make potential data limitations and model evaluation information visible to users.

The Active Warnings section displays three categories: Prediction Records, Data Limitations, and Model Validation. These entries communicate the current status of prediction records, identify data-related limitations that may require attention, and indicate the validation information associated with the prediction system.

The Validation Performance section presents a comparison between Random Forest and XGBoost across five validation folds. The line chart displays the mean prediction error in kilometers for each fold. The two models are represented using separate lines, allowing users to compare their performance across the different validation partitions.

The Model Ablation Study section compares the performance of the Full Model against a Movement Only configuration. The grouped bar chart displays their prediction errors across the five folds. This comparison helps examine the contribution of additional oceanographic information beyond historical movement features.

The Alerts module therefore supports model evaluation by combining warning information, cross-validation results, and ablation analysis. These visualizations provide a clearer understanding of the model's behavior and the importance of different feature groups.

### 7. SETTINGS – SYSTEM MONITORING

![a](screenshots/a7.jpeg)

The Settings module provides a system-level monitoring interface for checking the configuration status of important MarineTrack AI components. Unlike the prediction and analytical modules, this page focuses on displaying the availability and configuration of the major system services.

The System Status panel presents four important components: Prediction API, Leaflet Map, Prediction Model, and Data Sources.

The Prediction API entry indicates that the prediction service is configured and available for handling requests from the frontend. The Leaflet Map entry indicates that the geographical visualization component has been configured within the application.

The Prediction Model entry identifies Random Forest as the selected machine learning model used by the system. The Data Sources entry identifies NOAA GDP and Copernicus Marine as the sources associated with historical marine drifter observations and oceanographic environmental information.

This page provides a consolidated view of the major system components and their configuration status. It helps users understand the technical services supporting the application and provides a convenient reference for monitoring the overall system setup.

### CONCLUSION

The seven screenshots collectively demonstrate the major user-facing components of MarineTrack AI, beginning with the central monitoring dashboard and extending to geospatial visualization, marine movement prediction, model analytics, validation monitoring, and system configuration.

Each module performs a distinct role within the application. The Dashboard provides an integrated overview, Fleet Overview establishes the geographical visualization interface, Drifter Prediction generates future movement estimates, Reports presents model performance and feature importance, Alerts provides validation and warning information, and Settings displays the configuration status of the major system components.

Together, these interfaces demonstrate the integration of NOAA marine drifter observations, Copernicus oceanographic information, a Random Forest machine learning model, Flask backend services, and an interactive web-based frontend.

---

##  1. Project Overview

**MarineTrack AI** is an intelligent marine data analysis and prediction system designed to study ocean transport patterns and estimate the future movement of marine drifters using machine learning and oceanographic environmental data.

The project integrates historical trajectory observations from the **NOAA Global Drifter Program** with oceanographic variables from **Copernicus Marine** to develop a predictive framework for estimating future drifter positions.

By combining trajectory-based movement features with ocean current velocity, sea water temperature, and salinity, the system provides six-hour-ahead position predictions through trained machine learning models.

The project also includes a Flask-based backend and an interactive web dashboard that displays predictions, ocean conditions, model performance, and geospatial visualizations.

###  2. Project Objectives

- Analyze historical ocean drifter trajectories.
- Integrate oceanographic data with marine movement observations.
- Extract meaningful environmental and movement-related features.
- Develop machine learning models for future position prediction.
- Compare Random Forest and XGBoost prediction performance.
- Build a backend API for real-time prediction requests using available historical observations.
- Develop an interactive dashboard for visualizing predictions and ocean conditions.
- Explore how ocean transport analysis can support marine debris drift research and coastal pollution intelligence.

---

##  3. Key Features

### 3.1 Marine Drifter Trajectory Analysis
- Processes historical NOAA drifter observations.
- Analyzes latitude, longitude, and observation timestamps.
- Identifies continuous trajectory segments.
- Extracts previous movement information.

### 3.2 Oceanographic Data Integration
- Integrates Copernicus Marine ocean data.
- Extracts environmental variables from the nearest ocean grid cell.
- Uses ocean current velocity, temperature, and salinity.
- Calculates ocean current speed.

### 3.3 Machine Learning Prediction
- Random Forest displacement prediction.
- XGBoost model comparison.
- Ten-feature prediction input.
- Six-hour-ahead position estimation.

### 3.4 Interactive Web Dashboard
- Marine drifter prediction interface.
- Current and predicted geographic coordinates.
- Ocean condition visualization.
- Interactive map.
- Prediction history.
- Model comparison and performance analytics.

### 3.5 Backend API
- Flask REST API.
- Historical drifter observation lookup.
- Oceanographic feature extraction.
- Prediction response generation.
- Input validation and error handling.

---

## 4. System Architecture

The system follows a data-processing, feature-engineering, model-training, and prediction architecture.

```text
             DATA SOURCES
                   |
          +--------+--------+
          |                 |
     NOAA Drifter       Copernicus
        Data            Marine Data
          |                 |
          v                 v
    Trajectory          Ocean Data
    Processing          Extraction
          |                 |
          +--------+--------+
                   |
                   v
           FEATURE ENGINEERING
                   |
                   v
          MODEL-READY DATASET
                   |
                   v
          MACHINE LEARNING
           +---------------+
           |               |
       Random Forest     XGBoost
           |               |
           +-------+-------+
                   |
                   v
           SELECTED MODEL
             Random Forest
                   |
                   v
             FLASK BACKEND
                   |
                   v
           PREDICTION API
                   |
                   v
          WEB DASHBOARD
           +---------------+
           |               |
       Prediction       Map and Ocean
        Results          Conditions
```

### System Workflow

1. Historical NOAA drifter data is collected and processed.
2. Trajectory observations are cleaned and organized into continuous segments.
3. Copernicus Marine environmental data is extracted.
4. Movement and oceanographic features are combined.
5. Training and testing datasets are prepared.
6. Random Forest and XGBoost models are trained and evaluated.
7. The selected model is saved for backend integration.
8. The Flask application receives prediction requests.
9. The backend extracts the required historical and oceanographic features.
10. The model estimates the next drifter position.
11. The frontend displays the prediction and related ocean conditions.

---

##  5. Dataset Description

The project uses two primary sources of data.

### 5.1 NOAA Global Drifter Program

The NOAA Global Drifter Program provides historical ocean drifter observations.

The project uses these observations to analyze marine movement patterns and construct trajectory-based prediction samples.

Important data fields include:

| Feature | Description |
|---|---|
| ID | Unique drifter identifier |
| Latitude | Geographic latitude |
| Longitude | Geographic longitude |
| Time | Observation timestamp |
| ve | Eastward movement velocity |
| vn | Northward movement velocity |

### 5.2 Copernicus Marine Data

Copernicus Marine provides oceanographic environmental variables used to represent ocean conditions.

The project integrates the following variables:

| Variable | Description |
|---|---|
| uo | Eastward ocean current velocity |
| vo | Northward ocean current velocity |
| thetao | Sea water potential temperature |
| so | Sea water salinity |
| ocean_current_speed | Calculated ocean current speed |

Ocean current speed is calculated using:

\[
CurrentSpeed = \sqrt{uo^2 + vo^2}
\]

### 5.3 Dataset Summary

| Dataset | Number of observations |
|---|---:|
| Training dataset | 1,130 |
| Testing dataset | 652 |
| Total model-ready samples | 1,782 |
| Held-out test drifters | 5 |

The model-ready dataset contains ten input features and two target coordinates.

---

##  6. Data Preprocessing and Feature Engineering

Data preprocessing is performed to ensure that trajectory observations and environmental information can be combined consistently.

### 6.1 Data Cleaning
- Inspection of missing values.
- Removal or handling of invalid observations.
- Timestamp conversion and chronological sorting.
- Drifter identification and trajectory segmentation.

### 6.2 Trajectory Processing

Historical observations are organized by drifter ID and time.

Continuous trajectory segments are used to avoid creating movement pairs across large observation gaps.

Previous observations are used to derive movement-related information.

### 6.3 Ocean Feature Extraction

For each prediction sample, the system extracts environmental variables from the nearest Copernicus Marine grid cell.

The oceanographic features include:

- Eastward current velocity.
- Northward current velocity.
- Sea water temperature.
- Sea water salinity.
- Ocean current speed.

The previous-day ocean data are used for feature construction to reduce look-ahead bias.

### 6.4 Final Model Input Features

The trained model uses ten input features:

| No. | Feature | Description |
|---:|---|---|
| 1 | latitude | Current latitude |
| 2 | longitude | Current longitude |
| 3 | past_ve | Previous eastward velocity |
| 4 | past_vn | Previous northward velocity |
| 5 | uo | Eastward ocean current |
| 6 | vo | Northward ocean current |
| 7 | thetao | Sea water temperature |
| 8 | so | Sea water salinity |
| 9 | ocean_current_speed | Ocean current magnitude |
| 10 | past_drifter_speed | Previous drifter speed |

### 6.5 Prediction Targets

The model predicts:

- Target latitude.
- Target longitude.

These coordinates represent the estimated future drifter position.

---

##  7. Machine Learning Methodology

Two machine learning algorithms were evaluated.

### 7.1 Random Forest Regressor

Random Forest is an ensemble learning algorithm that combines predictions from multiple decision trees.

In this project, it is used to estimate future latitude and longitude displacement from the ten input features.

**Advantages:**
- Handles nonlinear relationships.
- Supports multiple input features.
- Reduces dependence on an individual decision tree.
- Provides feature importance estimates.

### 7.2 XGBoost Regressor

XGBoost is a gradient boosting algorithm that builds an ensemble of decision trees sequentially.

Each new tree attempts to improve the prediction errors of the previous ensemble.

**Advantages:**
- Efficient gradient boosting.
- Captures nonlinear feature relationships.
- Supports regression tasks.
- Provides a useful comparison with Random Forest.

### 7.3 Model Selection

Random Forest was selected as the final prediction model based on its lower mean prediction error in the independent test evaluation and grouped cross-validation experiments.

---

##  8. Model Evaluation and Results

Model performance was evaluated using geographic prediction error in kilometers.

### 8.1 Independent Test Set Results

| Model | Mean Error | Median Error |
|---|---:|---:|
| Random Forest | 3.071 km | 2.850 km |
| XGBoost | 3.332 km | 3.087 km |

Random Forest achieved a lower mean and median prediction error than XGBoost on the independent test set.

Its improvement over the independent-test persistence baseline was **45.88%**.

### 8.2 Grouped 5-Fold Cross-Validation

Grouped cross-validation was used to evaluate model performance across different drifter groups.

| Model | Average Mean Error |
|---|---:|
| Random Forest | 3.479 km |
| XGBoost | 3.710 km |
| Persistence Baseline | 6.980 km |

Random Forest achieved a **50.16% improvement** over the grouped cross-validation persistence baseline.

### 8.3 Feature Importance

The Random Forest model produced the following feature importance values:

| Feature | Importance |
|---|---:|
| past_vn | 0.5086 |
| past_ve | 0.2597 |
| past_drifter_speed | 0.0776 |
| vo | 0.0307 |
| thetao | 0.0266 |
| so | 0.0219 |
| latitude | 0.0215 |
| uo | 0.0192 |
| ocean_current_speed | 0.0171 |
| longitude | 0.0169 |

The previous northward and eastward movement features contribute most strongly to the model's predictions.

Feature importance represents the model's internal importance estimates; it should not be interpreted as causal influence.

---

##  9. Web Application

MarineTrack AI includes an interactive dashboard developed using HTML, CSS, JavaScript, and Leaflet.

### Dashboard Capabilities

- Drifter ID input.
- Observation time input.
- Current position display.
- Predicted next position display.
- Ocean temperature and salinity.
- Ocean current velocity.
- Interactive geographic map.
- Prediction history.
- Model performance reports.
- Model comparison visualizations.

### Prediction Workflow

1. The user enters a valid drifter ID.
2. The user enters an observation timestamp in UTC.
3. The frontend sends a request to the Flask backend.
4. The backend retrieves the corresponding historical observation.
5. Movement features are calculated.
6. Previous-day Copernicus ocean conditions are extracted.
7. The trained Random Forest model predicts the next position.
8. The API returns the prediction and ocean conditions.
9. The dashboard updates the map and prediction information.

---

##  10. Backend API

The backend is developed using Flask.

Important application endpoints include:

| Endpoint | Method | Purpose |
|---|---|---|
| `/` | GET | Backend health check |
| `/predict` | POST | Direct model prediction using input features |
| `/predict_with_ocean_data` | POST | Prediction with ocean feature integration |
| `/predict_from_noaa` | POST | Prediction using historical NOAA drifter observations |
| `/dashboard/` | GET | Serves the dashboard |

### Example Prediction Request

Endpoint:

`POST /predict_from_noaa`

Example JSON request:

```json
{
  "drifter_id": 81851,
  "observation_time": "2012-08-26T12:00:00+00:00"
}
```

The API processes the request and returns the predicted position, displacement, and oceanographic conditions.

The application requires valid historical observations and configured environmental data files.

---

##  11. Technologies and Tools

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| Scientific Computing | Xarray |
| Machine Learning | Scikit-learn, XGBoost |
| Ocean Data | NOAA, Copernicus Marine |
| Backend | Flask, Flask-CORS |
| Frontend | HTML, CSS, JavaScript |
| Map Visualization | Leaflet |
| Data Visualization | Matplotlib, Chart.js |
| Development Environment | Google Colab, VS Code |
| Model Storage | Joblib |
| Version Control | Git, GitHub |

---

##  12. Repository Structure

```text
MarineTrack_AI/
│
├── 02_Colab_Notebooks/
│   └── 01_Data_Acquisition_and_Exploration.ipynb
│
├── 03_Preprocessed_Data/
│   ├── noaa_drifters_cleaned.csv
│   ├── kerala_continuous_trajectories.csv
│   ├── noaa_valid_trajectory_segments.csv
│   ├── marinetrack_leakage_safe_dataset.csv
│   ├── train_model_ready.csv
│   └── test_model_ready.csv
│
├── 04_Trained_Models/
│   ├── random_forest_drifter_model.pkl
│   └── xgboost_drifter_model.pkl
│
├── 05_Backend/
│   └── app.py
│
├── 06_Frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── dashboard_data.json
│
├── 07_Reports/
│   ├── model_comparison_reports
│   ├── feature_importance_reports
│   ├── grouped_cv_reports
│   ├── ablation_study_reports
│   └── prediction_validation_reports
│
├── 08_Documentation/
│   └── README.md
│
├── requirements.txt
├── .gitignore
└── README.md
```

---

##  13. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/MarineTrack-AI.git
```

### Step 2: Open the Project Directory

```bash
cd MarineTrack-AI
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 5: Configure Required Data

The raw Copernicus NetCDF datasets are not included in the GitHub repository.

Download the required Copernicus Marine data and configure the dataset paths in the backend application.

The NOAA trajectory data and trained model files are included in the repository.

**Important:** The backend currently uses project-specific data paths. Update these paths to match your local project directory before running the application.

### Step 6: Start the Flask Backend

```bash
python 05_Backend/app.py
```

### Step 7: Open the Dashboard

Visit:

`http://127.0.0.1:5000/dashboard/`

---

##  14. Dashboard Screenshots

Suggested screenshots:

1. Dashboard overview.
2. Drifter prediction interface.
3. Predicted position and ocean conditions.
4. Interactive map.
5. Model comparison.
6. Feature importance visualization.

After uploading the screenshots, you can display them here:

---

##  15. Scientific Considerations and Limitations

MarineTrack AI is an experimental predictive framework.

- NOAA drifters are used as proxies for ocean transport, not direct observations of plastic waste.
- Drifter movement does not necessarily represent the behavior of all marine debris.
- Copernicus Marine values are extracted using the nearest grid cell.
- Daily ocean variables are paired with previous-day observations, which introduces temporal approximation.
- The model evaluation uses five held-out test drifters.
- Random Forest feature importance does not establish causal relationships.
- The system's predicted positions are estimates, not guaranteed future trajectories.

These limitations should be considered when interpreting predictions or using the system for coastal pollution analysis.

---

##  16. Future Enhancements

Potential future development directions include:

- Integration of satellite-based marine debris observations.
- Real-time Copernicus Marine data ingestion.
- Larger geographic coverage.
- Deep learning-based trajectory prediction.
- Graph Neural Networks for spatial ocean relationships.
- Transformer-based trajectory forecasting.
- Coastal pollution risk mapping.
- Probabilistic trajectory forecasting.
- Mobile-friendly dashboard.
- Automated alerts for potential coastal accumulation zones.

---

##  17. Developer Information

**Shreya Sudheer U**

B.Tech Computer Science and Engineering

APJ Abdul Kalam Technological University

MES College of Engineering

- LinkedIn: https://www.linkedin.com/in/shreya-sudheer-7641b9345/
- GitHub: https://github.com/shreyasudheer504-dev


---

##  18. References and Data Sources

- NOAA Global Drifter Program: https://www.aoml.noaa.gov/phod/gdp/
- Copernicus Marine Service: https://marine.copernicus.eu/
- Scikit-learn Documentation: https://scikit-learn.org/
- XGBoost Documentation: https://xgboost.readthedocs.io/
- Flask Documentation: https://flask.palletsprojects.com/
- Xarray Documentation: https://docs.xarray.dev/

---

##  19. Project Summary

MarineTrack AI demonstrates how machine learning, oceanographic datasets, and web technologies can be integrated to analyze ocean transport patterns and estimate marine drifter movement.

By combining historical trajectory information with ocean environmental features, the project provides an experimental foundation for marine debris drift research and coastal pollution intelligence.

**MarineTrack AI — Intelligent Insights for a Cleaner Ocean.**
