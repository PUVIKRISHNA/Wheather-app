// ================================
// YOUR API KEY — paste yours here!
// ================================
const API_KEY = '1b7225c5e99deeaf71beb1b976d9360e';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';


// ================================
// GET ELEMENTS
// ================================
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const errorDiv = document.getElementById('error');

const cityName = document.getElementById('city-name');
const country = document.getElementById('country');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const feelsLike = document.getElementById('feels-like');


// ================================
// FETCH WEATHER DATA
// ================================
async function getWeather(city) {
  try {
    const response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      showError();
      return;
    }

    const data = await response.json();
    showWeather(data);

  } catch (error) {
    showError();
  }
}


// ================================
// SHOW WEATHER ON SCREEN
// ================================
function showWeather(data) {
  // Hide error, show card
  errorDiv.classList.remove('show');
  weatherCard.classList.add('show');

  // Fill in the data
  cityName.textContent = data.name;
  country.textContent = data.sys.country;
  temperature.textContent = Math.round(data.main.temp) + '°C';
  description.textContent = data.weather[0].description;
  humidity.textContent = data.main.humidity + '%';
  wind.textContent = Math.round(data.wind.speed * 3.6) + ' km/h';
  feelsLike.textContent = Math.round(data.main.feels_like) + '°C';

  // Weather icon
  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}


// ================================
// SHOW ERROR
// ================================
function showError() {
  weatherCard.classList.remove('show');
  errorDiv.classList.add('show');
}


// ================================
// SEARCH BUTTON CLICK
// ================================
searchBtn.addEventListener('click', function() {
  const city = cityInput.value.trim();
  if (city === '') {
    alert('Please enter a city name!');
    return;
  }
  getWeather(city);
});


// ================================
// PRESS ENTER TO SEARCH
// ================================
cityInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    const city = cityInput.value.trim();
    if (city !== '') {
      getWeather(city);
    }
  }
});


// ================================
// LOAD BENGALURU BY DEFAULT
// ================================
getWeather('Bengaluru');