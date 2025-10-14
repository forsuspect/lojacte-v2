// Products data (same as main.js)
const products = [
  {
    id: 1,
    name: "Kimono Elite Pro",
    category: "Competição",
    description: "Kimono premium para competições, tecido Pearl Weave 450g/m²",
    fullDescription:
      "O Kimono Elite Pro é desenvolvido especialmente para competidores que buscam o máximo de performance. Fabricado com tecido Pearl Weave de 450g/m², oferece a combinação perfeita entre leveza e resistência. Aprovado pelas principais federações de Jiu-Jitsu, este kimono garante durabilidade excepcional mesmo nos treinos mais intensos. Suas costuras reforçadas e acabamento premium proporcionam conforto e segurança durante as competições.",
    price: 599.9,
    discount: 15,
    image: "../img/black-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
    features: [
      "Tecido Pearl Weave 450g/m²",
      "Aprovado para competições",
      "Costuras reforçadas",
      "Secagem rápida",
      "Encolhimento mínimo",
    ],
  },
  {
    id: 2,
    name: "Kimono Training",
    category: "Treino",
    description: "Ideal para treinos diários, resistente e confortável",
    fullDescription:
      "O Kimono Training foi desenvolvido pensando no praticante que treina regularmente. Com tecido resistente e confortável, suporta a rotina intensa de treinos sem perder qualidade. Seu design ergonômico permite total liberdade de movimento, enquanto o tecido respirável mantém o conforto durante toda a sessão de treino.",
    price: 399.9,
    image: "../img/blue-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
    features: [
      "Tecido resistente e durável",
      "Confortável para uso diário",
      "Ótimo custo-benefício",
      "Respirável",
      "Fácil manutenção",
    ],
  },
  {
    id: 3,
    name: "Kimono Master",
    category: "Premium",
    description: "Linha premium com bordados exclusivos e tecido superior",
    fullDescription:
      "O Kimono Master representa o topo da linha CTE. Com bordados exclusivos feitos à mão e tecido de qualidade superior, este kimono é perfeito para quem busca diferenciação e máxima qualidade. Cada detalhe foi cuidadosamente pensado para proporcionar uma experiência única no tatame.",
    price: 799.9,
    discount: 20,
    image: "../img/white-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
    features: [
      "Bordados exclusivos",
      "Tecido premium superior",
      "Design diferenciado",
      "Acabamento de luxo",
      "Edição limitada",
    ],
  },
  {
    id: 4,
    name: "Kimono Starter",
    category: "Iniciante",
    description: "Perfeito para quem está começando no jiu-jitsu",
    fullDescription:
      "O Kimono Starter é ideal para quem está dando os primeiros passos no Jiu-Jitsu. Com excelente custo-benefício, oferece qualidade e durabilidade para acompanhar sua evolução na arte suave. Confortável e resistente, é perfeito para os primeiros treinos e competições.",
    price: 299.9,
    discount: 10,
    image: "../img/gray-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
    features: ["Ótimo para iniciantes", "Preço acessível", "Qualidade garantida", "Confortável", "Durável"],
  },
  {
    id: 5,
    name: "Kimono Competition",
    category: "Competição",
    description: "Aprovado pelas principais federações, ultra leve",
    fullDescription:
      "O Kimono Competition é ultra leve e aprovado pelas principais federações de Jiu-Jitsu. Desenvolvido para competidores que buscam vantagem competitiva através do peso, sem comprometer a resistência e durabilidade. Perfeito para quem compete regularmente.",
    price: 699.9,
    image: "../img/navy-blue-jiu-jitsu-gi-kimono.jpg",
    sizes: ["A1", "A2", "A3", "A4"],
    features: ["Ultra leve", "Aprovado IBJJF", "Máxima mobilidade", "Resistente", "Secagem ultra rápida"],
  },
  {
    id: 6,
    name: "Kimono Kids",
    category: "Infantil",
    description: "Desenvolvido especialmente para crianças",
    fullDescription:
      "O Kimono Kids foi desenvolvido especialmente para os pequenos guerreiros. Com modelagem adaptada ao corpo infantil e tecido confortável, permite que as crianças se movimentem livremente durante os treinos. Resistente para aguentar a energia dos pequenos atletas.",
    price: 249.9,
    discount: 25,
    image: "../img/kids-jiu-jitsu-gi-kimono.jpg",
    sizes: ["M0", "M1", "M2", "M3"],
    features: ["Modelagem infantil", "Tecido confortável", "Cores vibrantes", "Resistente", "Fácil de vestir"],
  },
]

// Rash guards data
const rashguards = [
  {
    id: 101,
    name: "Rash Guard Pro Competition",
    category: "Competição",
    description: "Rash guard de alta compressão para competições, secagem rápida",
    fullDescription:
      "O Rash Guard Pro Competition oferece alta compressão e suporte muscular durante competições intensas. Fabricado com tecido de secagem rápida e tecnologia anti-microbiana, mantém você confortável e protegido durante toda a luta. Suas costuras flatlock evitam irritações na pele.",
    price: 189.9,
    discount: 15,
    image: "../img/black-compression-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
    features: ["Alta compressão", "Secagem rápida", "Costuras flatlock", "Anti-microbiano", "Proteção UV 50+"],
  },
  {
    id: 102,
    name: "Rash Guard Training",
    category: "Treino",
    description: "Ideal para treinos diários, tecido respirável e durável",
    fullDescription:
      "O Rash Guard Training é perfeito para o dia a dia no tatame. Com tecido respirável e durável, oferece conforto durante treinos prolongados. Sua compressão moderada proporciona suporte sem restringir movimentos, ideal para treinos de gi e no-gi.",
    price: 149.9,
    image: "../img/blue-training-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
    features: ["Tecido respirável", "Compressão moderada", "Durável", "Confortável", "Versátil"],
  },
  {
    id: 103,
    name: "Rash Guard Elite",
    category: "Premium",
    description: "Linha premium com proteção UV e tecnologia anti-odor",
    fullDescription:
      "O Rash Guard Elite representa o máximo em tecnologia e conforto. Com proteção UV 50+, tecnologia anti-odor e tecido premium de alta performance, é ideal para atletas exigentes. Seu design exclusivo e acabamento impecável fazem dele uma peça diferenciada.",
    price: 249.9,
    discount: 20,
    image: "../img/white-premium-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
    features: ["Proteção UV 50+", "Tecnologia anti-odor", "Tecido premium", "Design exclusivo", "Máxima durabilidade"],
  },
  {
    id: 104,
    name: "Rash Guard Manga Curta",
    category: "Treino",
    description: "Versão manga curta para maior mobilidade",
    fullDescription:
      "O Rash Guard Manga Curta oferece máxima mobilidade nos braços, ideal para treinos intensos e dias mais quentes. Mantém todas as características de proteção e conforto, com a vantagem da maior liberdade de movimento nos membros superiores.",
    price: 129.9,
    discount: 10,
    image: "../img/red-short-sleeve-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
    features: ["Manga curta", "Máxima mobilidade", "Respirável", "Secagem rápida", "Confortável"],
  },
  {
    id: 105,
    name: "Rash Guard No-Gi",
    category: "No-Gi",
    description: "Desenvolvido especialmente para treinos de no-gi",
    fullDescription:
      "O Rash Guard No-Gi foi desenvolvido especificamente para praticantes de no-gi. Com tecido extra resistente a agarramentos e compressão otimizada, oferece a proteção necessária sem facilitar pegadas do adversário. Perfeito para treinos e competições de no-gi.",
    price: 169.9,
    image: "../img/gray-no-gi-rash-guard-jiu-jitsu.jpg",
    sizes: ["P", "M", "G", "GG"],
    features: [
      "Específico para no-gi",
      "Resistente a agarramentos",
      "Compressão otimizada",
      "Durável",
      "Alta performance",
    ],
  },
  {
    id: 106,
    name: "Rash Guard Kids",
    category: "Infantil",
    description: "Rash guard desenvolvido para crianças",
    fullDescription:
      "O Rash Guard Kids foi criado pensando no conforto e segurança dos pequenos atletas. Com tecido macio e proteção UV, mantém as crianças protegidas durante os treinos. Suas cores vibrantes e design divertido tornam o treino ainda mais especial.",
    price: 119.9,
    discount: 30,
    image: "../img/colorful-kids-rash-guard-jiu-jitsu.jpg",
    sizes: ["4", "6", "8", "10", "12"],
    features: ["Modelagem infantil", "Tecido macio", "Proteção UV", "Cores vibrantes", "Confortável"],
  },
]

// Cart state
let cart = []

// Get product ID from URL
function getProductIdFromURL() {
  const urlParams = new URLSearchParams(window.location.search)
  return Number.parseInt(urlParams.get("id"))
}

// Get product type from URL
function getProductTypeFromURL() {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get("type") || "kimono"
}

// Calculate discounted price
function calculateDiscountedPrice(price, discount) {
  if (!discount) return price
  return price - (price * discount) / 100
}

// Render product detail
function renderProductDetail() {
  const productId = getProductIdFromURL()
  const productType = getProductTypeFromURL()
  const allProducts = productType === "rashguard" ? rashguards : products
  const product = allProducts.find((p) => p.id === productId)

  if (!product) {
    document.getElementById("productDetailContent").innerHTML = "<p>Produto não encontrado.</p>"
    return
  }

  const finalPrice = calculateDiscountedPrice(product.price, product.discount)
  const hasDiscount = product.discount && product.discount > 0

  const detailHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-image">
        ${hasDiscount ? `<div class="product-badge">${product.discount}% OFF</div>` : ""}
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-detail-info">
        <div class="product-category">${product.category}</div>
        <h1 class="product-detail-title">${product.name}</h1>
        <p class="product-detail-description">${product.fullDescription}</p>
        
        <div class="product-detail-features">
          <h3>Características:</h3>
          <ul>
            ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
          </ul>
        </div>

        <div class="product-detail-price">
          ${
            hasDiscount
              ? `
            <span class="product-price-original">R$ ${product.price.toFixed(2).replace(".", ",")}</span>
            <span class="product-price">R$ ${finalPrice.toFixed(2).replace(".", ",")}</span>
          `
              : `
            <span class="product-price">R$ ${product.price.toFixed(2).replace(".", ",")}</span>
          `
          }
        </div>

        <div class="product-detail-sizes">
          <label for="size-select">Selecione o tamanho:</label>
          <select class="size-select" id="size-select">
            ${product.sizes.map((size) => `<option value="${size}">${size}</option>`).join("")}
          </select>
        </div>

        <button class="btn btn-primary btn-large" onclick="addToCartFromDetail()">
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  `

  document.getElementById("productDetailContent").innerHTML = detailHTML
}

// Render related products
function renderRelatedProducts() {
  const productId = getProductIdFromURL()
  const productType = getProductTypeFromURL()
  const allProducts = productType === "rashguard" ? rashguards : products
  const currentProduct = allProducts.find((p) => p.id === productId)

  if (!currentProduct) return

  const relatedProducts = allProducts
    .filter((p) => p.id !== productId && p.category === currentProduct.category)
    .slice(0, 3)

  const relatedGrid = document.getElementById("relatedProductsGrid")

  if (relatedProducts.length === 0) {
    relatedGrid.innerHTML = "<p>Nenhum produto relacionado encontrado.</p>"
    return
  }

  relatedGrid.innerHTML = relatedProducts
    .map((product) => {
      const finalPrice = calculateDiscountedPrice(product.price, product.discount)
      const hasDiscount = product.discount && product.discount > 0

      return `
      <div class="product-card">
        ${hasDiscount ? `<div class="product-badge">${product.discount}% OFF</div>` : ""}
        <a href="produto.html?id=${product.id}&type=${productType}">
          <img src="${product.image}" alt="${product.name}" class="product-image">
        </a>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">
            <a href="produto.html?id=${product.id}&type=${productType}">${product.name}</a>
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
                  : `
                <span class="product-price">R$ ${product.price.toFixed(2).replace(".", ",")}</span>
              `
              }
            </div>
            <a href="produto.html?id=${product.id}&type=${productType}" class="btn btn-secondary">Ver Detalhes</a>
          </div>
        </div>
      </div>
    `
    })
    .join("")
}

// Add to cart from detail page
function addToCartFromDetail() {
  const productId = getProductIdFromURL()
  const productType = getProductTypeFromURL()
  const allProducts = productType === "rashguard" ? rashguards : products
  const product = allProducts.find((p) => p.id === productId)
  const sizeSelect = document.getElementById("size-select")
  const selectedSize = sizeSelect.value

  const finalPrice = calculateDiscountedPrice(product.price, product.discount)

  const cartItem = {
    ...product,
    selectedSize,
    finalPrice,
    cartId: Date.now(),
  }

  // Mostrar loading
  showLoading()

  // Simular processamento (remover setTimeout em produção se não houver processamento real)
  setTimeout(() => {
    cart.push(cartItem)
    updateCart()
    saveCart()

    // Esconder loading
    hideLoading()

    // Mostrar toast de confirmação
    showToast("Produto adicionado!", `${product.name} (${selectedSize}) foi adicionado ao carrinho`)
  }, 800)
}

function showLoading() {
  let loadingOverlay = document.getElementById("loadingOverlay")

  if (!loadingOverlay) {
    loadingOverlay = document.createElement("div")
    loadingOverlay.id = "loadingOverlay"
    loadingOverlay.className = "loading-overlay"
    loadingOverlay.innerHTML = '<div class="loading-spinner"></div>'
    document.body.appendChild(loadingOverlay)
  }

  setTimeout(() => {
    loadingOverlay.classList.add("active")
  }, 10)
}

function hideLoading() {
  const loadingOverlay = document.getElementById("loadingOverlay")
  if (loadingOverlay) {
    loadingOverlay.classList.remove("active")
  }
}

function showToast(title, message, type = "success") {
  let toast = document.getElementById("toast")

  if (!toast) {
    toast = document.createElement("div")
    toast.id = "toast"
    toast.className = "toast"
    toast.innerHTML = `
      <div class="toast-icon"></div>
      <div class="toast-content">
        <div class="toast-title"></div>
        <div class="toast-message"></div>
      </div>
    `
    document.body.appendChild(toast)
  }

  const toastIcon = toast.querySelector(".toast-icon")
  const toastTitle = toast.querySelector(".toast-title")
  const toastMessage = toast.querySelector(".toast-message")

  if (type === "error") {
    toastIcon.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    `
    toast.classList.add("toast-error")
  } else {
    toastIcon.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
    `
    toast.classList.remove("toast-error")
  }

  toastTitle.textContent = title
  toastMessage.textContent = message

  setTimeout(() => {
    toast.classList.add("active")
  }, 10)

  setTimeout(() => {
    toast.classList.remove("active")
  }, 3000)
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

// Remove from cart
function removeFromCart(cartId) {
  cart = cart.filter((item) => item.cartId !== cartId)
  updateCart()
  saveCart()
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

// Setup event listeners
function setupEventListeners() {
  const mobileCartBtn = document.getElementById("mobileCartBtn")
  const desktopCartBtn = document.getElementById("desktopCartBtn")
  const closeCart = document.getElementById("closeCart")
  const cartModal = document.getElementById("cartModal")
  const checkoutBtn = document.getElementById("checkoutBtn")
  const menuToggle = document.querySelector(".menu-toggle")
  const nav = document.querySelector(".nav")

  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active")
    nav.classList.toggle("active")
  })

  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active")
      nav.classList.remove("active")
    })
  })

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
      showToast("Carrinho vazio", "Adicione produtos antes de finalizar a compra", "error")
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
      showToast("Pedido confirmado!", `Pedido realizado com sucesso! Total: R$ ${total.toFixed(2).replace(".", ",")}`)
    }, 1500)
  })
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderProductDetail()
  renderRelatedProducts()
  setupEventListeners()
  loadCart()
})
