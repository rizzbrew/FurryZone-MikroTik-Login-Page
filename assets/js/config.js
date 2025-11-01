// ===============================
// ⚙️ KONFIGURASI UTAMA HOTSPOT
// ===============================

(function() {
  try {
    const CONFIG = {
      // 📞 Nomor WhatsApp utama untuk kontak atau pembelian voucher
      phoneNumber: "6289505648501",

      // 🏷️ Informasi Branding (Logo, Nama, dan Identitas)
      brand: {
        title: "FURRYZONE", // 🔹 Tulisan besar pada logo utama
        titleY: "FurryZone", // 🔹 Nama custom yang muncul di footer & dashboard
        subtitle: "furry.ids", // 🔹 Tulisan kecil di bawah logo
        username: "RizzyFuzz", // 🔹 Nama user/admin yang tampil di samping foto profil
      },

      // 🌐 Konfigurasi jaringan hotspot
      wifi: {
        protocol: "http", // 🔹 Protokol akses hanya (http) 
        dns: "furry.ids", // 🔹 Domain / DNS hotspot
        ssid: "FurryZone", // 🔹 SSID jaringan hotspot (SSID / identitas Mikrotik)
      },

      // 🎟️ Paket voucher beserta detail durasi, kecepatan, dan role-nya
      voucher: {
        1: { durasi: "5 Jam", speed: "2Mbps", role: "Silver" }, // 🕒 Paket 1: 5 jam, 2 Mbps, Silver
        2: { durasi: "24 Jam", speed: "5Mbps", role: "Gold" }, // 🕐 Paket 2: 24 jam, 5 Mbps, Gold
        3: { durasi: "1 Bulan", speed: "10Mbps", role: "Platinum" }, // 🗓️ Paket 3: 1 bulan, 10 Mbps, Platinum
      },

      // 💰 Harga yang ditampilkan di halaman LOGIN
      hargaLogin: {
        1: "Rp3.000", // 💵 Harga untuk Paket 1 (5 Jam)
        2: "Rp5.000", // 💵 Harga untuk Paket 2 (24 Jam)
        3: "Rp100.000", // 💵 Harga untuk Paket 3 (1 Bulan)
      },

      // 💵 Harga yang ditampilkan di halaman DASHBOARD
      hargaDashboard: {
        1: "3K", // 💸 Harga ringkas Paket 1 (5 Jam)
        2: "5K", // 💸 Harga ringkas Paket 2 (24 Jam)
        3: "100K", // 💸 Harga ringkas Paket 3 (1 Bulan)
      },

      // 💬 Text order WhatsApp untuk setiap paket
      textOrder: {
        1: "Permisi, Mau Order Voucher (5 Jam 3K) Bisa?",
        2: "Permisi, Mau Order Voucher (24 Jam 5K) Bisa?",
        3: "Permisi, Mau Order Voucher (1 Bulan 100K) Bisa?",
        default: "Permisi, Mau Order Voucher (Paket) Bisa?"
      },

      // 📱 Konfigurasi Social Media
      social: {
        fb: {
          enabled: true, // 🔹 Set false untuk menyembunyikan Facebook
          url: "https://facebook.com/rizbrew"
        },
        ig: {
          enabled: true, // 🔹 Set false untuk menyembunyikan Instagram
          url: "https://instagram.com/rizzlogy_"
        },
        wa: {
          enabled: true, // 🔹 Set false untuk menyembunyikan WhatsApp Channel
          url: "https://whatsapp.com/channel/0029VbA9x4H7tkOvYq6g4w1v"
        }
      },

      // 🛠️ Mode Maintenance
      maintenance: {
        enabled: false, // 🔹 Set true untuk mengaktifkan mode maintenance
        message: "Under Maintenance", // 💬 Pesan utama 
        description: "Kami Sedang Melakukan Pemeliharaan Sistem Untuk Meningkatkan Layanan WiFi Voucher Kami.", // 📝 Deskripsi detail
        estimatedTime: "1 Hari", // ⏱️ Estimasi waktu selesai
      }
    };

    // ✅ Export ke window object agar bisa diakses global
    if (typeof window !== 'undefined') {
      window.CONFIG = CONFIG;
      console.log("✅ CONFIG berhasil dimuat!");
    }
  } catch (error) {
    console.error(
      "⚠️ config.js sedang error — coba periksa lagi!\nDetail error:",
      error
    );
  }
})();