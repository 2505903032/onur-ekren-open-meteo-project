// UI Manipulation Module

const elements = {
    searchInput: document.getElementById("searchInput"),
    cityList: document.getElementById("cityList"),
    statusMessage: document.getElementById("statusMessage"),
    detailSection: document.getElementById("detailSection"),
    weatherDetail: document.getElementById("weatherDetail"),
    mainContent: document.getElementById("mainContent"),
    listTitle: document.getElementById("listTitle"),
    themeBtn: document.getElementById("themeBtn"),
    sortSelect: document.getElementById("sortSelect")
};

export function getElements() {
    return elements;
}

/**
 * Toggles the loading spinner.
 * @param {boolean} isLoading
 */
export function toggleLoading(isLoading) {
    if (isLoading) {
        elements.statusMessage.innerHTML = '<div class="spinner"></div>';
        elements.listTitle.style.display = 'none';
        elements.cityList.innerHTML = '';
    } else {
        // Clearing spinner is handled by rendering results or error
    }
}

/**
 * Displays an error or status message.
 * @param {string} msg
 */
export function showStatus(msg) {
    elements.statusMessage.innerHTML = msg;
}

/**
 * Clears the status message.
 */
export function clearStatus() {
    elements.statusMessage.innerHTML = '';
}

/**
 * Renders the list of cities.
 * @param {Array} cities
 * @param {Function} onDetailClick - Callback when 'Details' button is clicked.
 */
export function renderCityList(cities, onDetailClick) {
    elements.cityList.innerHTML = "";
    if (cities.length > 0) {
        elements.listTitle.style.display = "block";
        clearStatus();
    } else {
        elements.listTitle.style.display = "none";
    }

    cities.forEach((city, index) => {
        const region = city.state ? city.state : "Türkiye";
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${city.name}</h3>
            <p>
                <img src="https://flagcdn.com/24x18/tr.png" alt="TR">
                ${region} <br>
                <small>Enlem: ${city.lat.toFixed(2)} | Boylam: ${city.lon.toFixed(2)}</small>
            </p>
            <button class="detail-btn">Hava Durumunu Gör</button>
        `;

        // Add event listener to the button
        const btn = card.querySelector('.detail-btn');
        btn.addEventListener('click', () => onDetailClick(index));

        elements.cityList.appendChild(card);
    });
}

/**
 * Renders weather details.
 * @param {Object} data - Weather data from API.
 */
export function renderWeatherDetails(data) {
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    const description = data.weather[0].description.toUpperCase();

    elements.weatherDetail.innerHTML = `
        <h2>${data.name}</h2>
        <div style="text-align:center">
            <img src="${iconUrl}" alt="Hava Durumu">
        </div>
        <div class="weather-temp">${Math.round(data.main.temp)}°C</div>
        <p style="font-size:1.2rem; color:var(--text-color); opacity: 0.8;">${description}</p>

        <div class="weather-info-grid">
            <div><strong>Hissedilen:</strong> ${Math.round(data.main.feels_like)}°C</div>
            <div><strong>Nem:</strong> %${data.main.humidity}</div>
            <div><strong>Rüzgar:</strong> ${data.wind.speed} m/s</div>
            <div><strong>Basınç:</strong> ${data.main.pressure} hPa</div>
            <div><strong>En Yüksek:</strong> ${Math.round(data.main.temp_max)}°C</div>
            <div><strong>En Düşük:</strong> ${Math.round(data.main.temp_min)}°C</div>
        </div>
    `;
}

/**
 * Shows the detail view and hides the list.
 */
export function showDetailView() {
    elements.detailSection.classList.remove("hidden");
    elements.mainContent.classList.add("hidden");
}

/**
 * Hides the detail view and shows the list.
 */
export function hideDetailView() {
    elements.detailSection.classList.add("hidden");
    elements.mainContent.classList.remove("hidden");
}

/**
 * Updates the theme button text based on current theme.
 * @param {boolean} isDark
 */
export function updateThemeButton(isDark) {
    if (isDark) {
        elements.themeBtn.textContent = "☀️ Açık Mod";
    } else {
        elements.themeBtn.textContent = "🌙 Koyu Mod";
    }
}
