# TaskFlow — Görev Yönetim Uygulaması

Küçük ve orta büyüklükteki şirketler için görev takip sistemi.

## Kurulum

```bash
cd taskflow
npm install
npm start
```

Tarayıcınızda `http://localhost:3000` otomatik açılır.

---

## Özellikler

- **3 Rol:** Admin, Yönetici, Çalışan — her biri farklı yetki ve ekran
- **Görev kartları:** Öncelik rengi, başlangıç/bitiş tarihi, atayan, ilerleme çubuğu
- **Tamamlanmış görevler** soluk/desature görünür, en sona atılır
- **Gecikmeli görevler** kırmızı banner şeridinde ayrıca listelenir
- **Görev detay sayfası:** Her karta tıklayınca açılır (slide animasyonu)
- **Chat:** Görev içinde ikili mesajlaşma, gerçek zamanlı görünüm
- **Belgeler:** Dosya yükleme simülasyonu, ayrı panel
- **Bildirimler:** Rol bazlı çan ikonu — yalnızca ilgili kişilere gider
  - Yeni görev atama, mesaj, belge yükleme, süre uyarısı
  - Okunmamış sayaç (kırmızı badge), tıklayınca ilgili göreve yönlendirme

---

## Proje Yapısı

```
src/
├── data/
│   └── data.js                  # Kullanıcılar, görevler, yardımcı fonksiyonlar
├── hooks/
│   └── useNotifications.js      # Bildirim state yönetimi
├── components/
│   ├── Topbar.jsx/.css
│   ├── Sidebar.jsx/.css
│   ├── TaskCard.jsx/.css
│   ├── BellNotifications.jsx/.css
│   └── NewTaskModal.jsx/.css
├── pages/
│   ├── Login.jsx/.css
│   ├── Dashboard.jsx/.css       # Ana panel (Home, Tasks, Users)
│   └── TaskDetail.jsx/.css      # Görev detay + chat + belgeler
├── App.jsx                      # Kök bileşen, routing, state
└── index.css                    # Global stiller ve animasyonlar
```

---

## Rol Yetkileri

| Özellik            | Admin | Yönetici | Çalışan |
|--------------------|:-----:|:--------:|:-------:|
| Tüm görevleri gör  | ✅    | ✅       | ❌      |
| Kendi görevlerini gör | ✅ | ✅       | ✅      |
| Görev oluştur      | ✅    | ✅       | ❌      |
| Kullanıcılar sayfası | ✅  | ❌       | ❌      |
| Görev detayı / chat | ✅   | ✅       | ✅      |

---

## Sonraki Adımlar

- **Backend:** Node.js + Express + PostgreSQL veya Firebase
- **Gerçek Auth:** JWT tabanlı kimlik doğrulama
- **Gerçek dosya yükleme:** Multer veya Firebase Storage
- **Bildirimler:** WebSocket ile gerçek zamanlı push
- **Drag & Drop:** Kanban board görünümü
- **Filtreleme:** Öncelik, durum, tarih filtresi

## Üretim Build

```bash
npm run build
```
