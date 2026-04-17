// ============================================
// Mock Weather Data — realistic Saudi corridor conditions
// Used as fallback when OpenWeatherMap API is unavailable
// ============================================

export const mockWeatherData = {
  makkah: {
    city: 'Makkah',
    temp: 42,           // °C — typical hot day
    feelsLike: 45,
    humidity: 18,
    windSpeed: 12,      // km/h
    weatherCode: 800,   // Clear sky
    description: 'Clear sky',
    icon: '01d',
  },
  jeddah: {
    city: 'Jeddah',
    temp: 38,
    feelsLike: 41,
    humidity: 55,
    windSpeed: 15,
    weatherCode: 802,   // Scattered clouds
    description: 'Scattered clouds',
    icon: '03d',
  },
  madinah: {
    city: 'Madinah',
    temp: 40,
    feelsLike: 43,
    humidity: 12,
    windSpeed: 20,
    weatherCode: 800,   // Clear sky
    description: 'Clear sky',
    icon: '01d',
  },
};

// For pressure scoring, we use the worst weather along the corridor
export function getWorstWeather(weatherData) {
  const cities = Object.values(weatherData);
  let worst = cities[0];
  for (const city of cities) {
    if (city.temp > worst.temp) worst = city;
    if (city.weatherCode === 761) worst = city; // dust storm overrides
  }
  return worst;
}
