# 🕵️ Casus Kim? | Özel Grup Oyunu

> **Sürüm 2.0.2** — Oyun ekranı, aktif tur ve soru-cevap deneyimi yenilendi.

## 2.0.2 Yenilikleri
* Oyun ekranına operasyon başlığı, aktif soru numarası ve oyuncu şeridi eklendi.
* Oyuncu listesinde mevcut kullanıcı görsel olarak ayırt edilir.
* Tamamlanan soru-cevap sayısı oyun HUD alanında gösterilir.
* Gizli kimlik ve sabotaj kartı alanı daha belirgin, tematik bir tasarıma kavuştu.
* Aktif hamle kartı, soru/cevap alanları ve gönderme butonları mobil kullanım için iyileştirildi.
* Soru-cevap geçmişi daha okunaklı kartlara dönüştürüldü.
* Mevcut oyun akışı, Firebase alanları ve işlevsel element kimlikleri korundu.

## 2.0.1 Yenilikleri

## 2.0.1 Yenilikleri
* Yeni karşılama alanı, daha net oyun açıklaması ve belirgin başlangıç akışı.
* Oyuncu adı ve oda kodu alanları mobil kullanım için yeniden tasarlandı.
* “Nasıl oynanır?” bölümü açılır/kapanır hale getirildi.
* Lobi; davet kodu, oyuncu listesi ve mekan havuzu bölümleriyle yeniden düzenlendi.
* Oyuncu kartları, kurucu etiketi ve sabit başlatma alanı görsel olarak iyileştirildi.
* Son kullanılan oyuncu adı yerel olarak hatırlanır.
* Hareket azaltma tercihi olan cihazlarda animasyonlar azaltılır.

Arkadaş grubunuzla aynı anda çevrimiçi olmanıza gerek kalmadan, herkesin kendi müsait zamanında girip hamlesini yapabileceği **asenkron (sıra tabanlı)** ve tarayıcı tabanlı "Casus Kim?" (Spyfall) web oyunu.

🔗 **Canlı Oyun Linki:** [https://erenoden.github.io/Casuskim/](https://erenoden.github.io/Casuskim/)

## ✨ Özellikler
* **Asenkron Oyun Akışı:** Herkesin aynı anda oyunda olmasına gerek yoktur. Sırası gelen oyuncu istediği zaman odaya girip sorusunu sorar, hedef oyuncu müsait olduğunda cevabını yazar.
* **Sabotaj Kartları (Özel Güçler):** Her oyuncuya el başında tek kullanımlık özel kart (Zorunlu Kelime Tuzağı, Ayna Yönlendirme veya Casus Sis Bombası) atanır.
* **Üyelik Gerektirmez:** Sadece isminizi ve oda kodunu yazarak anında oyuna katılabilirsiniz.
* **PWA (Mobil Uygulama Desteği):** Hem iPhone (Safari > Paylaş > Ana Ekrana Ekle) hem de Android cihazlarda özel ikonuyla tam ekran uygulama olarak kurulabilir.
* **Otomatik Veritabanı Temizliği:** 30 günden eski oyun odaları arka planda otomatik olarak temizlenir.

## 🛠️ Kullanılan Teknolojiler
* **Frontend:** HTML5, Tailwind CSS, Lucide Icons, PWA Manifest & Service Worker
* **Backend / Veritabanı:** Firebase Firestore
