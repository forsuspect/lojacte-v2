// Sistema de Autenticação usando localStorage e sessionStorage

// Função para obter todos os usuários
function getUsers() {
  const users = localStorage.getItem("users")
  return users ? JSON.parse(users) : []
}

// Função para salvar usuários
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users))
}

// Função para obter usuário logado
function getCurrentUser() {
  const sessionUser = sessionStorage.getItem("currentUser")
  if (sessionUser) return JSON.parse(sessionUser)

  const localUser = localStorage.getItem("currentUser")
  return localUser ? JSON.parse(localUser) : null
}

// Função para salvar usuário logado
function setCurrentUser(user) {
  localStorage.setItem("currentUser", JSON.stringify(user))
  sessionStorage.setItem("currentUser", JSON.stringify(user))
}

// Função para fazer logout
function logout() {
  localStorage.removeItem("currentUser")
  sessionStorage.removeItem("currentUser")
  window.location.href = "index.html"
}

// Função para cadastrar usuário
function signup(name, email, password) {
  const users = getUsers()

  // Verificar se email já existe
  const existingUser = users.find((u) => u.email === email)
  if (existingUser) {
    return { success: false, message: "Este email já está cadastrado." }
  }

  // Criar novo usuário
  const newUser = {
    id: Date.now(),
    name,
    email,
    password, // Em produção, use hash de senha!
    isAdmin: false, // Usuários normais não são admin por padrão
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  saveUsers(users)

  return { success: true, message: "Conta criada com sucesso!" }
}

// Função para fazer login
function login(email, password) {
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)

  if (user) {
    // Não salvar senha no currentUser
    const { password, ...userWithoutPassword } = user
    setCurrentUser(userWithoutPassword)
    return { success: true, user: userWithoutPassword }
  }

  return { success: false, message: "Email ou senha incorretos." }
}

// Função para fazer login específico para admin
function adminLogin(email, password) {
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)

  if (user) {
    if (!user.isAdmin) {
      return { success: false, message: "Acesso negado. Apenas administradores podem acessar." }
    }

    const { password, ...userWithoutPassword } = user
    setCurrentUser(userWithoutPassword)
    return { success: true, user: userWithoutPassword }
  }

  return { success: false, message: "Email ou senha incorretos." }
}

// Função para verificar se usuário é admin
function isAdmin(user) {
  return user && user.isAdmin === true
}

// Função para inicializar admin padrão
function initializeDefaultAdmin() {
  const users = getUsers()
  const adminExists = users.some((u) => u.email === "admin@cte.com")

  if (!adminExists) {
    const defaultAdmin = {
      id: Date.now(),
      name: "Administrador",
      email: "admin@cte.com",
      password: "admin123",
      isAdmin: true,
      createdAt: new Date().toISOString(),
    }
    users.push(defaultAdmin)
    saveUsers(users)
  }
}

// Atualizar UI com informações do usuário
function updateAuthUI() {
  const currentUser = getCurrentUser()
  const userGreeting = document.getElementById("userGreeting")
  const loginLink = document.getElementById("loginLink")
  const signupLink = document.getElementById("signupLink")
  const logoutBtn = document.getElementById("logoutBtn")

  if (currentUser && userGreeting && loginLink && signupLink && logoutBtn) {
    userGreeting.textContent = `Olá, ${currentUser.name}!`
    userGreeting.style.display = "inline"
    loginLink.style.display = "none"
    signupLink.style.display = "none"
    logoutBtn.style.display = "inline-block"
  }
}

function checkAlreadyLoggedIn() {
  const currentUser = getCurrentUser()
  const alreadyLoggedInSection = document.getElementById("alreadyLoggedIn")
  const loginFormCard = document.getElementById("loginFormCard")
  const loggedInUserName = document.getElementById("loggedInUserName")

  if (currentUser && alreadyLoggedInSection && loginFormCard) {
    // User is already logged in, show the logged in message
    alreadyLoggedInSection.style.display = "block"
    loginFormCard.style.display = "none"

    if (loggedInUserName) {
      loggedInUserName.textContent = `Olá, ${currentUser.name}!`
    }
  }
}

// Event Listeners para página de cadastro
if (document.getElementById("signupForm")) {
  document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("signupName").value.trim()
    const email = document.getElementById("signupEmail").value.trim()
    const password = document.getElementById("signupPassword").value
    const passwordConfirm = document.getElementById("signupPasswordConfirm").value
    const errorDiv = document.getElementById("signupError")
    const successDiv = document.getElementById("signupSuccess")

    // Limpar mensagens
    errorDiv.textContent = ""
    errorDiv.style.display = "none"
    successDiv.textContent = ""
    successDiv.style.display = "none"

    // Validar senhas
    if (password !== passwordConfirm) {
      errorDiv.textContent = "As senhas não coincidem."
      errorDiv.style.display = "block"
      return
    }

    // Tentar cadastrar
    const result = signup(name, email, password)

    if (result.success) {
      successDiv.textContent = result.message
      successDiv.style.display = "block"

      // Redirecionar para login após 2 segundos
      setTimeout(() => {
        window.location.href = "login.html"
      }, 2000)
    } else {
      errorDiv.textContent = result.message
      errorDiv.style.display = "block"
    }
  })
}

// Event Listeners para página de login
if (document.getElementById("loginForm")) {
  checkAlreadyLoggedIn()

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault()

    const email = document.getElementById("loginEmail").value.trim()
    const password = document.getElementById("loginPassword").value
    const errorDiv = document.getElementById("loginError")

    const loadingModal = document.getElementById("authLoadingModal")
    const loadingCard = document.querySelector(".auth-loading-card")
    const loadingText = document.getElementById("authLoadingText")
    const loadingSubtext = document.getElementById("authLoadingSubtext")

    // Limpar mensagens
    errorDiv.textContent = ""
    errorDiv.style.display = "none"

    // Show loading modal
    if (loadingModal) {
      loadingModal.classList.add("active")
      loadingCard.classList.remove("success", "error")
      loadingText.textContent = "Autenticando..."
      loadingSubtext.textContent = "Por favor, aguarde"
    }

    // Simulate authentication delay
    setTimeout(() => {
      // Tentar fazer login
      const result = login(email, password)

      if (result.success) {
        // Show success state
        loadingCard.classList.add("success")
        loadingText.textContent = "Login realizado!"
        loadingSubtext.textContent = "Redirecionando..."

        // Redirecionar para página inicial após 1.5 segundos
        setTimeout(() => {
          window.location.href = "index.html"
        }, 1500)
      } else {
        // Show error state
        loadingCard.classList.add("error")
        loadingText.textContent = "Erro ao autenticar"
        loadingSubtext.textContent = result.message

        // Hide modal after 2 seconds and show error message
        setTimeout(() => {
          loadingModal.classList.remove("active")
          errorDiv.textContent = result.message
          errorDiv.style.display = "block"
        }, 2000)
      }
    }, 1000) // 1 second delay to simulate authentication
  })
}

if (document.getElementById("goToHomeBtn")) {
  document.getElementById("goToHomeBtn").addEventListener("click", () => {
    window.location.href = "../admin/admin.html"
  })
}

if (document.getElementById("logoutFromLoginBtn")) {
  document.getElementById("logoutFromLoginBtn").addEventListener("click", () => {
    logout()
  })
}

// Event Listener para botão de logout
if (document.getElementById("logoutBtn")) {
  document.getElementById("logoutBtn").addEventListener("click", logout)
}

// Atualizar UI quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
  initializeDefaultAdmin()
  updateAuthUI()
})
