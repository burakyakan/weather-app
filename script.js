const cityNameInput = document.getElementById("city");
const submitButton = document.getElementById("submitButton");
const lang = `tr`

submitButton.addEventListener("click", (e) => {
    e.preventDefault();
    console.log(`Butona basıldı! Şehir adı: ${cityNameInput.value}`);
    getWeather(cityNameInput.value);});



async function getWeather(cityName){
    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=${lang}&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results === 0) {
            console.log(`${cityName} bulunamadı.`)
            return;
        }
        
        const {latitude, longitude, name, country} = geoData.results[0];
        console.log(`Konum Bulundu: ${name}, ${country}, ${latitude}, ${longitude}`);

        //const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;
        //const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`;
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const {temperature_2m, apparent_temperature, relative_humidity_2m, precipitation, weather_code, wind_speed_10m, wind_direction_10m} = weatherData.current;
        console.log(`${name}'de Güncel Sıcaklık: ${temperature_2m} °C, Bağıl Nem: %${relative_humidity_2m}, Hissedilen Sıcaklık: ${apparent_temperature} °C, Yağış: ${precipitation} mm, Rüzgar Hızı: ${wind_speed_10m} km/h, Rüzgar Yönü: ${wind_direction_10m}°, Weather Code: ${weather_code} `);

    }
    catch (error) {
        console.log(`An error occured!`, error);
    }
        
}