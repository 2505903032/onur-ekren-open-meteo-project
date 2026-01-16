# Hava Durumu Uygulaması (Bütünleme Projesi)

Bu proje, **Ön Yüz Yazılım Geliştirme** dersi bütünleme ödevi olarak hazırlanmıştır. Kullanıcının girdiği şehir ismine göre arama yapan ve seçilen şehrin anlık hava durumu verilerini gösteren Tek Sayfa Uygulamasıdır (SPA).

**Öğrenci Bilgileri:**
* **Ad Soyad:** Onur Ekren
* **Öğrenci No:** 2505903032

## Kullanılan API
Projede **OpenWeatherMap API** kullanılmıştır.
* **API Servisi:** https://openweathermap.org/api
* **Kullanılan Endpoint Örneği (Arama):** `https://api.openweathermap.org/geo/1.0/direct?q=Ankara,TR&limit=5...`
* **Kullanılan Endpoint Örneği (Detay):** `https://api.openweathermap.org/data/2.5/weather?lat=...&lon=...`

## Uygulama Nasıl Çalışıyor?
1.  **Arama:** Kullanıcı bir şehir ismi girer. Uygulama, Geocoding API servisine istek atar.
2.  **Filtreleme:** Gelen sonuçlar arasından sadece Türkiye (TR) lokasyonları filtrelenir ve aynı isme sahip tekrarlayan sonuçlar temizlenerek listelenir.
3.  **Görüntüleme:** Listeden bir şehre tıklandığında, o şehrin enlem ve boylam bilgileri kullanılarak ikinci bir API isteği atılır ve detaylı hava durumu (sıcaklık, rüzgar, nem vb.) ekrana getirilir.
4.  **SPA Yapısı:** Arama sonuçları ve detay ekranı arasındaki geçişler sayfa yenilenmeden dinamik olarak yapılır.

## Kullanılan JavaScript Konuları
Projede aşağıdaki JavaScript yapıları kullanılmıştır:
* **Fetch API & Async/Await:** Asenkron veri çekme işlemleri için.
* **DOM Manipülasyonu:** Verilerin ekrana yazdırılması (`innerHTML`, `document.createElement`).
* **Dizi Metotları:** `forEach` (listeleme), `filter` (TR filtreleme), `sort` (sıralama).
* **LocalStorage:** Tema tercihinin (Koyu Mod) tarayıcıda saklanması için.
* **Event Listeners:** Buton tıklamaları ve input işlemleri için.

## Bonus Özellikler
* **Koyu Mod (Dark Mode):** Kullanıcı temayı değiştirebilir ve bu tercih sayfayı yenilese bile hatırlanır.
* **Sıralama (A-Z / Z-A):** Arama sonuçları şehir ismine göre alfabetik olarak sıralanabilir.