async function getWeather() {
  const lat = document.getElementById('lat').value.trim();
  const lon = document.getElementById('lon').value.trim();
  const weatherDiv = document.getElementById('weather');
  const errorDiv = document.getElementById('error');
  errorDiv.textContent = '';

  if (!lat || !lon || isNaN(lat) || isNaN(lon)) {
    errorDiv.textContent = 'Введите корректные числовые координаты.';
    return;
  }

  const apiKey = 'eb41aa2f2a8e4ebb81f317b10ccb6579';
  const url = `https://api.weatherbit.io/v2.0/current?lat=${lat}&lon=${lon}&key=${apiKey}&lang=ru`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Ошибка при получении данных с сервера');
    }

    const data = await response.json();
    const weather = data.data[0];

    if (!weather) {
      throw new Error('Не удалось получить данные о погоде');
    }

    const city = weather.city_name || 'Неизвестный город';
    const temp = weather.temp;
    const description = weather.weather.description;
    const iconCode = weather.weather.icon;
    const iconUrl = `https://www.weatherbit.io/static/img/icons/${iconCode}.png`;

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>Погода в ${city}</h3>
      <p>Температура: ${temp}°C</p>
      <p>Описание: ${description}</p>
      <img src="${iconUrl}" alt="Иконка погоды">
    `;
    weatherDiv.appendChild(card);
  } catch (err) {
    errorDiv.textContent = `Ошибка: ${err.message}`;
  }
}

function clearWeather() {
  document.getElementById('weather').innerHTML = '';
  document.getElementById('error').textContent = '';
}
