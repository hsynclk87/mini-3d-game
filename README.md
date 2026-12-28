# mini-3d-game

Three.js tabanlı, build adımı gerektirmeyen iki statik 3D web uygulaması içerir.

## 1. Demiryolu Simülatörü (`index.html`)

Gebze → İzmit ana hattında çalışan elektrikli lokomotif simülatörü.

- **Özellikler:**
  - Görünür lokomotif + 2 yolcu vagonu (Ön, Yan ve Takip kameralarında)
  - 4 kamera modu: Kabin, Ön, Yan, Takip
  - İleri / Geri / Boş reversör ve işaretli hız fiziği (eğim, direnç, fren)
  - Yaklaşınca kırmızıya dönen ve önünde durunca yeşile açılan sinyaller
  - Hız limiti bölgeleri (120 / 100 / 40 km/sa) ve sefer puanı
  - InstancedMesh ile optimize edilmiş ağaçlar ve treni takip eden gölge kamerası
  - Lokomotif farı, Web Audio motor/ray/korna sesi, mobil uyumlu HUD

- **Kontroller:**
  - `W` / `S`: Çekiş artır / azalt
  - `X`: Fren artır
  - `R`: Geri vites
  - `E`: Acil fren
  - `Boşluk`: Korna
  - `←` / `→` veya fare sürükleme: Kabin görüşü

## 2. 3D Model Görüntüleyici (`iett-bus-simulator/index.html`)

GLB araç modellerini (`assets/model.glb`) OrbitControls ile inceleme alanı.

## Yerel Çalıştırma

Herhangi bir statik HTTP sunucusuyla çalıştırabilirsiniz:

```bash
python3 -m http.server 8000
```

- Demiryolu Simülatörü: `http://localhost:8000/`
- 3D Model Görüntüleyici: `http://localhost:8000/iett-bus-simulator/`
