const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  menuToggle.innerHTML = mobileMenu.classList.contains("active")
    ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="none"/><line x1="200" y1="56" x2="56" y2="200" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="200" y1="200" x2="56" y2="56" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/></svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="none"/><line x1="40" y1="128" x2="216" y2="128" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="40" y1="64" x2="216" y2="64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="40" y1="192" x2="216" y2="192" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/></svg>';
});

function updateClock() {
  const now = new Date();
  document.getElementById("time-info").textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

function updateDateTime() {
  const now = new Date();
  const date = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  document.getElementById("date").textContent = `${date}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();

function showContactInfo() {
  if (mobileMenu.classList.contains("active")) {
    mobileMenu.classList.remove("active");
    menuToggle.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="none"/><line x1="40" y1="128" x2="216" y2="128" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="40" y1="64" x2="216" y2="64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="40" y1="192" x2="216" y2="192" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/></svg>';
  }

  Swal.fire({
    title: "Developer Credits",
    imageUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAACAAAAAgAAgMAAADPyTujAAAACVBMVEVHcEz///8Ay/PqdM4BAAAAAXRSTlMAQObYZgAADdVJREFUeNrs3EEOgyAARFHSO84lOWU3bkxK0Apom/fWNqnkR3ZTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDP0uBk7j+fl+N/LgEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAmCRnORcPvMFQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAAJgpGzsB+/OwD4ArAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAT5KLnIN9AFwBCAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgACYL4N4f18ABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIgHkymPf2BUAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABCAABIAAYJ5N5b18ABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAAATgCASAABIAAEABcl0W8ry8AAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAAQgAASAABAAAkAACAABwPfSUTb2AfbvYR8AVwACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAJ64D7BqJ6A2PGUXwD4ArgAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAANwhDb3np+8EdJSOVf/XPgCuAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAArJCGo78rJ43bCdibvQtgHwBXAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAA/mEfoHaM/p+1IRv7ALgCEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAFgH6CU1nN1sJxkHwBXAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAA7AMcf74elB9hHwBXAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEwJudO8ZRIAaiKNiX9CU5JYkTAqs1wu1pmKpwxY4APdkRXwAIAAEgAASAABAAP7UPkLj6evsATgAEgAAQAAJAAAgAASAABIAAEAACQAAIQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAKAU/sA+f/bB3ACIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAAAkAACAABIAAEgAAQANTtAzx9JyAm+wC4AhAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAAB8H/7APnz7AM4ARAAAkAACAABIAAEgAAQAAJAAAgAASAABIAABOArEAACQAAIAAEgAASAABAAAkAACAABwP59gPXfP8VFo5X889sHwBWAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACID++wC5iE+vhVgYTdkHwBWAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACIDO+wDbdgISo7mY7APgCkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEwJN2AsZkF8AJgAAQAAJAAAgAASAABIAAEAACQAAIAAEIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAHB+H6D2Oflz7QPgCkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgJ2Aqt/156rfz7ef2wmAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAAB0GkfYBwWU+0uQM4+AK4ABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAB0NJro/v6cAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEACdnPm9f/76u/cEnAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAnY3NYqHqefYBcAUgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAsAuwPM4ARAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIADsANgNcAIgAASAABAAAkAAAvAVCAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAoDOOwExFby+lBMAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAAC4A67fiffdR9g1+d1AiAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQACcMDY7/b66fg9OAN7s3DEOgzAMQFEu6ftfpWOGDgQFO454b65IKn2ZCQsAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABCAABABf2BOw55x1JgACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAARAhUiSff7u/2cCIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAFQIXmECIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAANgX0I8JgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAAWBvQB8mAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIB9AMMp9zQBEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAOwJiLAXwARAAAgAASAABIAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAAWBdFdp9vAiAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQADYGzAv+/kmAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIB9Af32A5gACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAPyLJkwABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAN/7D1X7ArLvYQIgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAAnKj2+/xh97kmAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABMBJYtE1Kft59gPgFYAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAHsB5rmvCYAAEAACQAAIAAEgAASAABAAAkAACAABCAABIAAEgAAQAAJAAAgAASAABIAAEAACQACwLoqdck8TAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAqCT2OTp/ewHwCsAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAD2A+S5O+8aHv3OfgC8AhAAAkAACAABIAAEgAD4tXPvKACEMAAF739ry1QSoihKZkrZX/FItxEAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAFgX8C+6nuS8+PfawIgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAAdNwbEPfdPM+ZAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAD2BLy7H8AEQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAAKD6X3+YXb/6fBMAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPjQA2qrz0gXacJ4AAAAASUVORK5CYII=",
    imageWidth: 200,
    imageHeight: 200,
    imageAlt: "RizzyFuzz Logo",
    background: "#2a2b38",
    color: "#f1f1f1",
    showCloseButton: false,
    showConfirmButton: false,
    html: `
    <div style="text-align: center; font-size: 15px; font-weight: 500; color:#f1f1f1;">
      &copy; ${new Date().getFullYear()}
      <a href="https://rizzy.eu.org" target="_blank" 
         style="color:#ffeba7; text-decoration:none; border:none !important; outline:none !important; box-shadow:none !important;">
         RizzyFuzz
      </a>
      All Rights Reserved
    </div><br>
  `,
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const brandTitle = document.getElementById("brand-title");
  const brandSubtitle = document.getElementById("brand-subtitle");
  const brandUsername = document.getElementById("brand-username");
  const brandFooterTitle = document.getElementById("brand-footer");
  const brandFooterInfo = document.getElementById("footer-info");
  const welcomeDashboard = document.getElementById("welcome-service-name");
  const goodbyeDashboard = document.getElementById("goodbye-service-name");

  if (brandTitle) brandTitle.textContent = CONFIG.brand.title;
  if (brandSubtitle) brandSubtitle.textContent = CONFIG.brand.subtitle;
  if (brandUsername) brandUsername.textContent = CONFIG.brand.username;
  if (brandFooterTitle) brandFooterTitle.textContent = CONFIG.brand.titleY;
  if (welcomeDashboard)
    welcomeDashboard.textContent = `Nikmati Pengalaman Internet Terbaik Bersama ${CONFIG.brand.titleY}.`;
  if (goodbyeDashboard)
    goodbyeDashboard.textContent = `Disconnect Bukan Berarti Berpisah, Sampai Jumpa Lagi Di ${CONFIG.brand.titleY}.`;

  if (brandFooterInfo) {
    const year = new Date().getFullYear();
    brandFooterInfo.innerHTML = `
      ${year} © ${CONFIG.brand.titleY}.<br />
      All Rights Reserved.
    `;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const phoneNumber = CONFIG.phoneNumber;
  const year = new Date().getFullYear();
  const voucherContainer = document.querySelector(".payments");
  if (!voucherContainer) return;

  const getVoucherPreview = (paketNumber) => {
    const voucherData = CONFIG.voucher[paketNumber];
    const price = CONFIG.hargaLogin[paketNumber];

    return `
      <div style="width: 280px; margin: 20px auto; border-radius: 12px; background: #fff; overflow: hidden; border: 1.5px solid #ddd; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: linear-gradient(90deg, #ffffff, #f9f9f9); border-bottom: 1px solid #eee;">
          <span style="font-weight: 800; color: #0077cc; font-size: 16px;">${CONFIG.brand.title}</span>
          <span style="font-weight: 800; color: #0077cc;">${price}</span>
        </div>
        <div style="padding: 15px; font-size: 14px; color: #333;">
          <div style="text-align: center; margin: 15px 0;">
            <div style="display: inline-block; padding: 8px 16px; background: #f0f7ff; border-radius: 8px; border: 2px dashed #0077cc;">
              <span style="font-size: 24px; font-weight: 700; color: #0077cc; letter-spacing: 2px;">XXXX-XXXX</span>
            </div>
          </div>
          <div style="margin-top: 15px; text-align: left; font-size: 13px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span style="color: #666;">Data Limit:</span>
              <span style="font-weight: 600; color: #0077cc;">${voucherData.durasi}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span style="color: #666;">Speed:</span>
              <span style="font-weight: 600; color: #0077cc;">${voucherData.speed}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #666;">Tier:</span>
              <span style="font-weight: 600; color: #0077cc;">${voucherData.role}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // Generate voucher cards
  Object.keys(CONFIG.voucher).forEach((key) => {
    const { durasi, speed, role } = CONFIG.voucher[key];
    const harga = CONFIG.hargaDashboard[key];

    const voucherHTML = `
      <div class="payment">
        <div class="card">
          <span>${durasi}</span>
          <span>${speed}</span>
        </div>
        <div class="payment-details">
          <h3>${role}</h3>
          <div>
            <span>${harga}</span>
            <button class="icon-button large" data-key="${key}">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
                <rect width="256" height="256" fill="none" />
                <polyline
                  points="96 48 176 128 96 208"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;

    voucherContainer.insertAdjacentHTML("beforeend", voucherHTML);
  });

  document.querySelectorAll(".payment .icon-button").forEach((btn, index) => {
    btn.addEventListener("click", async () => {
      let { 1: a, 2: b, 3: c } = CONFIG.textOrder;
      let defaultText = "";
      let paketNumber = index + 1;

      if (index === 0) defaultText = a;
      if (index === 1) defaultText = b;
      if (index === 2) defaultText = c;

      const voucherPreview = getVoucherPreview(paketNumber);

      const { value: text, dismiss } = await Swal.fire({
        title: "Preview Pesanan",
        html: `
          ${voucherPreview}
          <div style="margin-top: 20px;">
            <input type="text" id="orderText" class="swal2-input" value="${defaultText || ""}" placeholder="Masukan text pesanan" style="width: 85%; margin: 0 auto; padding: 10px; font-size: 14px;">
          </div>
        `,
        showCancelButton: true,
        confirmButtonText: "Kirim ke WhatsApp",
        cancelButtonText: "Batal",
        background: "#2a2b38",
        color: "#ffeba7",
        width: "400px",
        preConfirm: () => {
          const value = document.getElementById("orderText").value;
          if (!value) {
            Swal.showValidationMessage("Masukan Text Pesanan");
            return false;
          }
          return value;
        },
      });

      if (dismiss === Swal.DismissReason.cancel) {
        return;
      }

      if (text) {
        const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(text)}`;

        Swal.fire({
          icon: "success",
          title: "Pesanan Siap!",
          html: `<a href="${url}" target="_blank" class="wa-link">Klik Disini Untuk Order Via WhatsApp</a><br>`,
          showConfirmButton: false,
          background: "#2a2b38",
          color: "#ffeba7",
        });
      }
    });
  });
});

const style = document.createElement("style");
style.innerHTML = `
  .wa-link {
    display: inline-block;
    margin-top: 10px;
    font-weight: bold;
    text-decoration: none;
    color: #25D366;
    border: none !important;
    background: none !important;
    box-shadow: none !important;
    padding: 0 !important;
    cursor: pointer;
    transition: color 0.2s;
  }
  .wa-link:hover {
    color: #128C7E;
  }
`;
document.head.appendChild(style);

function showSocialMedia() {
  if (mobileMenu.classList.contains("active")) {
    mobileMenu.classList.remove("active");
    menuToggle.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="none"/><line x1="40" y1="128" x2="216" y2="128" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="40" y1="64" x2="216" y2="64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/><line x1="40" y1="192" x2="216" y2="192" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="16"/></svg>';
  }

  let socialLinks = "";

  // Facebook
  if (CONFIG.social.fb.enabled) {
    socialLinks += `
      <a href="${CONFIG.social.fb.url}" target="_blank" style="display: flex; align-items: center; gap: 10px; padding: 12px 24px; background: #1877f2; color: white; text-decoration: none; border-radius: 8px; width: 250px; justify-content: center; border: none; outline: none; box-shadow: none;">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
          <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z"/>
        </svg>
        <span>Facebook</span>
      </a>
    `;
  }

  // Instagram
  if (CONFIG.social.ig.enabled) {
    socialLinks += `
      <a href="${CONFIG.social.ig.url}" target="_blank" style="display: flex; align-items: center; gap: 10px; padding: 12px 24px; background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); color: white; text-decoration: none; border-radius: 8px; width: 250px; justify-content: center; border: none; outline: none; box-shadow: none;">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
          <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"/>
        </svg>
        <span>Instagram</span>
      </a>
    `;
  }

  // WhatsApp Channel
  if (CONFIG.social.wa.enabled) {
    socialLinks += `
      <a href="${CONFIG.social.wa.url}" target="_blank" style="display: flex; align-items: center; gap: 10px; padding: 12px 24px; background: #25D366; color: white; text-decoration: none; border-radius: 8px; width: 250px; justify-content: center; border: none; outline: none; box-shadow: none;">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
          <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z"/>
        </svg>
        <span>WhatsApp</span>
      </a>
    `;
  }

  // Jika tidak ada social media yang enabled
  if (!socialLinks) {
    socialLinks =
      '<p style="color: #ffeba7;">Belum ada social media yang tersedia</p>';
  }

  Swal.fire({
    title: "Contact Admin",
    html: `
      <div style="text-align: center;">
        <p style="margin-bottom: 20px; color: #ffeba7;">Ikuti update perkembangan wifi voucher kami!</p>
        <div style="display: flex; flex-direction: column; gap: 15px; align-items: center;">
          ${socialLinks}
        </div>
      </div>
    `,
    showConfirmButton: false,
    showCloseButton: false,
    background: "#2a2b38",
    color: "#ffeba7",
    width: "400px",
  });
  return false;
}
