// ===============================
// ⚙️ KIJANILINK HOTSPOT CONFIG
// ===============================
// ▸ Edit the values below to match your business.
// ▸ This file is loaded by every hotspot page and keeps the
//   whole design customised from one place.

(function() {
  try {
    const CONFIG = {
      // 📞 WhatsApp number (international format, no "+") — used for ordering vouchers
      phoneNumber: "254700000000",

      // 🏷️ Branding
      brand: {
        title: "KIJANILINK",          // large wordmark
        titleY: "kijanilink",         // friendly casing used in the dashboard footer
        subtitle: "Fast • Reliable • Affordable", // tagline under the logo
        username: "KijaniLink",       // admin name used on the profile chip
      },

      // 🌐 Hotspot network details
      wifi: {
        protocol: "http",
        dns: "kijanilink.net",
        ssid: "kijanilink",
      },

      // 🎟️ Voucher packages (duration, speed & tier)
      // `durasi` is duration, `speed` is speed, `role` is tier
      voucher: {
        1: { durasi: "2 Hours", speed: "5Mbps", role: "Bronze" },
        2: { durasi: "1 Day", speed: "10Mbps", role: "Silver" },
        3: { durasi: "1 Week", speed: "20Mbps", role: "Gold" },
      },

      // 💰 Prices shown on the LOGIN page
      hargaLogin: {
        1: "KSh 20",
        2: "KSh 50",
        3: "KSh 200",
      },

      // 💸 Compact prices shown on the STATUS / DASHBOARD page
      hargaDashboard: {
        1: "20",
        2: "50",
        3: "200",
      },

      // 💬 Pre-filled WhatsApp order message for each package
      textOrder: {
        1: "Hello, I would like to order a Voucher (2 Hours - KSh 20). Is it available?",
        2: "Hello, I would like to order a Voucher (1 Day - KSh 50). Is it available?",
        3: "Hello, I would like to order a Voucher (1 Week - KSh 200). Is it available?",
        default: "Hello, I would like to order a Voucher. Is it available?",
      },

      // 📱 Social media links (set enabled:false to hide)
      social: {
        fb: {
          enabled: true,
          url: "https://facebook.com/kijanilink",
        },
        ig: {
          enabled: true,
          url: "https://instagram.com/kijanilink",
        },
        wa: {
          enabled: true,
          url: "https://whatsapp.com/channel/kijanilink",
        },
      },

      // 🛠️ Maintenance mode (set enabled:true to switch the hotspot into maintenance)
      maintenance: {
        enabled: false,
        message: "Under Maintenance",
        description: "We are upgrading kijanilink hotspot to give you a faster, smoother connection. Hang tight!",
        estimatedTime: "1 Hour",
      },
    };

    // ✅ Expose to the global scope
    if (typeof window !== 'undefined') {
      window.CONFIG = CONFIG;
      console.log("✅ CONFIG loaded successfully!");
    }
  } catch (error) {
    console.error(
      "⚠️ config.js error — please check it again!\nDetail error:",
      error
    );
  }
})();
