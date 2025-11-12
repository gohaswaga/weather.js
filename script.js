const key = my_key;       //вместо my_key нужно ввести ключ от api

let lat = "53.9";
let lon = "27.5567";

let url = `https://api.weatherbit.io/v2.0/current?lat=${lat}&lon=${lon}&key=${key}&units=I`;

let info = [];

const inputLat = document.getElementById("lat");
const inputLon = document.getElementById("lon");
const viewButton = document.getElementById("view");
const infoDiv = document.getElementById("info");

const isValidCoordinates = (lat, lon) => {
    const latNum = parseFloat(lat);
    const lonNum = parseFloat(lon);

    if (isNaN(latNum) || isNaN(lonNum)) {
        alert("Ожидалось число");
        return false;
    }
    if (latNum < -90 || latNum > 90) {
        alert("Широта от -90 до 90");
        return false;
    }
    if (lonNum < -180 || lonNum > 180) {
        alert("Долгота от -180 до 180");
        return false;
    }
    return true;
};

const changeWeatherStyle = (code) => {
    const body = document.body;
    body.className = "";

    if (code === 800) {
        body.classList.add("clear");
    } else if (code >= 801 && code <= 804) {
        body.classList.add("clouds");
    } else if (code >= 200 && code <= 233) {
        body.classList.add("thunderstorm");
    } else if (code >= 300 && code <= 522) {
        body.classList.add("rain");
    } else if (code >= 600 && code <= 623) {
        body.classList.add("snow");
    } else if (code >= 700 && code <= 751) {
        body.classList.add("mist");
    } else {
        body.classList.add("unknown");
    }
};

const fetchUrl = (url) => {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            info = data.data;
            console.log(info);

            const weather = info[0];
            changeWeatherStyle(weather.weather.code);

            const tempCelsius = ((weather.temp - 32) / 1.8).toFixed(2);

            infoDiv.innerHTML = `
                <p>Город: ${weather.city_name}</p>
                <p>Температура: ${tempCelsius}°C</p>
                <p>Погода: ${weather.weather.description}</p>
                <img src="https://www.weatherbit.io/static/img/icons/${weather.weather.icon}.png" alt="Иконка погоды">
            `;
        })
        .catch(error => console.error("Ошибка:", error));
};

const viewWeather = () => {
    lat = inputLat.value;
    lon = inputLon.value;

    if (!isValidCoordinates(lat, lon)) return;

    url = `https://api.weatherbit.io/v2.0/current?lat=${lat}&lon=${lon}&key=${key}&units=I`;
    fetchUrl(url);

    infoDiv.style.display = "block";
};

viewButton.addEventListener("click", viewWeather);
