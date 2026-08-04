const cityNameInput = document.getElementById("city");
const submitButton = document.getElementById("submitButton");

submitButton.addEventListener("click", (e) => {
    e.preventDefault();
    console.log(`Butona basıldı! Şehir adı: ${cityNameInput.value}`);
    getWeather(cityNameInput.value);});



async function getWeather(cityName){
    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=tr&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results === 0) {
            console.log(`${cityName} bulunamadı.`)
            return;
        }
        
        const {latitude, longitude, name, country} = geoData.results[0];
        console.log(`Konum Bulundu: ${name}, ${country}, ${latitude}, ${longitude}`);

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const {temperature_2m, relative_humidity_2m} = weatherData.current;
        console.log(`${cityName}'de Güncel Sıcaklık: ${temperature_2m} °C, Güncel Bağıl Nem: ${relative_humidity_2m}`);

    }
    catch (error) {
        console.log(`An error occured!`, error);
    }
        
}