// Gerekli HTML elemanlarını seçtim
const searchInput = document.getElementById("searchInput");
const cityList = document.getElementById("cityList");
const statusMessage = document.getElementById("statusMessage");
const detailSection = document.getElementById("detailSection");
const weatherDetail = document.getElementById("weatherDetail");
const mainContent = document.getElementById("mainContent");
const sortSelect = document.getElementById("sortSelect");
const listTitle = document.getElementById("listTitle");

// API Anahtarım
const API_KEY = "434d85a8632a5b2931eff1887532601d";

// Şehirleri tutacağımız liste
let bulunanSehirler = [];

// Sayfa açılınca kayıtlı tema var mı diye bak
window.onload = function() {
    const kayitliTema = localStorage.getItem("tema");
    if (kayitliTema === "dark") {
        document.body.classList.add("dark-mode");
        const themeBtn = document.getElementById("themeBtn");
        if(themeBtn) themeBtn.textContent = "☀️ Açık Mod";
    }
};

// 1- Arama yapma fonksiyonu
async function aramaYap() {
    const sehirAdi = searchInput.value.trim();
    
    // Boş mu kontrol et
    if (!sehirAdi) {
        statusMessage.textContent = "Lütfen bir şehir adı yazın.";
        return;
    }

    // --- DÜZELTME 1: Yeni arama yapınca detay ekranını kapat ---
    detailSection.classList.add("hidden");   
    mainContent.classList.remove("hidden");  
    // ---------------------------------------------------------

    statusMessage.textContent = "Aranıyor...";
    cityList.innerHTML = "";
    listTitle.style.display = "none";

    try {
        // limit=10 yaptık ki filtreleyince elimizde veri kalsın
        const url = `https://api.openweathermap.org/geo/1.0/direct?q=${sehirAdi},TR&limit=10&appid=${API_KEY}`;
        
        const response = await fetch(url);
        
        // Hata kontrolü
        if (!response.ok) throw new Error("Bağlantı hatası");
        
        const data = await response.json();

        // Veri geldiyse
        if (data && data.length > 0) {
            
            // --- DÜZELTME 2: AYNI İSİMLERİ FİLTRELEME ---
            const temizListe = [];
            const eklenenIsimler = [];

            data.forEach(sehir => {
                // Eğer bu şehir ismini daha önce listeye eklemediysek ekle
                if (!eklenenIsimler.includes(sehir.name)) {
                    temizListe.push(sehir);
                    eklenenIsimler.push(sehir.name);
                }
            });
            // ---------------------------------------------

            if (temizListe.length > 0) {
                bulunanSehirler = temizListe; 
                listeyiOlustur(bulunanSehirler);
                statusMessage.textContent = "";
                listTitle.style.display = "block";
            } else {
                statusMessage.textContent = "Sonuç bulunamadı.";
                bulunanSehirler = [];
            }
            
        } else {
            statusMessage.textContent = "Şehir bulunamadı.";
            bulunanSehirler = [];
        }

    } catch (error) {
        console.error(error);
        statusMessage.textContent = "Bir hata oluştu.";
    }
}

// 2- Listeyi ekrana basma fonksiyonu (forEach kullanımı)
function listeyiOlustur(liste) {
    cityList.innerHTML = ""; 

    liste.forEach((sehir, index) => {
        // Eğer state bilgisi yoksa Türkiye yazsın
        const bolge = sehir.state ? sehir.state : "Türkiye";

        cityList.innerHTML += `
            <div class="card">
                <h3>${sehir.name}</h3>
                <p>
                    <img src="https://flagcdn.com/24x18/tr.png" alt="TR"> 
                    ${bolge} <br>
                    <small>Enlem: ${sehir.lat.toFixed(2)} | Boylam: ${sehir.lon.toFixed(2)}</small>
                </p>
                <button class="detail-btn" onclick="havaDurumuGetir(${index})">Hava Durumunu Gör</button>
            </div>
        `;
    });
}

// 3- Detayları çekme fonksiyonu
async function havaDurumuGetir(index) {
    // Listeden seçilen şehri al
    const secilenSehir = bulunanSehirler[index];

    if (!secilenSehir) return;

    // Yükleniyor ekranı
    detailSection.classList.remove("hidden");
    mainContent.classList.add("hidden");
    weatherDetail.innerHTML = "<h3>Yükleniyor...</h3>";

    try {
        // Koordinatlara göre hava durumu isteği
        const lat = secilenSehir.lat;
        const lon = secilenSehir.lon;
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=tr&appid=${API_KEY}`;

        const res = await fetch(weatherUrl);
        const data = await res.json();

        // İkonu almak için
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
        
        // Açıklamayı büyük harf yap
        const durumAciklama = data.weather[0].description.toUpperCase();

        // Detayları ekrana yazdır
        weatherDetail.innerHTML = `
            <h2>${data.name}</h2>
            
            <div style="text-align:center">
                <img src="${iconUrl}" alt="Hava Durumu">
            </div>
            
            <div class="weather-temp">${Math.round(data.main.temp)}°C</div>
            <p style="font-size:1.2rem; color:#555;">${durumAciklama}</p>
            
            <div class="weather-info-grid">
                <div><strong>Hissedilen:</strong> ${Math.round(data.main.feels_like)}°C</div>
                <div><strong>Nem:</strong> %${data.main.humidity}</div>
                <div><strong>Rüzgar:</strong> ${data.wind.speed} m/s</div>
                <div><strong>Basınç:</strong> ${data.main.pressure} hPa</div>
                <div><strong>En Yüksek:</strong> ${Math.round(data.main.temp_max)}°C</div>
                <div><strong>En Düşük:</strong> ${Math.round(data.main.temp_min)}°C</div>
            </div>
        `;

    } catch (err) {
        console.error(err);
        weatherDetail.innerHTML = "<p style='color:red'>Veri alınamadı.</p>";
    }
}

// Detaydan geri dönme
function detayKapat() {
    detailSection.classList.add("hidden");
    mainContent.classList.remove("hidden");
}

// Bonus: Sıralama yapma (Sort metodu)
function sirala() {
    const yon = sortSelect.value;
    
    if (yon === "az") {
        // A'dan Z'ye
        bulunanSehirler.sort((a, b) => a.name.localeCompare(b.name));
    } else if (yon === "za") {
        // Z'den A'ya
        bulunanSehirler.sort((a, b) => b.name.localeCompare(a.name));
    }
    
    // Listeyi güncelle
    listeyiOlustur(bulunanSehirler);
}

// Bonus: Tema değiştirme (LocalStorage)
function temaDegistir() {
    document.body.classList.toggle("dark-mode");
    const btn = document.getElementById("themeBtn");

    if (document.body.classList.contains("dark-mode")) {
        btn.textContent = "☀️ Açık Mod";
        localStorage.setItem("tema", "dark");
    } else {
        btn.textContent = "🌙 Koyu Mod";
        localStorage.setItem("tema", "light");
    }
}