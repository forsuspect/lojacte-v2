// Aguarda o carregamento completo da página
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("promoModal")
  const closeBtn = document.getElementById("closeModal")
  const emailForm = document.getElementById("emailForm")
  const successMessage = document.getElementById("successMessage")

  // Verifica se o modal já foi mostrado nesta sessão
  const modalShown = sessionStorage.getItem("promoModalShown")

  // Mostra o modal após 1.5 segundos se ainda não foi mostrado
  if (!modalShown) {
    setTimeout(() => {
      modal.classList.add("active")
      sessionStorage.setItem("promoModalShown", "true")
    }, 1500)
  }

  // Fecha o modal ao clicar no botão de fechar
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active")
  })

  // Fecha o modal ao clicar fora do conteúdo
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active")
    }
  })

  // Fecha o modal com a tecla ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      modal.classList.remove("active")
    }
  })

  // Processa o envio do formulário
  emailForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const emailInput = document.getElementById("emailInput")
    const email = emailInput.value

    // Aqui você pode adicionar a lógica para enviar o email para seu servidor
    console.log("Email cadastrado:", email)

    // Esconde o formulário e mostra a mensagem de sucesso
    emailForm.style.display = "none"
    successMessage.classList.add("show")

    // Fecha o modal após 2 segundos
    setTimeout(() => {
      modal.classList.remove("active")

      // Reseta o formulário após fechar
      setTimeout(() => {
        emailForm.style.display = "block"
        successMessage.classList.remove("show")
        emailInput.value = ""
      }, 300)
    }, 2000)
  })
})


// Products data
const products = [
  {
    id: 1,
    name: "Kimono Elite Pro",
    category: "Competição",
    description: "Kimono premium para competições, tecido Pearl Weave 450g/m²",
    price: 599.9,
    discount: 15, // 15% de desconto
    image: "../img/black-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
  },
  {
    id: 2,
    name: "Kimono Training",
    category: "Treino",
    description: "Ideal para treinos diários, resistente e confortável",
    price: 399.9,
    image: "../img/blue-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
  },
  {
    id: 3,
    name: "Kimono Master",
    category: "Premium",
    description: "Linha premium com bordados exclusivos e tecido superior",
    price: 799.9,
    discount: 20, // 20% de desconto
    image: "../img/white-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
  },
  {
    id: 4,
    name: "Kimono Starter",
    category: "Iniciante",
    description: "Perfeito para quem está começando no jiu-jitsu",
    price: 299.9,
    discount: 10, // 10% de desconto
    image: "../img/gray-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
  },
  {
    id: 5,
    name: "Kimono Competition",
    category: "Competição",
    description: "Aprovado pelas principais federações, ultra leve",
    price: 699.9,
    image: "../img/navy-blue-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
  },
  {
    id: 6,
    name: "Kimono Kids",
    category: "Infantil",
    description: "Desenvolvido especialmente para crianças",
    price: 249.9,
    discount: 25, // 25% de desconto
    image: "../img/kids-jiu-jitsu-gi-kimono.jpg",
    sizes: ["M0", "M1", "M2", "M3"],
  },
]

// Rash guards data
const rashguards = [
  {
    id: 101,
    name: "Rash Guard Pro Competition",
    category: "Competição",
    description: "Rash guard de alta compressão para competições, secagem rápida",
    price: 189.9,
    discount: 15, // 15% de desconto
    image: "../img/black-compression-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 102,
    name: "Rash Guard Training",
    category: "Treino",
    description: "Ideal para treinos diários, tecido respirável e durável",
    price: 149.9,
    image: "../img/blue-training-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 103,
    name: "Rash Guard Elite",
    category: "Premium",
    description: "Linha premium com proteção UV e tecnologia anti-odor",
    price: 249.9,
    discount: 20, // 20% de desconto
    image: "../img/white-premium-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 104,
    name: "Rash Guard Manga Curta",
    category: "Treino",
    description: "Versão manga curta para maior mobilidade",
    price: 129.9,
    discount: 10, // 10% de desconto
    image: "../img/red-short-sleeve-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 105,
    name: "Rash Guard No-Gi",
    category: "No-Gi",
    description: "Desenvolvido especialmente para treinos de no-gi",
    price: 169.9,
    image: "../img/gray-no-gi-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 106,
    name: "Rash Guard Kids",
    category: "Infantil",
    description: "Rash guard desenvolvido para crianças",
    price: 119.9,
    discount: 30, // 30% de desconto
    image: "../img/colorful-kids-rash-guard-jiu-jitsu.jpg",
    sizes: ["4", "6", "8", "10", "12"],
  },
]

// Cart state
let cart = []

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderProducts()
  renderRashguards()
  setupEventListeners()
  loadCart()
})

function calculateDiscountedPrice(price, discount) {
  if (!discount) return price
  return price - (price * discount) / 100
}

// Render products
function renderProducts() {
  const productsGrid = document.getElementById("productsGrid")

  productsGrid.innerHTML = products
    .map((product) => {
      const finalPrice = calculateDiscountedPrice(product.price, product.discount)
      const hasDiscount = product.discount && product.discount > 0

      return `
        <div class="product-card">
            ${hasDiscount ? `<div class="product-badge">${product.discount}% OFF</div>` : ""}
            <a href="produto.html?id=${product.id}&type=kimono">
              <img src="${product.image}" alt="${product.name}" class="product-image">
            </a>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">
                  <a href="produto.html?id=${product.id}&type=kimono">${product.name}</a>
                </h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price-container">
                        ${
                          hasDiscount
                            ? `
                            <span class="product-price-original">R$ ${product.price.toFixed(2).replace(".", ",")}</span>
                            <span class="product-price">R$ ${finalPrice.toFixed(2).replace(".", ",")}</span>
                        `
                            : `<span class="product-price">R$ ${product.price.toFixed(2).replace(".", ",")}</span>`
                        }
                    </div>
                    <button class="btn btn-primary" onclick="window.location.href='../produtos/produto.html?id=${product.id}&type=kimono'">
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    `
    })
    .join("")
}

// Render rash guards
function renderRashguards() {
  const rashguardsGrid = document.getElementById("rashguardsGrid")

  rashguardsGrid.innerHTML = rashguards
    .map((product) => {
      const finalPrice = calculateDiscountedPrice(product.price, product.discount)
      const hasDiscount = product.discount && product.discount > 0

      return `
        <div class="product-card">
            ${hasDiscount ? `<div class="product-badge">${product.discount}% OFF</div>` : ""}
            <a href="produto.html?id=${product.id}&type=rashguard">
              <img src="${product.image}" alt="${product.name}" class="product-image">
            </a>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">
                  <a href="produto.html?id=${product.id}&type=rashguard">${product.name}</a>
                </h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price-container">
                        ${
                          hasDiscount
                            ? `
                            <span class="product-price-original">R$ ${product.price.toFixed(2).replace(".", ",")}</span>
                            <span class="product-price">R$ ${finalPrice.toFixed(2).replace(".", ",")}</span>
                        `
                            : `<span class="product-price">R$ ${product.price.toFixed(2).replace(".", ",")}</span>`
                        }
                    </div>
                    <button class="btn btn-primary" onclick="window.location.href='../produtos/produto.html?id=${product.id}&type=rashguard'">
                        Comprar
                    </button>
                </div>
            </div>
        </div>
    `
    })
    .join("")
}

// Remove from cart
function removeFromCart(cartId) {
  cart = cart.filter((item) => item.cartId !== cartId)
  updateCart()
  saveCart()
}

// Update cart display
function updateCart() {
  const mobileCartCount = document.getElementById("mobileCartCount")
  const desktopCartCount = document.getElementById("desktopCartCount")
  const cartItems = document.getElementById("cartItems")
  const cartTotal = document.getElementById("cartTotal")

  if (mobileCartCount) {
    mobileCartCount.textContent = cart.length
  }

  if (desktopCartCount) {
    desktopCartCount.textContent = cart.length
  }

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Seu carrinho está vazio</div>'
    cartTotal.textContent = "R$ 0,00"
    return
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-size">Tamanho: ${item.selectedSize}</div>
                ${
                  item.discount
                    ? `
                    <div class="cart-item-discount">${item.discount}% OFF</div>
                    <div class="cart-item-price-original">R$ ${item.price.toFixed(2).replace(".", ",")}</div>
                `
                    : ""
                }
                <div class="cart-item-price">R$ ${item.finalPrice.toFixed(2).replace(".", ",")}</div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.cartId})">Remover</button>
            </div>
        </div>
    `,
    )
    .join("")

  const total = cart.reduce((sum, item) => sum + item.finalPrice, 0)
  cartTotal.textContent = `R$ ${total.toFixed(2).replace(".", ",")}`
}

// Setup event listeners
function setupEventListeners() {
  const mobileCartBtn = document.getElementById("mobileCartBtn")
  const desktopCartBtn = document.getElementById("desktopCartBtn")
  const closeCart = document.getElementById("closeCart")
  const cartModal = document.getElementById("cartModal")
  const checkoutBtn = document.getElementById("checkoutBtn")
  const menuToggle = document.querySelector(".menu-toggle")
  const nav = document.querySelector(".nav")



  if (mobileCartBtn) {
    mobileCartBtn.addEventListener("click", () => {
      cartModal.classList.add("active")
      nav.classList.remove("active")
      menuToggle.classList.remove("active")
    })
  }

  if (desktopCartBtn) {
    desktopCartBtn.addEventListener("click", () => {
      cartModal.classList.add("active")
    })
  }

  closeCart.addEventListener("click", () => {
    cartModal.classList.remove("active")
  })

  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove("active")
    }
  })

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Seu carrinho está vazio!", "error")
      return
    }

    const total = cart.reduce((sum, item) => sum + item.finalPrice, 0)

    // Mostrar loading
    showLoading()

    // Simular processamento do pedido
    setTimeout(() => {
      hideLoading()

      saveOrder(cart, total)

      // Fechar modal do carrinho
      cartModal.classList.remove("active")

      // Limpar carrinho
      cart = []
      updateCart()
      saveCart()

      // Mostrar confirmação
      showToast(`Pedido realizado com sucesso! Total: R$ ${total.toFixed(2).replace(".", ",")}`, "success")
    }, 1500)
  })

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    })
  })

  // Gesto de toques para mobile - tocar 5 vezes no logo em 2 segundos
  let tapCount = 0
  let tapTimer = null

  const logo = document.querySelector(".logo")
  if (logo) {
    logo.addEventListener("click", () => {
      tapCount++

      // Se é o primeiro toque, inicia o timer
      if (tapCount === 1) {
        tapTimer = setTimeout(() => {
          tapCount = 0
        }, 2000) // Reset após 2 segundos
      }

      // Se chegou a 5 toques, redireciona para o login
      if (tapCount === 5) {
        clearTimeout(tapTimer)
        tapCount = 0

        // Feedback visual
        logo.style.transform = "scale(1.1)"
        setTimeout(() => {
          logo.style.transform = "scale(1)"
          showAdminLoading()
        }, 200)
      }
    })
  }
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart))
}

// Load cart from localStorage
function loadCart() {
  const savedCart = localStorage.getItem("cart")
  if (savedCart) {
    cart = JSON.parse(savedCart)
    updateCart()
  }
}

function showLoading() {
  const loadingHTML = `
    <div class="loading-overlay" id="loadingOverlay">
      <div class="loading-spinner"></div>
      <p class="loading-text">Processando pedido...</p>
    </div>
  `
  document.body.insertAdjacentHTML("beforeend", loadingHTML)
}

function hideLoading() {
  const loadingOverlay = document.getElementById("loadingOverlay")
  if (loadingOverlay) {
    loadingOverlay.remove()
  }
}

function showToast(message, type = "success") {
  const toastHTML = `
    <div class="toast toast-${type}" id="toast">
      <div class="toast-icon">
        ${
          type === "success"
            ? `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        `
            : `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        `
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

// Save order to localStorage
function saveOrder(items, total) {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]")

  const order = {
    id: Date.now(),
    timestamp: Date.now(),
    items: items.map((item) => ({ ...item })),
    total: total,
    status: "pending",
  }

  orders.push(order)
  localStorage.setItem("orders", JSON.stringify(orders))
}

// Console log for debugging
console.log("[ ? ] - Loja de kimonos carregada com sucesso!")

// Atalho de teclado para desktop (Ctrl+Shift+A)
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === "A") {
    showAdminLoading()
  }
})

function showAdminLoading() {
  const loadingHTML = `
    <div class="loading-overlay active" id="adminLoadingOverlay">
      <div class="admin-loading-content">
        <div class="loading-spinner"></div>
        <p class="loading-text">Acessando painel administrativo...</p>
      </div>
    </div>
  `
  document.body.insertAdjacentHTML("beforeend", loadingHTML)

  // Redirecionar após 1.5 segundos
  setTimeout(() => {
    window.location.href = "../admin/login.html"
  }, 1500)
}


let tapCount = 0
let tapTimeout

document.addEventListener("touchstart", () => {
  tapCount++
  clearTimeout(tapTimeout)

  if (tapCount === 3) {
    showAdminLoading()
    tapCount = 0
  }

  tapTimeout = setTimeout(() => {
    tapCount = 0
  }, 500) // 500ms entre toques
})

function showAdminLoading() {
  const loadingHTML = `
    <div class="loading-overlay active" id="adminLoadingOverlay">
      <div class="admin-loading-content">
        <div class="loading-spinner"></div>
        <p class="loading-text">Acessando painel administrativo...</p>
      </div>
    </div>
  `
  document.body.insertAdjacentHTML("beforeend", loadingHTML)

  setTimeout(() => {
    window.location.href = "../admin/login.html"
  }, 1500)
}