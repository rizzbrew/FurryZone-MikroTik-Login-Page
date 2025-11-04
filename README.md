# FurryZone MikroTik Login Page

Halaman login hotspot untuk **MikroTik Router**, dibuat agar tampilan autentikasi terlihat lebih bersih, ringan, dan mudah disesuaikan.  
Semua pengaturan utama (seperti nama, warna, paket, harga, dan kontak) dapat dikonfigurasi langsung melalui file `config.js`.

## Fitur
- Desain 3D login page responsif dan ringan
- Branding mudah diatur lewat `config.js`
- Tampilan halaman login, status, dan logout sudah terintegrasi
- Mendukung mode maintenance dan tautan sosial media
- Kompatibel dengan semua versi MikroTik Hotspot


## Struktur Folder
```
assets/
├── css/            # Style Web
├── fonts/          # Font Web
├── img/            # Img Logo
└── js/             # Script Web
```
```
login.html          # Halaman login hotspot
logout.html         # Halaman logout
status.html         # Halaman status koneksi
maintenance.html    # Halaman maintenance (jika diaktifkan)
```

## Preview

### Login Page
![Login Preview](https://raw.githubusercontent.com/rizzbrew/mystorg/refs/heads/main/login-dekstop.png)

### Redirect Page
![Logout Preview](https://raw.githubusercontent.com/rizzbrew/mystorg/refs/heads/main/redirect-dekstop.png)

### Status Page
![Status Preview](https://raw.githubusercontent.com/rizzbrew/mystorg/refs/heads/main/status-dekstop.png)

### Logout Page
![Logout Preview](https://raw.githubusercontent.com/rizzbrew/mystorg/refs/heads/main/logout-dekstop.png)

### Maintenance Page
![Logout Preview](https://raw.githubusercontent.com/rizzbrew/mystorg/refs/heads/main/maintenance-dekstop.png)


## Konfigurasi Utama
Semua pengaturan dapat dilakukan di file:
```
/assets/js/config.js
```

Contoh konfigurasi:

```js
const CONFIG = {
  phoneNumber: "6289505648501",
  brand: {
    title: "FURRYZONE",
    titleY: "FurryZone",
    subtitle: "furry.ids",
    username: "RizzyFuzz"
  },
  wifi: {
    protocol: "http",
    dns: "furry.ids",
    ssid: "FurryZone"
  },
  voucher: {
    1: { durasi: "5 Jam", speed: "2Mbps", role: "Silver" },
    2: { durasi: "24 Jam", speed: "5Mbps", role: "Gold" },
    3: { durasi: "1 Bulan", speed: "10Mbps", role: "Platinum" }
  },
  hargaLogin: {
    1: "Rp3.000",
    2: "Rp5.000",
    3: "Rp100.000"
  },
  maintenance: {
    enabled: false,
    message: "Under Maintenance",
    description: "Kami sedang melakukan pemeliharaan sistem.",
    estimatedTime: "1 Hari"
  }
};
```

## Cara Menggunakan
1. Buka **Winbox** → menu **Files**.  
2. Upload semua file proyek ini ke folder **hotspot/** di router.  
3. Ubah konfigurasi sesuai kebutuhan lewat `config.js`.  
4. Coba login dari browser melalui jaringan hotspot.  


## Kustomisasi Cepat
- Logo & ikon → `/assets/img/`
- Warna & font → `/assets/css/style.css`
- Informasi utama → `/assets/js/config.js`
- Pesan maintenance → aktifkan `maintenance.enabled = true`

## Informasi
- **Author:** [RizzyFuzz](https://github.com/rizzbrew)  
- **Proyek:** FurryZone MikroTik Login Page  
- **Lisensi:** MIT  

## 💻 Jasa Desain Login Page & Voucher
Ingin tampilan hotspot kamu punya gaya unik seperti ini?  
Saya juga menerima **jasa pembuatan & desain custom** untuk:
- Halaman login, status, logout MikroTik  
- Desain voucher hotspot (digital / cetak)  
- Penyesuaian branding & logo hotspot  

**Kontak:**
- WhatsApp: [Klik di sini](https://wa.me/6289505648501)  
- Instagram: [@rizzlogy_](https://instagram.com/rizzlogy_)

💬 Konsultasi gratis dulu, baru tentuin desain yang kamu mau!

Terima kasih sudah menggunakan FurryZone Login Page.  
Jika kamu merasa proyek ini membantu, boleh kasih ⭐ di GitHub 😄
