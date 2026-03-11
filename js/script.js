const apiKey = "KDF7S3K5YAWVD7EQ4J4E7YRYG";

let dayConditions = {
    "Partially cloudy": "🌤️",
    "Rain, Partially cloudy": "🌦️",
    "Clear": "☀️",
    "Overcast": "☁️",
    "Rain, Overcast": "🌧️"
};

const searchBtn = document.querySelector("#search-btn");
const userInputCity = document.querySelector("#user-input-city");

searchBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const data = await searchWeatherLocation(userInputCity.value);

    fillWeather(data);
    getConditionImage(data.currentConditions.conditions);
});



let searchWeatherLocation = async (name) => {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${name}?unitGroup=metric&key=${apiKey}`);
    const weatherData = await response.json();

    return weatherData;
}

let fillWeather = (weatherData) => {
    console.log(weatherData);

    const locationName = document.querySelector(".location-name");
    const weatherDetails = document.querySelector(".weather-details");

    locationName.classList.remove("hidden");
    locationName.textContent = weatherData.address;

    weatherDetails.classList.remove("hidden");
    const weatherTemp = document.querySelector(".weather-temp");
    const weatherCondition= document.querySelector(".weather-condition");
    const weatherHumidity = document.querySelector(".weather-humidity");
    const weatherWindspeed = document.querySelector(".weather-windspeed");
    const weatherCloudcover = document.querySelector(".weather-cloudcover");
    
    weatherTemp.textContent = `Temperature: ${weatherData.currentConditions.temp}°C`;
    weatherCondition.textContent = `Condition: ${weatherData.currentConditions.conditions}`;
    weatherHumidity.textContent = `Humidity: ${weatherData.currentConditions.humidity}%`;
    weatherWindspeed.textContent = `Windspeed: ${weatherData.currentConditions.windspeed} km/h`;
    weatherCloudcover.textContent = `Cloudcover: ${weatherData.currentConditions.cloudcover}%`;
}

let getConditionImage = (condition) => document.querySelector(".weather-icon").textContent = dayConditions[condition];