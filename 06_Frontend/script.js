
"use strict";

// The working MarineTrack AI backend endpoint
const API_URL = "/predict_from_noaa";

// --------------------------------------------------
// PAGE NAVIGATION
// --------------------------------------------------

const navigationLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".app-page");

function showPage(pageId) {
    const target = document.getElementById(pageId);
    if (!target) return;

    pages.forEach(page => {
        page.classList.toggle("active-page", page.id === pageId);
    });

    navigationLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === pageId
        );
    });

    const title = target.querySelector(".page-heading h1");
    const topTitle = document.getElementById("current-page-title");

    if (topTitle) {
        topTitle.textContent = title
            ? title.textContent
            : "Dashboard";
    }

    history.replaceState(null, "", "#" + pageId);

    // Leaflet must recalculate its dimensions after a hidden page
    // becomes visible.
    if (pageId === "overview" && window.marineMap) {
        setTimeout(() => {
            window.marineMap.invalidateSize();
        }, 150);
    }

    if (pageId === "geospatial-page" && window.fleetMap) {
        setTimeout(() => {
            window.fleetMap.invalidateSize();
        }, 150);
    }
}

navigationLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

const initialPage = location.hash.replace("#", "");
if (document.getElementById(initialPage)) {
    showPage(initialPage);
} else {
    showPage("overview");
}

// --------------------------------------------------
// MAP
// --------------------------------------------------

let marineMap = null;
let predictionLayer = null;

if (window.L && document.getElementById("map")) {
    marineMap = L.map("map", {
        zoomControl: true,
        attributionControl: false
    }).setView([12.4530, 74.2290], 6);

    window.marineMap = marineMap;

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(marineMap);

    predictionLayer = L.layerGroup().addTo(marineMap);
}

function drawPrediction(currentLat, currentLon, predictedLat, predictedLon) {
    if (!marineMap || !predictionLayer) return;

    predictionLayer.clearLayers();

    const currentMarker = L.circleMarker(
        [currentLat, currentLon],
        {
            radius: 7,
            color: "#ffd19a",
            weight: 2,
            fillColor: "#f28b1f",
            fillOpacity: 1
        }
    ).bindPopup("Current drifter position");

    const predictedMarker = L.circleMarker(
        [predictedLat, predictedLon],
        {
            radius: 7,
            color: "#ffe0a8",
            weight: 2,
            fillColor: "#ffb45c",
            fillOpacity: 1
        }
    ).bindPopup("Predicted drifter position");

    const route = L.polyline(
        [
            [currentLat, currentLon],
            [predictedLat, predictedLon]
        ],
        {
            color: "#f28b1f",
            weight: 3,
            dashArray: "7 6"
        }
    );

    predictionLayer.addLayer(currentMarker);
    predictionLayer.addLayer(predictedMarker);
    predictionLayer.addLayer(route);

    marineMap.fitBounds(route.getBounds(), {
        padding: [90, 90],
        maxZoom: 13,
        animate: true
    });

    // Keep both prediction markers visible above the route
    currentMarker.addTo(predictionLayer);
    predictedMarker.addTo(predictionLayer);

}

// --------------------------------------------------

// --------------------------------------------------
// FLEET OVERVIEW MAP
// --------------------------------------------------

let fleetMap = null;

if (window.L && document.getElementById("fleet-map")) {
    fleetMap = L.map("fleet-map", {
        zoomControl: true,
        attributionControl: true
    }).setView([12.4530, 74.2290], 6);

    window.fleetMap = fleetMap;

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(fleetMap);
}

// --------------------------------------------------

// CHART CONFIGURATION — REAL REPORT DATA

const chartInstances = {};

function createReportChart(id, config) {
    const canvas = document.getElementById(id);

    if (!canvas || typeof Chart === "undefined") {
        console.warn("Chart unavailable:", id);
        return;
    }

    if (chartInstances[id]) {
        chartInstances[id].destroy();
    }

    chartInstances[id] = new Chart(canvas, config);
}

async function loadDashboardReports() {
    try {
        const response = await fetch("dashboard_data.json");

        if (!response.ok) {
            throw new Error("Could not load dashboard_data.json");
        }

        const data = await response.json();

        // 1. MODEL COMPARISON
        const models = data.model_comparison || [];

        createReportChart("modelComparisonChart", {
            type: "bar",
            data: {
                labels: models.map(r => r.Model),
                datasets: [{
                    label: "Mean Error (km)",
                    data: models.map(r => Number(r.Mean_Error_km)),
                    backgroundColor: "#e69b36"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        createReportChart("reportComparisonChart", {
            type: "bar",
            data: {
                labels: models.map(r => r.Model),
                datasets: [{
                    label: "Mean Error (km)",
                    data: models.map(r => Number(r.Mean_Error_km)),
                    backgroundColor: "#e69b36"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // 2. FEATURE IMPORTANCE
        const features = data.feature_importance || [];

        createReportChart("featureImportanceChart", {
            type: "bar",
            data: {
                labels: features.map(r => r.Feature),
                datasets: [{
                    label: "Feature Importance",
                    data: features.map(r => Number(r.Importance)),
                    backgroundColor: "#e69b36"
                }]
            },
            options: {
                indexAxis: "y",
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // 3. DRIFTER PERFORMANCE
        const drifters = data.drifter_performance || [];

        createReportChart("drifterPerformanceChart", {
            type: "bar",
            data: {
                labels: drifters.map(r => String(r.ID)),
                datasets: [{
                    label: "Mean Error (km)",
                    data: drifters.map(r => Number(r.Mean_Error)),
                    backgroundColor: "#e69b36"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // 4. GROUPED CROSS-VALIDATION
        const cv = data.grouped_cv || [];

        createReportChart("validationChart", {
            type: "line",
            data: {
                labels: cv.map(r => "Fold " + r.Fold),
                datasets: [
                    {
                        label: "Random Forest (km)",
                        data: cv.map(r => Number(r.Random_Forest_Error_km)),
                        borderColor: "#e69b36",
                        tension: 0.3
                    },
                    {
                        label: "XGBoost (km)",
                        data: cv.map(r => Number(r.XGBoost_Error_km)),
                        borderColor: "#65a9d6",
                        tension: 0.3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // 5. MODEL ABLATION
        const ablation = data.ablation || [];

        createReportChart("ablationChart", {
            type: "bar",
            data: {
                labels: ablation.map(r => "Fold " + r.Fold),
                datasets: [
                    {
                        label: "Full Model (km)",
                        data: ablation.map(r => Number(r.Full_Model_Error_km)),
                        backgroundColor: "#e69b36"
                    },
                    {
                        label: "Movement Only (km)",
                        data: ablation.map(r => Number(r.Movement_Only_Error_km)),
                        backgroundColor: "#65a9d6"
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        // 6. ERROR SUMMARY
        const errorCanvas = document.getElementById("errorHistogram");

        if (errorCanvas && drifters.length) {
            createReportChart("errorHistogram", {
                type: "bar",
                data: {
                    labels: drifters.map(r => String(r.ID)),
                    datasets: [{
                        label: "Mean Prediction Error (km)",
                        data: drifters.map(r => Number(r.Mean_Error)),
                        backgroundColor: "#e69b36"
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }

        console.log("Dashboard reports loaded successfully.");

    } catch (error) {
        console.error("Dashboard report loading failed:", error);
    }
}

loadDashboardReports();


// DISPLAY HELPERS
// --------------------------------------------------

function setText(id, value, digits = null) {
    const element = document.getElementById(id);
    if (!element) return;

    if (typeof value === "number" && digits !== null) {
        element.textContent = value.toFixed(digits);
    } else {
        element.textContent = value ?? "--";
    }
}

function updateOceanValue(name, value, digits, suffix = "") {
    const ids = [
        "ocean-" + name,
        "ocean-" + name + "-page"
    ];

    ids.forEach(id => {
        const element = document.getElementById(id);
        if (!element) return;

        element.textContent =
            typeof value === "number"
                ? value.toFixed(digits) + suffix
                : "--";
    });
}

function showMessage(message, type) {
    const element = document.getElementById("message");
    if (!element) return;

    element.className = "message " + type;
    element.textContent = message;
}

// --------------------------------------------------
// PREDICTION HISTORY
// --------------------------------------------------

const historyBody = document.getElementById("prediction-history");
let historyCount = 0;

function addHistoryRecord(drifterId, observationTime, status) {
    if (!historyBody) return;

    if (historyCount === 0) {
        historyBody.innerHTML = "";
    }

    historyCount++;

    const row = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.textContent = drifterId;

    const timeCell = document.createElement("td");
    timeCell.textContent = observationTime.replace("T", " ");

    const statusCell = document.createElement("td");
    statusCell.textContent = status;
    statusCell.style.color =
        status === "Completed" ? "#8be28b" : "#ff7b6b";

    row.append(idCell, timeCell, statusCell);
    historyBody.prepend(row);
}

// --------------------------------------------------
// PREDICTION FORM
// --------------------------------------------------

const predictionForm = document.getElementById("prediction-form");
const predictButton = document.getElementById("predict-button");

if (predictionForm) {
    predictionForm.addEventListener("submit", async event => {
        event.preventDefault();

        const drifterId =
            document.getElementById("drifter-id").value.trim();

        const selectedTime =
            document.getElementById("observation-time").value;

        if (!drifterId || !selectedTime) {
            showMessage("Enter the drifter ID and observation time.", "error");
            return;
        }

        // datetime-local supplies YYYY-MM-DDTHH:mm.
        // The backend expects an explicit UTC timestamp.
        const utcTimestamp =
            selectedTime.length === 16
                ? selectedTime + ":00Z"
                : selectedTime + "Z";

        predictButton.disabled = true;
        showMessage("Generating prediction...", "");

        let historyStatus = "Failed";

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    drifter_id: drifterId,
                    observation_time: utcTimestamp
                })
            });

            const responseText = await response.text();
            let data = {};

            try {
                data = responseText ? JSON.parse(responseText) : {};
            } catch (parseError) {
                throw new Error(
                    "Backend returned a non-JSON response. HTTP " +
                    response.status + ". Check the backend server."
                );
            }

            if (!responseText.trim()) {
                throw new Error(
                    "Backend returned an empty response. HTTP " +
                    response.status + ". Check the backend server."
                );
            }

            if (!response.ok || data.status !== "success") {
                throw new Error(
                    data.message ||
                    data.error ||
                    "Prediction request failed. HTTP " + response.status
                );
            }

            // Actual backend response structure:
            // predicted_next_position
            // predicted_displacement
            // ocean_conditions

            const predicted = data.predicted_next_position;
            const displacement = data.predicted_displacement;
            const ocean = data.ocean_conditions || {};

            if (
                !predicted ||
                !displacement ||
                typeof predicted.latitude !== "number" ||
                typeof predicted.longitude !== "number" ||
                typeof displacement.latitude !== "number" ||
                typeof displacement.longitude !== "number"
            ) {
                throw new Error("The backend returned an unexpected prediction structure.");
            }

            // Reconstruct current coordinates from predicted position
            // and predicted displacement.
            const currentLat =
                predicted.latitude - displacement.latitude;

            const currentLon =
                predicted.longitude - displacement.longitude;

            setText("current-lat", currentLat, 4);
            setText("current-lon", currentLon, 4);
            setText("predicted-lat", predicted.latitude, 4);
            setText("predicted-lon", predicted.longitude, 4);

            updateOceanValue("uo", ocean.uo, 3);
            updateOceanValue("vo", ocean.vo, 3);
            updateOceanValue("temp", ocean.thetao, 2, " °C");
            updateOceanValue("salinity", ocean.so, 2);

            drawPrediction(
                currentLat,
                currentLon,
                predicted.latitude,
                predicted.longitude
            );

            showMessage(
                "Prediction generated successfully. Forecast interval: " +
                (data.forecast_interval ?? "available") + ".",
                "success"
            );

            historyStatus = "Completed";

        } catch (error) {
            showMessage("Prediction failed: " + error.message, "error");
            console.error("MarineTrack prediction error:", error);

        } finally {
            predictButton.disabled = false;
            addHistoryRecord(drifterId, selectedTime, historyStatus);
        }
    });
}

console.log("MarineTrack AI JavaScript initialized.");
console.log("Prediction endpoint:", API_URL);



// --------------------------------------------------
// MAP NAVIGATOR BUTTON
// --------------------------------------------------

const navigatorButton = document.getElementById("map-navigator");

if (navigatorButton && marineMap) {
    navigatorButton.addEventListener("click", () => {

        // Clear previous prediction markers and route
        if (predictionLayer) {
            predictionLayer.clearLayers();
        }

        // Return to default Indian Ocean view
        marineMap.flyTo(
            [12.4530, 74.2290],
            6,
            {
                animate: true,
                duration: 1.2
            }
        );

        navigatorButton.textContent = "✈ Navigator ✓";

        setTimeout(() => {
            navigatorButton.textContent = "✈ Navigator";
        }, 1500);
    });
}

