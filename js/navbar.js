// Gerenciamento da Navbar e Autenticação

document.addEventListener("DOMContentLoaded", () => {
  // Elementos
  const desktopLoginBtn = document.getElementById("desktopLoginBtn")
  const mobileLoginBtn = document.getElementById("mobileLoginBtn")
  const menuToggle = document.querySelector(".menu-toggle")
  const nav = document.querySelector(".nav")

  // Verificar se usuário está logado
  checkUserLogin()

  // Toggle do menu mobile
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("active")
      menuToggle.classList.toggle("active")
    })
  }

  // Fechar menu ao clicar em um link
  const navLinks = document.querySelectorAll(".nav-list a")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active")
      if (menuToggle) {
        menuToggle.classList.remove("active")
      }
    })
  })

  // Função para verificar login do usuário
  function checkUserLogin() {
    const currentUser = sessionStorage.getItem("currentUser")

    if (currentUser) {
      const user = JSON.parse(currentUser)
      updateLoginButton(user, desktopLoginBtn)
      updateLoginButton(user, mobileLoginBtn)
    }
  }

  // Atualizar botão de login para mostrar usuário logado
  function updateLoginButton(user, button) {
    if (!button) return

    button.classList.add("logged-in")
    button.removeAttribute("href")

    button.setAttribute("title", `Logado como ${user.name}`)

    // Criar dropdown
    const dropdown = createUserDropdown(user)
    button.parentElement.style.position = "relative"
    button.parentElement.appendChild(dropdown)

    // Toggle dropdown ao clicar
    button.addEventListener("click", (e) => {
      e.preventDefault()
      dropdown.classList.toggle("active")
    })

    // Fechar dropdown ao clicar fora
    document.addEventListener("click", (e) => {
      if (!button.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove("active")
      }
    })
  }

  // Criar dropdown do usuário
  function createUserDropdown(user) {
    const dropdown = document.createElement("div")
    dropdown.className = "user-dropdown"

    dropdown.innerHTML = `
            <div class="user-dropdown-header">
                <div class="user-dropdown-name">${user.name}</div>
                <div class="user-dropdown-email">${user.email}</div>
            </div>
            <a href="#minha-conta" class="user-dropdown-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
                Minha Conta
            </a>
            <a href="#pedidos" class="user-dropdown-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                </svg>
                Meus Pedidos
            </a>
            <button class="user-dropdown-item logout" id="logoutBtn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                Sair
            </button>
        `

    // Adicionar evento de logout
    const logoutBtn = dropdown.querySelector("#logoutBtn")
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("currentUser")
      window.location.reload()
    })

    return dropdown
  }
})
