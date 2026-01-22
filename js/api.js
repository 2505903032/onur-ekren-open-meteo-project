import { API_KEY, API_BASE_GEO, API_BASE_WEATHER, LANG, UNITS } from './config.js';
import { filterUniqueCities } from './utils.js';

/**
 * Fetch cities based on a query string.
 * @param {string} query - City name to search.
 * @returns {Promise<Array>} - List of unique cities.
 */
export async function fetchCities(query) {
    // API Call
    const url = `${API_BASE_GEO}?q=${query},TR&limit=10&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Bağlantı hatası");
    const data = await response.json();

    // Process Data
    if (!data || data.length === 0) return [];
    return filterUniqueCities(data);
}

/**
 * Fetch weather data for specific coordinates.
 * @param {number} lat - Latitude.
 * @param {number} lon - Longitude.
 * @returns {Promise<Object>} - Weather data.
 */
export async function fetchWeather(lat, lon) {
    const url = `${API_BASE_WEATHER}?lat=${lat}&lon=${lon}&units=${UNITS}&lang=${LANG}&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Hava durumu verisi alınamadı");
    return await response.json();
}
