import { fetchCities, fetchWeather } from './api.js';
import { sortCities } from './utils.js';
import * as UI from './ui.js';

// State
let currentCities = [];

// Initialization
window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setupEventListeners();
});

function initTheme() {
    const savedTheme = localStorage.getItem("tema");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        UI.updateThemeButton(true);
    }
}

function setupEventListeners() {
    const { searchInput, sortSelect, themeBtn } = UI.getElements();
    const searchBtn = document.getElementById('searchBtn'); // Select by ID as planned

    // Search button
    if (searchBtn) {
        searchBtn.removeAttribute('onclick'); // Remove inline handler
        searchBtn.addEventListener('click', handleSearch);
        searchBtn.classList.add('search-btn'); // Add class for styling
    }

    // Input Enter Key
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Sort Select
    sortSelect.removeAttribute('onchange');
    sortSelect.addEventListener('change', handleSort);

    // Theme Button
    themeBtn.removeAttribute('onclick');
    themeBtn.addEventListener('click', toggleTheme);

    // Back Button (Detail View)
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.removeAttribute('onclick');
        backBtn.addEventListener('click', UI.hideDetailView);
    }
}

async function handleSearch() {
    const { searchInput } = UI.getElements();
    const query = searchInput.value.trim();

    if (!query) {
        UI.showStatus("Lütfen bir şehir adı yazın.");
        return;
    }

    UI.hideDetailView();
    UI.toggleLoading(true);

    try {
        currentCities = await fetchCities(query);

        if (currentCities.length > 0) {
            UI.renderCityList(currentCities, handleDetailClick);
        } else {
            UI.showStatus("Sonuç bulunamadı.");
        }
    } catch (error) {
        console.error(error);
        UI.showStatus("Bir hata oluştu.");
    }
}

function handleSort(e) {
    const direction = e.target.value;
    if (direction === 'default') return;

    currentCities = sortCities(currentCities, direction);
    UI.renderCityList(currentCities, handleDetailClick);
}

async function handleDetailClick(index) {
    const city = currentCities[index];
    if (!city) return;

    UI.showDetailView();
    const weatherDetailEl = document.getElementById("weatherDetail");
    weatherDetailEl.innerHTML = '<div class="spinner"></div>'; // Local spinner for detail

    try {
        const weatherData = await fetchWeather(city.lat, city.lon);
        UI.renderWeatherDetails(weatherData);
    } catch (error) {
        console.error(error);
        weatherDetailEl.innerHTML = "<p style='color:red'>Veri alınamadı.</p>";
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

    UI.updateThemeButton(isDark);
    localStorage.setItem("tema", isDark ? "dark" : "light");
}
