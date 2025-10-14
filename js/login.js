// Default credentials (in production, this should be handled by a backend)
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123",
}

// Check if already logged in
function checkAuth() {
  const isAuthenticated = localStorage.getItem("adminAuthenticated")
  if (isAuthenticated === "true") {
    window.location.href = "../admin/admin.html"
  }
}

// Handle login
function handleLogin(e) {
  e.preventDefault()

  const username = document.getElementById("username").value
  const password = document.getElementById("password").value
  const errorDiv = document.getElementById("loginError")

  // Show loading
  showLoading()

  // Simulate authentication delay
  setTimeout(() => {
    hideLoading()

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      // Set authentication
      localStorage.setItem("adminAuthenticated", "true")

      // Show success toast
      showToast("Login realizado com sucesso!", "success")

      // Redirect to admin panel
      setTimeout(() => {
        window.location.href = "admin.html"
      }, 1000)
    } else {
      // Show error
      errorDiv.textContent = "Usuário ou senha incorretos"
      errorDiv.style.display = "block"

      // Hide error after 3 seconds
      setTimeout(() => {
        errorDiv.style.display = "none"
      }, 3000)
    }
  }, 800)
}

// Show loading overlay
function showLoading() {
  const loadingHTML = `
    <div class="loading-overlay" id="loadingOverlay">
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Verificando credenciais...</p>
      </div>
    </div>
  `
  document.body.insertAdjacentHTML("beforeend", loadingHTML)
}

// Hide loading overlay
function hideLoading() {
  const overlay = document.getElementById("loadingOverlay")
  if (overlay) {
    overlay.remove()
  }
}

// Show toast notification
function showToast(message, type = "success") {
  const toastHTML = `
    <div class="toast toast-${type}" id="toast">
      <div class="toast-icon">
        ${
          type === "success"
            ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>'
            : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
        }
      </div>
      <div class="toast-message">${message}</div>
    </div>
  `
  document.body.insertAdjacentHTML("beforeend", toastHTML)

  const toast = document.getElementById("toast")
  setTimeout(() => toast.classList.add("show"), 100)

  setTimeout(() => {
    toast.classList.remove("show")
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  checkAuth()

  const loginForm = document.getElementById("loginForm")
  loginForm.addEventListener("submit", handleLogin)
})
