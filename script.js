let lang = "en";
const cityNameInput = document.getElementById("city");
const submitButton = document.getElementById("submitButton");
const weatherResult = document.getElementById("weather-result");
const lastSearchedCity = document.getElementById("last-searched-city");

const storedCity = localStorage.getItem('savedCity');
const storedCountry = localStorage.getItem('savedCountry');

if (storedCity && storedCountry) {
  lastSearchedCity.innerText = `Last Searched City: ${storedCity}, ${storedCountry}`;
}

submitButton.addEventListener("click", (e) => {
  e.preventDefault();
  
  if (window.matchMedia("(pointer: coarse)").matches) {
    cityNameInput.blur();
  } else {
    cityNameInput.focus();
  }

  const city = cityNameInput.value.trim();

  if (!city) {
    weatherResult.innerText = "Please enter a valid city name.";
    return;
  }
  console.log(`Button pressed! City Name: ${city}`);
  getWeather(city);
}
);

const weatherDescriptions = {
  0: "clear and sunny",
  1: "mainly clear",
  2: "partly cloudy",
  3: "overcast and cloudy",
  45: "foggy",
  48: "very foggy with frost",
  51: "drizzling lightly",
  53: "drizzling moderately",
  55: "drizzling heavily",
  61: "raining lightly",
  63: "raining moderately",
  65: "raining heavily",
  71: "snowing lightly",
  73: "snowing moderately",
  75: "snowing heavily",
  80: "having light rain showers",
  81: "having moderate rain showers",
  82: "having heavy rain showers",
  95: "having a thunderstorm"
};

function getWeatherText(code) {
  return weatherDescriptions[code] || "experiencing unknown weather conditions";
}

function getWindDirectionText(degrees) {
  const directions = [
    "north",
    "northeast",
    "east",
    "southeast",
    "south",
    "southwest",
    "west",
    "northwest"
  ];

  const index = Math.round(degrees / 45) % 8;
  return directions[index];
}

async function getWeather(cityName) {
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=${lang}&format=json`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      console.log(`Could not find ${cityName}.`);
      weatherResult.innerText = `Could not find "${cityName}". Please try another location.`
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];
    console.log(`Location found: ${name}, ${country}, ${latitude}, ${longitude}`);

    lastSearchedCity.innerText = `Last Searched City: ${name}, ${country}`;
    localStorage.setItem('savedCity', name);
    localStorage.setItem('savedCountry', country);

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m&timezone=auto`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    const { temperature_2m, apparent_temperature, relative_humidity_2m, precipitation, weather_code, wind_speed_10m, wind_direction_10m } = weatherData.current;

    const weatherConditionText = getWeatherText(weather_code);
    const windDirectionText = getWindDirectionText(wind_direction_10m);


    const resultText = `In ${name}, ${country}, it's currently ${weatherConditionText} with a temperature of ${temperature_2m}°C (feels like ${apparent_temperature}°C). Humidity is at ${relative_humidity_2m}%, precipitation is ${precipitation} mm, and winds are blowing at ${wind_speed_10m} km/h from the ${windDirectionText}.`;
    console.log(resultText);
    weatherResult.innerText = resultText;
  }
  catch (error) {
    console.log(`An error occurred!`, error);
  }
}



