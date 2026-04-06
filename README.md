# 🌍 Real Estate Micro-Climate Scorer

## 📌 Project Overview
The Real Estate Micro-Climate Scorer is a web application that evaluates a location based on environmental and livability factors such as air quality, walkability, and natural disaster risks.

This helps users understand important insights about a place that are usually not visible in real estate listings.

---

## 🛠 Tech Stack
- HTML
- CSS
- JavaScript
- APIs (OpenStreetMap, WAQI, Overpass, USGS)

---

## 🔄 Application Flow
1. User enters a location
2. Location is converted into latitude & longitude (Geocoding)
3. Data is fetched from multiple APIs:
   - Air Quality API
   - Amenities API (Walkability)
   - Earthquake API
4. Data is processed
5. Scores are calculated
6. Results are displayed in a dashboard UI

---

## ✨ Features Implemented
- Location search input
- Geocoding (Address → Coordinates)
- Air Quality (AQI & PM2.5)
- Walkability indicator (based on nearby amenities)
- Earthquake risk indicator
- Flood risk estimation
- Overall location score
- Clean dashboard UI
- Error handling using try-catch

---

## 📊 Scoring Logic
- AQI → Lower AQI = Higher score
- Walkability → More nearby amenities = Higher score
- Earthquake risk → More events = Lower score
- Flood risk → High flood area reduces score

Final score is normalized between 0–100.

---

## 🔌 APIs Used
- OpenStreetMap (Nominatim) → Geocoding
- WAQI API → Air Quality
- Overpass API → Nearby Amenities
- USGS API → Earthquake Data

---

## 🚀 Deployment Link
https://github.com/anfy3/micro-climate-scorer

---

## ⚙️ Setup Instructions
1. Download or clone the repository
2. Open the project folder
3. Run using Live Server in VS Code
4. Enter a location and analyze

---

## 📁 Project Structure
project/
│── index.html  
│── style.css  
│── script.js  

---

## 👨‍💻 Author
Anfy
