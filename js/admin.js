// Admin Panel JavaScript

function initTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn")
  const tabContents = document.querySelectorAll(".tab-content")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tabName = button.dataset.tab

      // Remove active class from all buttons and contents
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabContents.forEach((content) => content.classList.remove("active"))

      // Add active class to clicked button and corresponding content
      button.classList.add("active")
      document.getElementById(`${tabName}Tab`).classList.add("active")

      // Load data based on tab
      if (tabName === "users") {
        loadUsers()
      } else if (tabName === "orders") {
        loadOrders()
      }
    })
  })
}

function loadUsers() {
  const users = JSON.parse(localStorage.getItem("users")) || []
  const usersTableBody = document.getElementById("usersTableBody")
  const emptyState = document.getElementById("emptyUsersState")
  const totalUsersEl = document.getElementById("totalUsers")
  const newUsersTodayEl = document.getElementById("newUsersToday")
  const activeUsersEl = document.getElementById("activeUsers")

  // Update stats
  totalUsersEl.textContent = users.length

  // Calculate new users today
  const today = new Date().toDateString()
  const newToday = users.filter((user) => {
    const userDate = new Date(user.createdAt || Date.now()).toDateString()
    return userDate === today
  }).length
  newUsersTodayEl.textContent = newToday

  // All users are considered active for now
  activeUsersEl.textContent = users.length

  if (users.length === 0) {
    usersTableBody.innerHTML = ""
    emptyState.style.display = "block"
    document.querySelector(".users-table-container").style.display = "none"
    return
  }

  emptyState.style.display = "none"
  document.querySelector(".users-table-container").style.display = "block"

  // Render users table
  usersTableBody.innerHTML = users
    .map((user, index) => {
      const createdDate = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
        : "Data não disponível"

      return `
      <tr>
        <td>
          <div class="user-name">${user.name || "Nome não disponível"}</div>
        </td>
        <td>
          <div class="user-email">${user.email}</div>
        </td>
        <td>${createdDate}</td>
        <td>
          <span class="user-status active">Ativo</span>
        </td>
        <td>
          <div class="user-actions">
            <button class="action-btn" onclick="viewUser(${index})" title="Ver detalhes">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
            <button class="action-btn delete" onclick="deleteUser(${index})" title="Excluir usuário">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        </td>
      </tr>
    `
    })
    .join("")
}

function initUserSearch() {
  const searchInput = document.getElementById("userSearch")
  if (!searchInput) return

  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase()
    const rows = document.querySelectorAll("#usersTableBody tr")

    rows.forEach((row) => {
      const name = row.querySelector(".user-name")?.textContent.toLowerCase() || ""
      const email = row.querySelector(".user-email")?.textContent.toLowerCase() || ""

      if (name.includes(searchTerm) || email.includes(searchTerm)) {
        row.style.display = ""
      } else {
        row.style.display = "none"
      }
    })
  })
}

function viewUser(index) {
  const users = JSON.parse(localStorage.getItem("users")) || []
  const user = users[index]

  if (user) {
    // Preencher dados no modal
    document.getElementById("modalUserName").textContent = user.name || "Nome não disponível"
    document.getElementById("modalUserEmail").textContent = user.email
    document.getElementById("modalUserPassword").textContent = user.password || "••••••••"
    document.getElementById("modalUserPassword").dataset.password = user.password || ""
    document.getElementById("modalUserDate").textContent = new Date(user.createdAt || Date.now()).toLocaleString(
      "pt-BR",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      },
    )
    document.getElementById("modalUserType").textContent = user.isAdmin ? "Administrador" : "Usuário"

    // Resetar visualização da senha
    const passwordSpan = document.getElementById("modalUserPassword")
    passwordSpan.textContent = "••••••••"
    document.querySelector(".eye-icon").style.display = "block"
    document.querySelector(".eye-off-icon").style.display = "none"

    // Mostrar modal
    document.getElementById("userModal").classList.add("active")
  }
}

function closeUserModal() {
  document.getElementById("userModal").classList.remove("active")
}

function togglePasswordVisibility() {
  const passwordSpan = document.getElementById("modalUserPassword")
  const eyeIcon = document.querySelector(".eye-icon")
  const eyeOffIcon = document.querySelector(".eye-off-icon")
  const actualPassword = passwordSpan.dataset.password

  if (passwordSpan.textContent === "••••••••") {
    passwordSpan.textContent = actualPassword
    eyeIcon.style.display = "none"
    eyeOffIcon.style.display = "block"
  } else {
    passwordSpan.textContent = "••••••••"
    eyeIcon.style.display = "block"
    eyeOffIcon.style.display = "none"
  }
}

// Load orders (placeholder function)
function loadOrders() {
  // Placeholder for orders functionality
  document.getElementById("totalOrders").textContent = "0"
  document.getElementById("pendingOrders").textContent = "0"
  document.getElementById("totalRevenue").textContent = "R$ 0,00"
  document.getElementById("ordersList").innerHTML = '<div class="empty-state"><p>Nenhum pedido encontrado.</p></div>'
}

// Logout functionality
function initLogout() {
  const logoutBtn = document.getElementById("logoutBtn")
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      if (confirm("Deseja realmente sair?")) {
        sessionStorage.removeItem("currentUser")
        window.location.href = "../index.html"
      }
    })
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  // Check if user is logged in and is admin
  const currentUser = JSON.parse(sessionStorage.getItem("currentUser") || localStorage.getItem("currentUser") || "null")

  if (!currentUser) {
    alert("Você precisa estar logado para acessar esta página.")
    window.location.href = "login.html"
    return
  }

  if (!currentUser.isAdmin) {
    alert("Acesso negado. Apenas administradores podem acessar esta página.")
    window.location.href = "../index.html"
    return
  }

  initTabs()
  initUserSearch()
  initLogout()
  loadOrders() // Load orders by default

  // Adicionar evento para fechar o modal
  document.getElementById("closeModalBtn").addEventListener("click", closeUserModal)

  // Adicionar evento para alternar visibilidade da senha
  document.querySelector(".eye-icon").addEventListener("click", togglePasswordVisibility)
  document.querySelector(".eye-off-icon").addEventListener("click", togglePasswordVisibility)
})
