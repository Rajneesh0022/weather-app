const apiKey = "7f31600350c7f915d6a5c83036a70b0f"; // your key is OK

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = `🌡 Temperature: ${data.main.temp} °C`;
    document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText = `🌬 Wind Speed: ${data.wind.speed} m/s`;
    document.getElementById("condition").innerText = `☁ Condition: ${data.weather[0].main}`;

  } catch (error) {
    alert("Error fetching weather data");
    console.error(error);
  }
}