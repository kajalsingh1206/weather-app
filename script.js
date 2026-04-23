// Function to get weather for a given city name
function getWeatherForCity() {
  const cityInput = document.getElementById("city-input");
  const city = cityInput.value.trim();

  const messageElement = document.getElementById("message");
  const cityNameElement = document.getElementById("city-name");
  const tempElement = document.getElementById("temp");
  const windElement = document.getElementById("wind");

  // Clear previous messages
  messageElement.textContent = "";
  cityNameElement.textContent = "";
  tempElement.textContent = "--";
  windElement.textContent = "--";

  if (city === "") {
    messageElement.textContent = "Please enter a city name.";
    return;
  }

  // 1. Call Open-Meteo Geocoding API to get latitude & longitude
  const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

  fetch(geocodingUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error("Geocoding request failed");
      }
      return response.json();
    })
    .then(geoData => {
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
      }

      const location = geoData.results[0];
      const latitude = location.latitude;
      const longitude = location.longitude;
      const resolvedName = `${location.name}, ${location.country}`;

      cityNameElement.textContent = resolvedName;

      // 2. Call Open-Meteo Weather API using the coordinates
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

      return fetch(weatherUrl);
    })
    .then(response => {
      if (!response.ok) {
        throw new Error("Weather request failed");
      }
      return response.json();
    })
    .then(weatherData => {
      const current = weatherData.current_weather;
      tempElement.textContent = current.temperature;
      windElement.textContent = current.windspeed;
    })
    .catch(error => {
      console.error("Error:", error);
      messageElement.textContent = error.message;
    });
}

// Attach event listener to button
document
  .getElementById("get-weather-btn")
  .addEventListener("click", getWeatherForCity);