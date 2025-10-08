const apiKey = 'afY6Uf37Iq3Tfl6jHSPwjwAZkfDUxrtx'; // Replace with your Tomorrow.io API key

document.getElementById('searchBtn').addEventListener('click', () => {
    let city = document.getElementById('cityInput').value.trim();
    if (city) {
        getCoordinates(city);
    } else {
        alert('Please enter a city name.');
    }
});

// Simple geocoding API to get lat/lon for a city (OpenStreetMap)
async function getCoordinates(city) {
    try {
        const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}`
        );
        const geoData = await geoRes.json();
        if (geoData && geoData.length > 0) {
            const lat = geoData[0].lat;
            const lon = geoData[0].lon;
            getWeather(lat, lon, city);
        } else {
            document.getElementById('weatherResult').innerHTML = 'City not found.';
        }
    } catch (error) {
        document.getElementById('weatherResult').innerHTML = 'Error retrieving location.';
    }
}

async function getWeather(lat, lon, city) {
    const weatherResult = document.getElementById('weatherResult');
    weatherResult.innerHTML = 'Loading weather...';

    try {
        // Tomorrow.io API endpoint for realtime weather
        const url = `https://api.tomorrow.io/v4/weather/realtime?location=${lat},${lon}&apikey=${apiKey}`;

        const response = await fetch(url, {
            headers: { accept: 'application/json' }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();

        const values = data.data.values;

        weatherResult.innerHTML = `
            <h2>Weather in ${city}</h2>
            <p><strong>Temperature:</strong> ${values.temperature} °C</p>
            <p><strong>Cloud Cover:</strong> ${values.cloudCover}%</p>
            <p><strong>Humidity:</strong> ${values.humidity}%</p>
            <p><strong>Wind Speed:</strong> ${values.windSpeed} m/s</p>
            <p><strong>Weather Code:</strong> ${values.weatherCode}</p>
        `;
    } catch (error) {
        weatherResult.innerHTML = `<p>${error.message}</p>`;
    }
}
