# AnimalAR

Aplikasi mobile (Expo / React Native, TypeScript) untuk pengunjung **Kebun Binatang Bonto Marannu**: jelajahi informasi hewan, lalu arahkan kamera ke marker cetak untuk memunculkan model 3D hewan dalam Augmented Reality.

## Screenshot dan demo

<!-- TODO: tambahkan screenshot (Home, daftar hewan, detail, layar AR) dan GIF scan marker dari perangkat asli. -->

> Belum ada. Bagian ini sengaja dikosongkan sampai rekaman dari perangkat asli tersedia.

## Fitur

- Jelajah hewan berdasarkan **kategori** (Mamalia, Reptil, Burung, Ikan, Avertebrata) atau **habitat** (Darat, Air, Air dan Darat).
- Pencarian nama hewan di dalam daftar.
- Halaman detail berisi foto dan deskripsi (19 hewan, data lokal tanpa backend).
- Scan marker untuk 9 hewan: monyet, ikan badut, elang emas, penguin Afrika, kupu-kupu, burung Norfolk, kura-kura, bunglon, kuaus raja.
- Penanganan izin kamera, status marker (mencari, ditemukan, hilang), pesan error, dan tombol coba lagi.
- Tema terang dan gelap.

## Alur pengguna

```mermaid
flowchart TD
    A[Buka aplikasi] --> B[Home]
    B --> C[Pilih kategori atau habitat]
    C --> D[Daftar hewan + pencarian]
    D --> E[Detail hewan]
    E --> F{Punya model AR?}
    F -- tidak --> D
    F -- ya --> G[Scan dengan Kamera]
    G --> H{Izin kamera?}
    H -- ditolak --> I[Minta ulang / buka Pengaturan]
    I --> H
    H -- diberikan --> J[Arahkan ke marker cetak]
    J --> K[Model 3D tampil di atas marker]
```

## Arsitektur

Ada dua engine AR. Pilihannya ditentukan saat build lewat `EXPO_PUBLIC_AR_ENGINE`.

```mermaid
flowchart LR
    subgraph App[Aplikasi Expo]
        S[Expo Router screens] --> CAM["camera/[id]"]
        DATA[constants/Images.ts] --> S
        CAM -->|default: webview| WV[WebArView]
        CAM -->|viro| VR[ViroArView]
        ASSET[constants/arAssets.ts] --> VR
    end
    WV -->|"https + ?animal=slug"| PAGE["webView/index.html (AR.js + A-Frame)"]
    PAGE -->|postMessage: ready, markerFound, markerLost, error| WV
    PAGE --> FILES[webView/public: GLB dan marker]
    VR -->|aset dibundel| FILES
```

| | WebView (default) | ViroReact (`viro`) |
|---|---|---|
| Render | AR.js + A-Frame di halaman web | ARCore / ARKit native |
| Marker | file `.patt` | image tracking dari PNG marker |
| Aset 3D | diunduh dari hosting halaman AR | dibundel di aplikasi |
| Butuh internet saat AR | ya (halaman, model, library CDN) | tidak untuk aset |
| Status | jalur utama | eksperimental, **belum diuji di perangkat** |

`slug` hewan adalah kontrak antara `constants/Images.ts`, `constants/arAssets.ts`, dan `webView/index.html`. Kontrak ini dijaga oleh `utils/arContract.test.ts`.

## Setup

Prasyarat: Node.js (CI memakai versi 20), Yarn v1, dan untuk build lokal Android Studio / Xcode.

```bash
git clone https://github.com/ookapratama/expo_AR.git
cd expo_AR
yarn install
cp .env.example .env
yarn start
```

Proyek ini memakai `yarn.lock`; jangan memakai npm atau pnpm. Aplikasi memuat modul native (ViroReact), jadi gunakan development build (`yarn android` / `yarn ios`) atau APK dari EAS.

## Environment variable

| Variabel | Nilai | Keterangan |
|---|---|---|
| `EXPO_PUBLIC_AR_HOST_URL` | URL `https://` halaman AR | Wajib untuk engine WebView. Tanpa query string atau `#`. Jika kosong atau bukan https, layar AR menampilkan pesan "belum dikonfigurasi". |
| `EXPO_PUBLIC_AR_ENGINE` | `webview` (default) atau `viro` | Nilai selain `viro` dianggap `webview`. |

Nilai `EXPO_PUBLIC_*` ikut tertanam di bundle aplikasi, jadi jangan diisi rahasia. Setelah mengubah `.env`, jalankan ulang `yarn start`.

## Hosting halaman AR

Folder `webView/` adalah situs statis. Kamera di browser hanya bisa dipakai lewat https.

**GitHub Pages** (workflow `.github/workflows/pages.yml`, hanya dijalankan manual):

1. Di GitHub buka *Settings > Pages*, pilih *Source: GitHub Actions*.
2. Buka *Actions > Deploy AR page > Run workflow*. Workflow harus sudah ada di default branch.
3. Salin URL yang tampil pada hasil deploy ke `EXPO_PUBLIC_AR_HOST_URL`.

Hosting statis lain juga bisa, selama isi `webView/` disajikan apa adanya. Halaman tidak boleh me-redirect ke domain lain karena WebView hanya mengizinkan origin yang dikonfigurasi.

## Build APK dengan EAS

Profil `preview` di `eas.json` menghasilkan APK untuk distribusi internal.

1. Pasang EAS CLI dan masuk: `yarn global add eas-cli`, lalu `eas login`.
2. `extra.eas.projectId` di `app.json` terikat ke akun pemilik proyek. Jika memakai akun lain, hapus lalu jalankan `eas init`.
3. `.env` tidak ikut terunggah. Daftarkan variabel di environment `preview` milik EAS:

   ```bash
   eas env:create --environment preview --name EXPO_PUBLIC_AR_HOST_URL --value <url-halaman-ar> --visibility plaintext
   ```

4. Build: `eas build --platform android --profile preview`.

## Mencetak marker

Cetak gambar berikut dengan seluruh bingkai hitamnya, di kertas tidak mengilap. Untuk engine Viro, lebar marker diasumsikan **10 cm**.

| Hewan | Marker |
|---|---|
| Monyet | [pattern-monyet.png](webView/public/marker/image/pattern-monyet.png) |
| Ikan badut | [pattern-badut.png](webView/public/marker/image/pattern-badut.png) |
| Elang emas | [pattern-elangEmas.png](webView/public/marker/image/pattern-elangEmas.png) |
| Penguin Afrika | [pattern-penguin.png](webView/public/marker/image/pattern-penguin.png) |
| Kupu-kupu | [pattern-kupukupu.png](webView/public/marker/image/pattern-kupukupu.png) |
| Burung Norfolk | [pattern-burungNorfolk.png](webView/public/marker/image/pattern-burungNorfolk.png) |
| Kura-kura | [pattern-kurakura.png](webView/public/marker/image/pattern-kurakura.png) |
| Bunglon | [pattern-bunglon.png](webView/public/marker/image/pattern-bunglon.png) |
| Kuaus raja | [pattern-kuausRaja.png](webView/public/marker/image/pattern-kuausRaja.png) |

## Pengujian

```bash
yarn tsc --noEmit
yarn lint
yarn jest --ci
```

`yarn test` menjalankan Jest dalam mode watch. CI (`.github/workflows/ci.yml`) menjalankan tiga perintah di atas pada setiap push dan pull request.

Test mencakup logika filter/pencarian dan kontrak AR: slug unik, berkas model dan marker ada, ukuran model maksimal 5 MB dengan minimal satu mesh, serta kesesuaian daftar hewan AR di ketiga sumber. Test **tidak** menguji kamera, deteksi marker, atau tampilan 3D.

## Keterbatasan

- Engine ViroReact belum diuji di perangkat: posisi, skala model, dan deteksi marker belum dikalibrasi.
- 10 hewan belum punya model 3D: burung cendrawasih, komodo, harimau, badak bercula satu, burung kakak tua, kepiting, ular kobra, burung orange, burung toto toucan, macan tutul.
- Engine WebView bergantung pada internet, hosting halaman AR, dan CDN untuk A-Frame serta AR.js.
- Konten hewan ditulis langsung di kode; belum ada backend atau panel admin.
- Di iOS, plugin ViroReact masih menambahkan deskripsi izin galeri foto ke `Info.plist`, walaupun aplikasi tidak memakai galeri. Build iOS belum diuji.

## Roadmap

- Screenshot dan GIF demo dari perangkat asli.
- Uji dan kalibrasi ViroReact di perangkat Android dan iOS.
- Model 3D untuk hewan yang belum punya.
- Menyertakan library AR.js dan A-Frame di hosting sendiri, tanpa CDN.
