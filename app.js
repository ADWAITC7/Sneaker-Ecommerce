// Toast Notification System
const toastContainer = document.getElementById("toastContainer");

/**
 * Displays a toast notification that automatically hides after 3 seconds.
 * @param {string} message - The message to display.
 * @param {string} [type="success"] - The CSS class for the toast type (e.g., "success", "error").
 */
const showToast = (message, type = "success") => {
  const toast = document.createElement("div");
  toast.classList.add("toast", type);
  toast.textContent = message;
  toastContainer.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add("show"), 10);
  
  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400); // wait for transition
  }, 3000);
};

const wrapper = document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");

const products = [
  {
    id: 1,
    title: "Air Force",
    price: 11900,
    colors: [
      {
        code: "black",
        img: "./img/air.png",
      },
      {
        code: "darkblue",
        img: "./img/air2.png",
      },
    ],
  },
  {
    id: 2,
    title: "Air Jordan",
    price: 19900,
    colors: [
      {
        code: "lightgray",
        img: "./img/jordan.png",
      },
      {
        code: "green",
        img: "./img/jordan2.png",
      },
    ],
  },
  {
    id: 3,
    title: "Blazer",
    price: 10009,
    colors: [
      {
        code: "lightgray",
        img: "./img/blazer.png",
      },
      {
        code: "green",
        img: "./img/blazer2.png",
      },
    ],
  },
  {
    id: 4,
    title: "Crater",
    price: 12009,
    colors: [
      {
        code: "black",
        img: "./img/crater.png",
      },
      {
        code: "lightgray",
        img: "./img/crater2.png",
      },
    ],
  },
  {
    id: 5,
    title: "Hippie",
    price: 9999,
    colors: [
      {
        code: "gray",
        img: "./img/hippie.png",
      },
      {
        code: "black",
        img: "./img/hippie2.png",
      },
    ],
  },
];

let choosenProduct = products[0];
let currentQuantity = 1;
let selectedColorStr = products[0].colors[0].code;
let selectedSizeStr = "UK-7";

const currentProductImg = document.querySelector(".productImg");
const currentProductTitle = document.querySelector(".productTitle");
const currentProductPrice = document.querySelector(".productPrice");
const currentProductColors = document.querySelectorAll(".color");
const currentProductSizes = document.querySelectorAll(".size");

const qtyMinus = document.getElementById("qtyMinus");
const qtyPlus = document.getElementById("qtyPlus");
const qtyDisplay = document.getElementById("qtyDisplay");

/**
 * Updates the displayed product price based on current quantity.
 */
const updatePrice = () => {
  currentProductPrice.textContent = "₹" + (choosenProduct.price * currentQuantity);
};

/**
 * Selects a product from the main navigation and updates the UI elements.
 * @param {number} index - The index of the product in the products array.
 */
const selectProduct = (index) => {
  menuItems.forEach(navItem => navItem.classList.remove("active"));
  menuItems[index].classList.add("active");
  wrapper.style.transform = `translateX(${-100 * index}vw)`;
  choosenProduct = products[index];
  currentQuantity = 1;
  selectedColorStr = choosenProduct.colors[0].code;
  selectedSizeStr = "UK-7";
  qtyDisplay.textContent = currentQuantity;
  currentProductTitle.textContent = choosenProduct.title;
  updatePrice();
  currentProductImg.src = choosenProduct.colors[0].img;
  currentProductColors.forEach((color, i) => {
    color.style.backgroundColor = choosenProduct.colors[i].code;
    color.classList.remove("active");
  });
  currentProductColors[0].classList.add("active");
  currentProductSizes.forEach(size => {
    size.classList.remove("active");
    size.style.backgroundColor = "white";
    size.style.color = "black";
  });
};

// Initialize first items
menuItems[0].classList.add("active");
currentProductColors[0].classList.add("active");

menuItems.forEach((item, index) => {
  item.addEventListener("click", () => selectProduct(index));
});

const searchInput = document.querySelector(".searchInput");
const searchContainer = document.querySelector(".search");
let searchTimeout;

searchInput.addEventListener("input", (e) => {
  clearTimeout(searchTimeout);
  const query = e.target.value.toLowerCase().trim();
  if(!query) return;

  searchTimeout = setTimeout(() => {
    const matchedIndex = products.findIndex(p => p.title.toLowerCase().includes(query));
    if(matchedIndex !== -1) {
      selectProduct(matchedIndex);
    } else {
      let err = document.getElementById("searchErr");
      if(!err) {
        err = document.createElement("span");
        err.id = "searchErr";
        err.style.color = "red";
        err.style.position = "absolute";
        err.style.top = "50px";
        err.style.fontSize = "12px";
        err.style.fontWeight = "bold";
        err.textContent = "No Product Found";
        searchContainer.style.position = "relative";
        searchContainer.appendChild(err);
      }
      err.style.display = "block";
      setTimeout(() => err.style.display = "none", 2000);
    }
  }, 300);
});

currentProductColors.forEach((color, index) => {
  color.addEventListener("click", () => {
    currentProductImg.src = choosenProduct.colors[index].img;
    currentProductColors.forEach(c => c.classList.remove("active"));
    color.classList.add("active");
    selectedColorStr = choosenProduct.colors[index].code;
    showToast("Product selected", "success");
  });
});

currentProductSizes.forEach((size, index) => {
  size.addEventListener("click", () => {
    currentProductSizes.forEach((s) => {
      s.classList.remove("active");
      s.style.backgroundColor = "white";
      s.style.color = "black";
    });
    size.classList.add("active");
    size.style.backgroundColor = "black";
    size.style.color = "white";
    selectedSizeStr = size.textContent;
    showToast("Size selected", "success");
  });
});

qtyMinus.addEventListener("click", () => {
  if (currentQuantity > 1) {
    currentQuantity--;
    qtyDisplay.textContent = currentQuantity;
    updatePrice();
    showToast("Cart updated", "success");
  }
});

qtyPlus.addEventListener("click", () => {
  currentQuantity++;
  qtyDisplay.textContent = currentQuantity;
  updatePrice();
  showToast("Cart updated", "success");
});

const productButton = document.querySelector(".productButton");
const payment = document.querySelector(".payment");
const close = document.querySelector(".close");
const overlay = document.getElementById("overlay");

const summaryProduct = document.getElementById("summaryProduct");
const summaryQty = document.getElementById("summaryQty");
const summaryPrice = document.getElementById("summaryPrice");
const summaryDetails = document.getElementById("summaryDetails");

productButton.addEventListener("click", () => {
  // Populate order summary
  summaryProduct.textContent = choosenProduct.title;
  summaryQty.textContent = `x ${currentQuantity}`;
  summaryPrice.textContent = "₹" + (choosenProduct.price * currentQuantity);
  summaryDetails.textContent = `Color: ${selectedColorStr}, Size: ${selectedSizeStr}`;

  overlay.style.display = "block";
  setTimeout(() => {
    overlay.classList.add("active");
    payment.classList.add("open");
  }, 10);
});

const closeModal = () => {
  overlay.classList.remove("active");
  payment.classList.remove("open");
  setTimeout(() => {
    overlay.style.display = "none";
  }, 400);
};

close.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && payment.classList.contains("open")) {
    closeModal();
  }
});

const paySubmitBtn = document.getElementById("paySubmitBtn");

const validateInput = (input, errorSpan, condition) => {
  if (condition) {
    input.classList.remove("error");
    errorSpan.classList.remove("show");
    return true;
  } else {
    input.classList.add("error");
    errorSpan.classList.add("show");
    return false;
  }
};

let isProcessing = false;

paySubmitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  
  if (isProcessing) return;

  let firstInvalidElement = null;

  const payName = document.getElementById("payName");
  const errName = document.getElementById("errName");
  const isNameValid = validateInput(payName, errName, payName.value.trim() !== "");
  if (!isNameValid && !firstInvalidElement) firstInvalidElement = payName;

  const payPhone = document.getElementById("payPhone");
  const errPhone = document.getElementById("errPhone");
  const phoneRegex = /^\+?[0-9]{10,15}$/;
  const isPhoneValid = validateInput(payPhone, errPhone, phoneRegex.test(payPhone.value.trim()));
  if (!isPhoneValid && !firstInvalidElement) firstInvalidElement = payPhone;

  const payAddress = document.getElementById("payAddress");
  const errAddress = document.getElementById("errAddress");
  const isAddressValid = validateInput(payAddress, errAddress, payAddress.value.trim() !== "");
  if (!isAddressValid && !firstInvalidElement) firstInvalidElement = payAddress;

  const payCard = document.getElementById("payCard");
  const errCard = document.getElementById("errCard");
  const cardRegex = /^[0-9]{16}$/;
  const isCardValid = validateInput(payCard, errCard, cardRegex.test(payCard.value.trim().replace(/\s+/g, '')));
  if (!isCardValid && !firstInvalidElement) firstInvalidElement = payCard;

  const payMm = document.getElementById("payMm");
  const payYyyy = document.getElementById("payYyyy");
  const payCvv = document.getElementById("payCvv");
  const errExpiry = document.getElementById("errExpiry");

  const mm = parseInt(payMm.value.trim(), 10);
  const yyyy = parseInt(payYyyy.value.trim(), 10);
  const isMmValid = mm >= 1 && mm <= 12;
  const isYyyyValid = yyyy >= 2024 && yyyy <= 2100;
  const cvvRegex = /^[0-9]{3}$/;
  const isCvvRegexValid = cvvRegex.test(payCvv.value.trim());

  const isExpiryValid = isMmValid && isYyyyValid && isCvvRegexValid;
  if (isExpiryValid) {
    payMm.classList.remove("error");
    payYyyy.classList.remove("error");
    payCvv.classList.remove("error");
    errExpiry.classList.remove("show");
  } else {
    if(!isMmValid) { payMm.classList.add("error"); if(!firstInvalidElement) firstInvalidElement = payMm; } else payMm.classList.remove("error");
    if(!isYyyyValid) { payYyyy.classList.add("error"); if(!firstInvalidElement) firstInvalidElement = payYyyy; } else payYyyy.classList.remove("error");
    if(!isCvvRegexValid) { payCvv.classList.add("error"); if(!firstInvalidElement) firstInvalidElement = payCvv; } else payCvv.classList.remove("error");
    errExpiry.classList.add("show");
  }

  if (isNameValid && isPhoneValid && isAddressValid && isCardValid && isExpiryValid) {
    isProcessing = true;
    paySubmitBtn.disabled = true;
    paySubmitBtn.textContent = "Processing...";
    
    setTimeout(() => {
      paySubmitBtn.textContent = "Success! ✅";
      showToast("Payment successful", "success");
      
      setTimeout(() => {
        closeModal();
        // clear inputs
        payName.value = "";
        payPhone.value = "";
        payAddress.value = "";
        payCard.value = "";
        payMm.value = "";
        payYyyy.value = "";
        payCvv.value = "";
        
        // Reset state
        currentQuantity = 1;
        qtyDisplay.textContent = currentQuantity;
        updatePrice();
        
        // Reset button
        paySubmitBtn.disabled = false;
        paySubmitBtn.textContent = "PAY OUT";
        isProcessing = false;
      }, 1000);
    }, 1500);

  } else {
    showToast("Invalid form, please check fields", "error");
    if (firstInvalidElement) {
      firstInvalidElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});

// Scroll animations using IntersectionObserver
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.2
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const animatedElements = document.querySelectorAll('.feature, .productDetails, .cinematic-content');
animatedElements.forEach(el => observer.observe(el));

// Nav scroll effect
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});