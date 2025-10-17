const img = document.querySelector('[data-testid="test-user-avatar"]');
const timeEl = document.querySelector('[data-testid="test-user-time"]');
const fileInput = document.getElementById("avatar-input");

// Avatar Upload

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => (img.src = reader.result);
  reader.readAsDataURL(file);
});

// Fallback if img fails to load
img.onerror = () =>
  (img.src =
    "https://unsplash.com/photos/orange-plastic-blocks-on-white-surface-_t-l5FFH8VA");

// Time to update
const updateTime = () => (timeEl.textContent = Date.now());
updateTime();
setInterval(updateTime, 1000);
