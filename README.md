# MARINETRACK AI

### AI-Powered Marine Debris Drift Prediction & Coastal Pollution Intelligence System

MarineTrack AI uses machine learning, NOAA drifter trajectories, and Copernicus Marine ocean data to estimate marine drifter movement.

## Key Features
- Marine drifter trajectory analysis
- NOAA and Copernicus Marine data integration
- Ocean current feature extraction
- Six-hour-ahead position prediction
- Random Forest and XGBoost models
- Flask REST API
- Interactive dashboard with map visualization

## Model Performance
| Model | Evaluation | Mean Error |
|---|---|---:|
| Random Forest | Independent Test | 3.071 km |
| XGBoost | Independent Test | 3.332 km |
| Random Forest | Grouped 5-Fold CV | 3.479 km |
| XGBoost | Grouped 5-Fold CV | 3.710 km |

Random Forest achieved 45.88% improvement over the independent-test persistence baseline.

## Dataset
- Training observations: 1,130
- Testing observations: 652
- Test drifters: 5
- Input features: 10

## Technologies
Python, Pandas, NumPy, Scikit-learn, XGBoost, Xarray, Flask, HTML, CSS, JavaScript, Leaflet and Google Colab.

## Project Structure
- 02_Colab_Notebooks/
- 03_Preprocessed_Data/
- 04_Trained_Models/
- 05_Backend/
- 06_Frontend/
- 07_Reports/
- 08_Documentation/

## Installation
Clone the repository:

    git clone https://github.com/YOUR_USERNAME/MarineTrack-AI.git
    cd MarineTrack-AI

Install dependencies:

    pip install -r requirements.txt

Start the backend:

    python 05_Backend/app.py

Open http://127.0.0.1:5000/dashboard/

## Data Requirements
Large raw Copernicus NetCDF datasets are not included. Download and configure the required ocean data before running the backend.

## Limitations
- Drifter trajectories are proxies for ocean transport, not direct plastic debris measurements.
- Ocean variables use the nearest Copernicus grid cell.
- Daily ocean data are paired with previous-day observations.
- Evaluation uses a limited number of held-out drifters.

## Future Enhancements
- Satellite-based marine debris observations
- Real-time ocean data integration
- Expanded geographic coverage
- Deep learning trajectory forecasting

## Author
**Shreya Sudheer U**

B.Tech Computer Science and Engineering

GitHub: https://github.com/shreyasudheer504-dev