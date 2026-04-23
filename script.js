const apiKey = "a5a218e96c538949ca601ed34e84bb09";// replace with your API key

const btn = document.getElementById("get-weather-btn");
const cityInput = document.getElementById("city-input");

const cityName = document.getElementById("city-name");
const temp = document.getElementById("temp");
const wind = document.getElementById("wind");
const humidity = document.getElementById("humidity");
const condition = document.getElementById("condition");
const icon = document.getElementById("icon");

const error = document.getElementById("error");
const loading = document.getElementById("loading");
const weatherBox = document.getElementById("weather-box");

btn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    error.textContent = "Please enter a city name";
    return;
  }

  error.textContent = "";
  loading.classList.remove("hidden");
  weatherBox.classList.add("hidden");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!res.ok) {
  if (res.status === 404) {
    throw new Error("City not found");
  } else if (res.status === 401) {
    throw new Error("Invalid API key");
  } else {
    throw new Error("Something went wrong");
  }
}

    const data = await res.json();

    cityName.textContent = data.name;
    temp.textContent = data.main.temp;
    wind.textContent = data.wind.speed;
    humidity.textContent = data.main.humidity;
    condition.textContent = data.weather[0].main;

    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherBox.classList.remove("hidden");
  } catch (err) {
    error.textContent = err.message;
  } finally {
    loading.classList.add("hidden");
  }
}