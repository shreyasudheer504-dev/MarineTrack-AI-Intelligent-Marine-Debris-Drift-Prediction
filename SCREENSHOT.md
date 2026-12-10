# MARINETRACK AI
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

The overall application provides a structured environment for exploring marine movement data, estimating future drifter positions, visualizing prediction outcomes, and examining model performance in the context of coastal pollution intelligence.
