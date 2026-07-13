let weatherCodeDescription = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Drizzle: Light intensity',
  53: 'Drizzle: Moderate intensity',
  55: 'Drizzle: Dense intensity',
  56: 'Freezing Drizzle: Light intensity',
  57: 'Freezing Drizzle: Dense intensity',
  61: 'Rain: Slight intensity',
  63: 'Rain: Moderate intensity',
  65: 'Rain: Heavy intensity',
  66: 'Freezing Rain: Light intensity',
  67: 'Freezing Rain: Heavy intensity',
  71: 'Snow fall: Slight intensity',
  73: 'Snow fall: Moderate intensity',
  75: 'Snow fall: Heavy intensity',
  77: 'Snow grains',
  80: 'Rain showers: Slight',
  81: 'Rain showers: Moderate',
  82: 'Rain showers: Violent',
  85: 'Snow showers slight',
  86: 'Snow showers heavy',
  95: 'Thunderstorm: Slight or moderate',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
};

async function getCityDetails(city = 'Berlin') {
  try {
    let response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
    );
    if (response.status != 200) {
      throw new Error('Server issue');
    }

    let jsonData = await response.json();
    if (!jsonData.results) {
      throw new Error('City details does not exists for given city name');
    }

    let result = jsonData.results[0];
    console.log(result);
    return result;
  } catch (err) {
    console.log(err.message);
    throw err;
  }
}

async function getWeather(latitude = 52.52, longitude = 13) {
  try {
    let response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`
    );
    if (response.status != 200) {
      throw new Error('Server issue');
    }

    let jsonData = await response.json();
    if (!jsonData.current) {
      throw new Error('Invalid latitude and/or longitude');
    }

    let currentWeather = jsonData.current;
    console.log(currentWeather);
    return currentWeather;
  } catch (err) {
    console.log(err.message);
    throw err;
  }
}

// getWeather();
// getLatitudeAndLongitude();

const citySearchForm = document.getElementById('city-search-form');
citySearchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let city = citySearchForm.querySelector('input#city').value;
  if (city == '') return;

  errorMessage.style.display = 'none';
  cityContent.textContent = '';
  temperatureContent.textContent = '';
  windSpeedContent.textContent = '';
  weatherCodeDescContent.textContent = '';

  cityContent.classList.add('loading');
  temperatureContent.classList.add('loading');
  windSpeedContent.classList.add('loading');
  weatherCodeDescContent.classList.add('loading');
  updateWeather(city);
});

const cityContent = document.querySelector('#city > .type-content');
const temperatureContent = document.querySelector('#temperature > .type-content');
const windSpeedContent = document.querySelector('#wind-speed > .type-content');
const weatherCodeDescContent = document.querySelector('#weather-code-desc > .type-content');

const errorMessage = document.getElementById('error-message');

// sessionStorage.clear();
const weatherData = getSessionStorageTTL('weather data');
console.log(weatherData);
if (weatherData) {
  cityContent.textContent = weatherData.city;
  if (weatherData.temperature == '') {
    errorMessage.textContent = 'Unable to get result';
    errorMessage.style.display = 'block';
  }
  temperatureContent.textContent = weatherData.temperature;
  windSpeedContent.textContent = weatherData.windSpeed;
  weatherCodeDescContent.textContent = weatherData.weatherCodeDesc;
}

async function updateWeather(city) {
  try {
    const cityDetails = await getCityDetails(city);
    const latitude = cityDetails.latitude;
    const longitude = cityDetails.longitude;
    const weather = await getWeather(latitude, longitude);
    console.log(weather);

    cityContent.textContent = city;
    temperatureContent.textContent = weather.temperature_2m;
    windSpeedContent.textContent = weather.wind_speed_10m;
    weatherCodeDescContent.textContent = weatherCodeDescription[weather.weather_code];
  } catch (error) {
    errorMessage.textContent = 'Unable to get result';
    errorMessage.style.display = 'block';
    cityContent.textContent = city;
    temperatureContent.textContent = '';
    windSpeedContent.textContent = '';
    weatherCodeDescContent.textContent = '';
  } finally {
    cityContent.classList.remove('loading');
    temperatureContent.classList.remove('loading');
    windSpeedContent.classList.remove('loading');
    weatherCodeDescContent.classList.remove('loading');

    const saveData = {
      city: city,
      temperature: temperatureContent.textContent,
      windSpeed: windSpeedContent.textContent,
      weatherCodeDesc: weatherCodeDescContent.textContent,
    };
    setSessionStorageTTL('weather data', saveData, SSTTL);
  }
}

const SSTTL = 10 * 60 * 1000;
function setSessionStorageTTL(key, value, ttl) {
  const now = Date.now();
  const item = {
    value: value,
    expiry: now + ttl,
  };
  sessionStorage.setItem(key, JSON.stringify(item));
}

function getSessionStorageTTL(key) {
  const jsonData = sessionStorage.getItem(key);
  if (!jsonData) return null;
  const item = JSON.parse(jsonData);
  if (Date.now() > item.expiry) return null;
  return item.value;
}
