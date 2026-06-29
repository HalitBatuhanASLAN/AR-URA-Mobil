# ARÇURA — Çiftçi Mobil Uygulaması

ARÇURA otonom yabani ot mücadele robotunu sahadan takip etmek ve yönetmek için
geliştirilen React Native (Expo) mobil uygulamasının başlangıç (starter) projesi.

Bu proje, önceden tasarlanan 5 ekranlık web mockup (`arcura_app_mockups.html`)
temel alınarak gerçek bir React Native koduna dönüştürülmüştür. Renkler, fontlar
ve bileşen mantığı mockup ile birebir uyumludur.

---

## 1. Neden Expo / React Native?

- **Tek kod tabanı**: Android + iOS aynı anda, ayrı native geliştirme gerekmez.
- **Hızlı test**: `Expo Go` uygulamasıyla telefona QR kod okutarak anında test edilir,
  native derleme (Xcode/Android Studio kurulumu) gerekmeden.
- **Geniş kütüphane desteği**: harita (`react-native-maps`), grafik, push bildirim vb.
  ileride kolayca eklenebilir.
- **Genişleyebilirlik**: Robot ile haberleşme (REST/MQTT) JavaScript tarafında
  basit bir `fetch`/`axios` katmanıyla entegre edilebilir.

---

## 2. Klasör Yapısı

```
arcura-app/
├── App.tsx                     # Giriş noktası: font yükleme + navigasyon kurulumu
├── app.json                     # Expo uygulama konfigürasyonu
├── babel.config.js
├── tsconfig.json
├── package.json
├── assets/                      # icon, splash (yer tutucu — gerçek görsellerle değiştirin)
└── src/
    ├── theme/                   # Tasarım token'ları (renk, tipografi, boşluk)
    │   ├── colors.ts
    │   ├── typography.ts
    │   ├── spacing.ts
    │   └── index.ts
    ├── types/
    │   └── index.ts             # Ortak TypeScript tipleri
    ├── data/
    │   └── mockData.ts          # Sahte veri — gerçek API ile değiştirilecek
    ├── components/               # Tekrar kullanılabilir UI parçaları
    │   ├── Card.tsx
    │   ├── StatusPill.tsx
    │   ├── Gauge.tsx             # Dairesel batarya/kapsama göstergesi (SVG)
    │   ├── StatTile.tsx
    │   ├── AppButton.tsx
    │   ├── ViewfinderFrame.tsx   # İmza tasarım öğesi: kamera vizör köşeleri
    │   └── ScreenHeader.tsx
    ├── navigation/
    │   └── BottomTabs.tsx        # 5 sekmeli alt navigasyon
    └── screens/
        ├── DashboardScreen.tsx   # Ana Sayfa
        ├── MapScreen.tsx         # Canlı Harita
        ├── DetectionsScreen.tsx  # Tespit Kaydı
        ├── AlertsScreen.tsx      # Bildirimler
        └── ControlScreen.tsx     # Kontrol (Başlat/Duraklat/Durdur, Üsse Dön)
```

---

## 3. Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18 LTS veya üzeri
- npm (Node ile birlikte gelir)
- Telefonunuzda **Expo Go** uygulaması (App Store / Play Store, ücretsiz)

### Adımlar

```bash
# 1) Bağımlılıkları yükleyin
npm install

# 2) Geliştirme sunucusunu başlatın
npx expo start
```

Terminalde bir QR kod belirecek:
- **Android**: Expo Go uygulamasını açıp QR kodu okutun.
- **iOS**: Kamera uygulamasıyla QR kodu okutun, açılan bağlantıyı Expo Go ile açın.
- **Aynı Wi-Fi ağında olduğunuzdan emin olun** (telefon ve bilgisayar).

Web tarayıcısında önizleme için:
```bash
npm run web
```

---

## 4. Gerçek Robotla Bağlantı (Sonraki Adım)

Şu an tüm veriler `src/data/mockData.ts` içinde sahte (mock) olarak tanımlıdır.
Gerçek entegrasyon için önerilen adımlar:

1. `src/services/api.ts` dosyası oluşturup robottaki Jetson Nano üzerinde çalışan
   bir REST API'ye (örn. FastAPI/Flask) `fetch` ile bağlanın.
2. Telemetri verisi için polling (örn. her 3 saniyede bir) veya WebSocket/MQTT
   kullanılabilir (büyük tarlalarda LoRa üzerinden gelen veri bir gateway/sunucuda
   toplanıp buradan uygulamaya iletilmelidir).
3. `MapScreen.tsx` içindeki stilize tarla görünümü, saha denemeleri başladığında
   gerçek GPS koordinatlarıyla `react-native-maps` kullanılarak değiştirilebilir.
4. `app.json` içindeki `extra.apiBaseUrl` değerini gerçek sunucu adresinizle güncelleyin.

---

## 5. Git Reposuna Aktarma

```bash
cd arcura-app
git init
git add .
git commit -m "ARÇURA çiftçi uygulaması - ilk iskelet (5 ekran)"

# Uzak repo bağlama (kendi reponuzun URL'sini kullanın)
git remote add origin <REPO_URL>
git branch -M main
git push -u origin main
```

> `.gitignore` dosyası `node_modules/`, `.expo/` gibi klasörleri zaten hariç tutar.

---

## 6. Kod Stili

```bash
npm run lint      # ESLint kontrolü
npm run format    # Prettier ile otomatik biçimlendirme
```

---

## 7. Notlar

- Fontlar `@expo-google-fonts` paketleriyle yüklenir, internet bağlantısı olmadan
  ilk derlemede paket içine gömülür (offline çalışmaya devam eder).
- Tasarım token'ları (`src/theme/`) web mockup'la birebir aynı hex değerlerini kullanır;
  ileride yeni ekran eklerken bu dosyalardan renk/font seçin, sabit değer yazmayın.
- `ViewfinderFrame` bileşeni projenin görsel imzasıdır (kamera vizör köşeleri) —
  yeni ekranlarda görsel/kamera ile ilgili alanlarda tekrar kullanılması önerilir.
