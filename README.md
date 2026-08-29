# kijanilink MikroTik Login Page

Halaman login hotspot untuk **MikroTik Router** bertema **kijanilink** — gelap premium dengan aksen oranye berpendar (link glow), terinspirasi dari logo **K** kijanilink.

Semua pengaturan utama (nama brand, harga, paket voucher, kontak WhatsApp, dan sosial media) dapat dikonfigurasi langsung melalui file `config.js`.

## Fitur
- Desain 3D login page responsif & ringan (card flip: Voucher ⇄ Member)
- Tema gelap premium + aksen oranye bernuansa glow
- Branding mudah diatur lewat `config.js`
- Halaman login, status, dan logout sudah terintegrasi
- Mendukung mode maintenance dan tautan sosial media
- Kompatibel dengan semua versi MikroTik Hotspot

## Struktur Folder
```
assets/
├── css/            # Style Web (kijanilink.css = tema login baru)
├── fonts/          # Font Web
├── img/            # Logo & ikon (kijanilink-mark.svg, favicon.svg)
└── js/             # Script Web
```
```
login.html          # Halaman login hotspot (3D flip card)
status.html         # Halaman status koneksi / dashboard
logout.html         # Halaman logout
maintenance.html    # Halaman maintenance (jika diaktifkan)
alogin.html         # Varian login alternatif (retheme sesuai tema kijanilink)
```

## Preview
### Login Page
![Login Preview](https://raw.githubusercontent.com/rizzbrew/mystorg/refs/heads/main/login-dekstop.png)

> Logo dapat diganti dengan PNG wordmark kijanilink Anda. Mark SVG sudah disertakan di `assets/img/kijanilink-mark.svg`.

## Konfigurasi Utama
Semua pengaturan dilakukan di:
```
/assets/js/config.js
```

Contoh konfigurasi:

```js
const CONFIG = {
  phoneNumber: "254700000000",
  brand: {
    title: "KIJANILINK",
    titleY: "kijanilink",
    subtitle: "Fast • Reliable • Affordable",
    username: "KijaniLink"
  },
  wifi: {
    protocol: "http",
    dns: "kijanilink.net",
    ssid: "kijanilink"
  },
  voucher: {
    1: { durasi: "2 Jam", speed: "5Mbps", role: "Bronze" },
    2: { durasi: "1 Hari", speed: "10Mbps", role: "Silver" },
    3: { durasi: "1 Minggu", speed: "20Mbps", role: "Gold" }
  },
  hargaLogin: {
    1: "KSh 20",
    2: "KSh 50",
    3: "KSh 200"
  },
  maintenance: {
    enabled: false,
    message: "Under Maintenance",
    description: "We are upgrading kijanilink hotspot...",
    estimatedTime: "1 Hour"
  }
};
```

## Cara Menggunakan
1. Buka **Winbox** → menu **Files**.
2. Upload semua file proyek ini ke folder **hotspot/** di router.
3. Ubah konfigurasi sesuai kebutuhan lewat `config.js`.
4. Coba login dari browser melalui jaringan hotspot.

## Kustomisasi Cepat
- Logo & ikon → `/assets/img/` (ganti `kijanilink-mark.svg` atau tambahkan PNG)
- Warna & font → `assets/css/kijanilink.css` (halaman login) & `assets/css/style.css` (dashboard)
- Informasi utama → `assets/js/config.js`
- Pesan maintenance → aktifkan `maintenance.enabled = true`

## Informasi
- **Proyek:** kijanilink MikroTik Login Page
- **Lisensi:** MIT

---
Tema ini adalah hasil *rebrand* dari template **FurryZone MikroTik Login Page** oleh [RizzyFuzz](https://github.com/rizzbrew), dengan identitas & palet warna kijanilink yang baru.
