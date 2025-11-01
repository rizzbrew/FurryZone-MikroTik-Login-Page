document.addEventListener("DOMContentLoaded", () => {
  const loaderWrapper = document.getElementById("loader-wrapper");
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    loaderWrapper.classList.add("hidden");
    document.body.style.overflow = "auto";
  }, 800);
});
