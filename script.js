async function analyze() {
    let place = document.getElementById("location").value;
    let loading = document.getElementById("loading");

    if (!place) {
        alert("Enter a location");
        return;
    }

    loading.style.display = "block";

    try {

        // 1. GEOCODING
        let geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${place}`);
        let geoData = await geoRes.json();

        if (geoData.length === 0) {
            alert("Location not found");
            loading.style.display = "none";
            return;
        }

        let lat = geoData[0].lat;
        let lon = geoData[0].lon;

	// 2. AIR QUALITY 
	let aqi = "No Data";
	let pm25 = "No Data";

	try {
    		let airRes = await fetch(`https://api.waqi.info/feed/geo:${lat};${lon}/?token=demo`);
    		let airData = await airRes.json();

    		if (airData.status === "ok") {
       			aqi = airData.data.aqi;
        		pm25 = airData.data.iaqi.pm25 ? airData.data.iaqi.pm25.v : "No Data";
    			}
		} catch {
    			console.log("Air API failed");
		}

        // 3. WALKABILITY
        let walkScore = 0;

        try {
            let overpass = await fetch(
                `https://overpass-api.de/api/interpreter?data=[out:json];node(around:1000,${lat},${lon})[amenity];out;`
            );

            let overData = await overpass.json();
            walkScore = overData.elements.length;
        } catch {
            console.log("Walkability API failed");
        }

        // 4. EARTHQUAKE
        let quakeRisk = 0;

        try {
            let quakeRes = await fetch(
                `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&latitude=${lat}&longitude=${lon}&maxradiuskm=100`
            );

            let quakeData = await quakeRes.json();
            quakeRisk = quakeData.features.length;
        } catch {
            console.log("Earthquake API failed");
        }

        // 5. FLOOD (Simple Logic)
        let floodRisk = (lat < 10) ? "High" : "Low";

        // 6. SCORE CALCULATION
        let score = 50;

        if (aqi !== "No Data") {
            let aqiScore = (6 - aqi) * 20; // Convert to 100 scale
            score += aqiScore;
        }

        score += Math.min(walkScore, 50);
        score -= quakeRisk;

        if (floodRisk === "High") score -= 20;

        score = Math.max(0, Math.min(100, score));

        // DISPLAY
        document.getElementById("aqi").innerText = "AQI (1-5): " + aqi;
        document.getElementById("pm25").innerText = "PM2.5: " + pm25;
        document.getElementById("walk").innerText = "Nearby places: " + walkScore;
        document.getElementById("quake").innerText = "Earthquakes nearby: " + quakeRisk;
        document.getElementById("flood").innerText = "Flood Risk: " + floodRisk;
        document.getElementById("score").innerText = score;

    } catch (error) {
        alert("Something went wrong");
        console.error(error);
    }

    loading.style.display = "none";
}