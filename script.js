document.addEventListener("DOMContentLoaded", () => {

    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");

    const weatherInfo = document.getElementById("weather-info");

    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description");

    const humidityDisplay = document.getElementById("humidity");
    const windDisplay = document.getElementById("wind");
    const feelsLikeDisplay = document.getElementById("feels-like");
    const pressureDisplay = document.getElementById("pressure");

    const weatherIcon = document.getElementById("weather-icon");

    const errorMessage = document.getElementById("error-message");

   const API_KEY = "7cde4e5026619fcf7c6aac0b32393af6";

    getWeatherBtn.addEventListener("click", async () => {

        const city = cityInput.value.trim();

        if (!city) return;

        try {

            const weatherData = await fetchWeatherData(city);

            displayWeatherData(weatherData);

        } catch (error) {

            console.error(error);

            showError(error.message);

        }

    });

    async function fetchWeatherData(city) {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        return await response.json();
    }

    function displayWeatherData(data) {

        const { name, main, weather, wind } = data;

        cityNameDisplay.textContent = name;

        temperatureDisplay.textContent =
            `${Math.round(main.temp)}°C`;

        descriptionDisplay.textContent =
            weather[0].description;

        humidityDisplay.textContent =
            `${main.humidity}%`;

        windDisplay.textContent =
            `${wind.speed} m/s`;

        feelsLikeDisplay.textContent =
            `${Math.round(main.feels_like)}°C`;

        pressureDisplay.textContent =
            `${main.pressure} hPa`;

        const iconCode = weather[0].icon;

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

        weatherInfo.classList.remove("hidden");

        errorMessage.classList.add("hidden");
    }

    function showError(message) {

        weatherInfo.classList.add("hidden");

        errorMessage.textContent =
            message || "Something went wrong";

        errorMessage.classList.remove("hidden");
    }

});