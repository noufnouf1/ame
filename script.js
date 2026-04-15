const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const explore = document.getElementById("explore page");
const cloth = document.getElementById("cloth");
const designImg = document.getElementById("designImg");
const designArea = document.querySelector(".design-area");
const exploreBTN = document.getElementById("explore");

// ===== VARIABLES =====
let currentGarment = "tshirt";
let currentColor = "white";
let currentSide = "front";
let currentSize = "M";
let quantity = 1;
let currentPrice = 149.99;

// ===== SWITCH PAGE =====
function showPage(page) {
    if (page1) page1.style.display = "none";
    if (page2) page2.style.display = "none";
    if (page3) page3.style.display = "none";
    if (page) page.style.display = "flex";
}

// ===== BUTTONS =====
const startBtn = document.getElementById("startBtn");
if (startBtn) startBtn.addEventListener("click", () => showPage(page2));

if (exploreBTN) exploreBTN.addEventListener("click", () => showPage(explore));

// ===== SELECT GARMENT =====
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const garmentText = card.querySelector("p")?.textContent.toLowerCase() || "";
        
        if (garmentText.includes("hoodie")) currentGarment = "hoodie";
        else if (garmentText.includes("tshirt") || garmentText.includes("t-shirt")) currentGarment = "tshirt";
        else if (garmentText.includes("bag")) currentGarment = "bag";
        else if (garmentText.includes("cap") || garmentText.includes("hat")) currentGarment = "cap";
        else if (garmentText.includes("sweater")) currentGarment = "sweater";
        else if (garmentText.includes("pants") || garmentText.includes("pant")) currentGarment = "pants";
        else currentGarment = "tshirt";
        
        currentColor = "white";
        currentSide = "front";
        quantity = 1;
        resetSizeForGarment();
        updateGarmentDisplay();
        updatePrice();
        updateOrderSummary();
        showPage(page3);
    });
});

// ===== UPDATE GARMENT DISPLAY =====
function updateGarmentDisplay() {
    const allImages = document.querySelectorAll('.design-area img');
    allImages.forEach(img => img.style.display = "none");
    
    let imageId = (currentSide === "front") 
        ? `${currentGarment}-${currentColor}` 
        : `${currentGarment}-${currentColor}-back`;
    
    const selectedGarment = document.getElementById(imageId);
    if (selectedGarment) {
        selectedGarment.style.display = "block";
    } else {
        const fallback = document.getElementById(`${currentGarment}-${currentColor}`);
        if (fallback) fallback.style.display = "block";
    }
}

// ===== COLOR BUTTONS =====
const colors = ["white", "black", "red", "blue", "green", "yellow", "pink", "purple"];
colors.forEach(color => {
    const btn = document.getElementById(color);
    if (btn) btn.addEventListener("click", () => {
        currentColor = color;
        updateGarmentDisplay();
        updateOrderSummary();
    });
});

// ===== FRONT/BACK BUTTONS =====
const frontBtn = document.getElementById("front");
const backBtn = document.getElementById("back");

if (frontBtn) frontBtn.addEventListener("click", () => {
    currentSide = "front";
    updateGarmentDisplay();
    updateOrderSummary();
});

if (backBtn) backBtn.addEventListener("click", () => {
    currentSide = "back";
    updateGarmentDisplay();
    updateOrderSummary();
});

// ===== SIZE SELECTION =====
const sizeOptions = {
    tshirt: ["XS", "S", "M", "L", "XL", "XXL"],
    hoodie: ["XS", "S", "M", "L", "XL", "XXL"],
    sweater: ["XS", "S", "M", "L", "XL", "XXL"],
    pants: ["XS", "S", "M", "L", "XL", "XXL"],
    bag: ["One Size"],
    cap: ["S/M", "L/XL"]
};

function updateSizeButtons() {
    const container = document.getElementById("sizeButtons");
    if (!container) return;
    
    const sizes = sizeOptions[currentGarment] || ["S", "M", "L", "XL"];
    container.innerHTML = "";
    
    sizes.forEach(size => {
        const button = document.createElement("button");
        button.className = "size-btn";
        if (size === currentSize) button.classList.add("active");
        button.textContent = size;
        button.addEventListener("click", () => {
            document.querySelectorAll(".size-btn").forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            currentSize = size;
            updateOrderSummary();
        });
        container.appendChild(button);
    });
}

function resetSizeForGarment() {
    const sizes = sizeOptions[currentGarment] || ["S", "M", "L", "XL"];
    currentSize = sizes.includes("M") ? "M" : sizes[0];
    updateSizeButtons();
}

// ===== PRICE CALCULATOR =====
const garmentPrices = {
    tshirt: 149.99,
    hoodie: 250.00,
    bag: 65.99,
    cap: 100.00,
    pants: 200.00,
    sweater: 150.00
};

const basePriceElement = document.getElementById("basePrice");
const quantityDisplay = document.getElementById("quantityDisplay");
const minusQtyBtn = document.getElementById("minusQty");
const plusQtyBtn = document.getElementById("plusQty");
const orderNowBtn = document.getElementById("orderNowBtn");

function updatePrice() {
    currentPrice = garmentPrices[currentGarment] || 149.99;
    
    if (basePriceElement) {
        basePriceElement.textContent = `${currentPrice.toFixed(2)} DH`;
    }
    if (quantityDisplay) {
        quantityDisplay.textContent = quantity;
    }
    updateOrderSummary();
}

if (minusQtyBtn) {
    minusQtyBtn.addEventListener("click", () => {
        if (quantity > 1) {
            quantity--;
            updatePrice();
        }
    });
}

if (plusQtyBtn) {
    plusQtyBtn.addEventListener("click", () => {
        if (quantity < 10) {
            quantity++;
            updatePrice();
        }
    });
}

// ===== LIVE ORDER SUMMARY =====
function updateOrderSummary() {
    const garmentName = currentGarment.charAt(0).toUpperCase() + currentGarment.slice(1);
    const totalAmount = (currentPrice * quantity).toFixed(2);
    
    const summaryGarment = document.getElementById("summaryGarment");
    const summarySize = document.getElementById("summarySize");
    const summaryColor = document.getElementById("summaryColor");
    const summarySide = document.getElementById("summarySide");
    const summaryQuantity = document.getElementById("summaryQuantity");
    const summaryTotal = document.getElementById("summaryTotal");
    
    if (summaryGarment) summaryGarment.textContent = garmentName;
    if (summarySize) summarySize.textContent = currentSize;
    if (summaryColor) summaryColor.textContent = currentColor.charAt(0).toUpperCase() + currentColor.slice(1);
    if (summarySide) summarySide.textContent = currentSide.charAt(0).toUpperCase() + currentSide.slice(1);
    if (summaryQuantity) summaryQuantity.textContent = quantity;
    if (summaryTotal) summaryTotal.textContent = `${totalAmount} DH`;
}

// ===== ORDER NOW =====
if (orderNowBtn) {
    orderNowBtn.addEventListener("click", () => {
        const garmentName = currentGarment.charAt(0).toUpperCase() + currentGarment.slice(1);
        const totalAmount = (currentPrice * quantity).toFixed(2);
        
        const orderMessage = `🛒 ORDER SUMMARY 🛒\n\n` +
            `Garment: ${garmentName}\n` +
            `Size: ${currentSize}\n` +
            `Color: ${currentColor}\n` +
            `Quantity: ${quantity}\n` +
            `Price per item: ${currentPrice.toFixed(2)} DH\n` +
            `TOTAL: ${totalAmount} DH\n\n` +
            `✅ Your custom design has been sent to us!\n` +
            `We'll contact you within 24 hours to confirm.`;
        
        alert(orderMessage);
        
        const order = {
            garment: currentGarment,
            size: currentSize,
            color: currentColor,
            side: currentSide,
            quantity: quantity,
            price: currentPrice,
            total: totalAmount,
            timestamp: new Date().toISOString(),
            designImage: designImg ? designImg.src : null
        };
        
        let orders = JSON.parse(localStorage.getItem("orders") || "[]");
        orders.push(order);
        localStorage.setItem("orders", JSON.stringify(orders));
    });
}

// ===== DRAG & RESIZE =====
let isDragging = false;
let isResizing = false;
let offsetX = 0, offsetY = 0;
let startX, startY, startWidth, startHeight;
let resizeHandle = null;

function createResizeHandle() {
    const handle = document.createElement('div');
    handle.id = 'resizeHandle';
    handle.style.cssText = `
        position: absolute;
        width: 15px;
        height: 15px;
        background: white;
        border: 2px solid #4a90e2;
        border-radius: 50%;
        cursor: se-resize;
        z-index: 20;
        display: none;
    `;
    return handle;
}

function updateHandlePosition() {
    if (resizeHandle && designImg && designImg.style.display !== 'none' && designImg.offsetWidth > 0) {
        const left = parseFloat(designImg.style.left) + designImg.offsetWidth - 10;
        const top = parseFloat(designImg.style.top) + designImg.offsetHeight - 10;
        resizeHandle.style.left = left + 'px';
        resizeHandle.style.top = top + 'px';
        resizeHandle.style.display = 'block';
    }
}

function makeResizable() {
    if (!resizeHandle && designArea) {
        resizeHandle = createResizeHandle();
        designArea.appendChild(resizeHandle);
    }
    
    if (resizeHandle && designArea) {
        resizeHandle.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            isResizing = true;
            startX = e.clientX;
            startY = e.clientY;
            startWidth = designImg.offsetWidth;
            startHeight = designImg.offsetHeight;
            e.preventDefault();
        });
        updateHandlePosition();
    }
}

function initializeDesignImage() {
    if (!designImg) return;
    designImg.style.position = "absolute";
    designImg.style.display = "block";
    designImg.style.left = "50px";
    designImg.style.top = "50px";
    designImg.style.width = "120px";
    designImg.style.height = "auto";
    designImg.style.border = "2px solid #4a90e2";
    designImg.style.borderRadius = "4px";
    designImg.style.cursor = "move";
    designImg.style.zIndex = "10";
    makeResizable();
    updateHandlePosition();
}

// ===== FILE UPLOAD =====
const fileInput = document.getElementById("fileInput2");
if (fileInput) {
    fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (designImg) {
                    designImg.src = event.target.result;
                    initializeDesignImage();
                }
            };
            reader.readAsDataURL(file);
        }
    });
}

if (designImg) {
    designImg.addEventListener("mousedown", (e) => {
        if (e.target === resizeHandle) return;
        isDragging = true;
        const rect = designImg.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        designImg.style.cursor = "grabbing";
        e.preventDefault();
        e.stopPropagation();
    });
}

document.addEventListener("mouseup", () => {
    isDragging = false;
    isResizing = false;
    if (designImg) designImg.style.cursor = "move";
});

document.addEventListener("mousemove", (e) => {
    if (isResizing && designImg) {
        const dx = e.clientX - startX;
        let newWidth = startWidth + dx;
        if (newWidth > 50) {
            designImg.style.width = newWidth + 'px';
            designImg.style.height = 'auto';
        }
        updateHandlePosition();
        e.preventDefault();
    }
    
    if (isDragging && designImg && designArea) {
        const rect = designArea.getBoundingClientRect();
        let x = e.clientX - rect.left - offsetX;
        let y = e.clientY - rect.top - offsetY;
        x = Math.max(0, Math.min(x, rect.width - designImg.offsetWidth));
        y = Math.max(0, Math.min(y, rect.height - designImg.offsetHeight));
        designImg.style.left = x + "px";
        designImg.style.top = y + "px";
        updateHandlePosition();
        e.preventDefault();
    }
});

// ===== PAGE 1 UPLOAD =====
const page1FileInput = document.getElementById("fileInput");
if (page1FileInput) {
    page1FileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                localStorage.setItem('uploadedDesign', event.target.result);
                alert("Design uploaded! Click Start Designing to continue.");
            };
            reader.readAsDataURL(file);
        }
    });
}

function loadStoredImage() {
    const storedImage = localStorage.getItem('uploadedDesign');
    if (storedImage && designImg) {
        designImg.src = storedImage;
        setTimeout(() => initializeDesignImage(), 100);
    }
}

// ===== OBSERVER =====
const observer = new MutationObserver(() => {
    if (page3 && page3.style.display === "flex") {
        setTimeout(() => {
            loadStoredImage();
            updateGarmentDisplay();
            updateSizeButtons();
            updatePrice();
            updateOrderSummary();
        }, 100);
    }
});
if (page3) observer.observe(page3, { attributes: true });

// ===== SIZE CHART MODAL =====
const modalHTML = `
<div id="sizeModal" class="modal">
    <div class="modal-content">
        <span class="close-modal">&times;</span>
        <h2 class="chart-title" id="chartTitle">Size Chart</h2>
        <div id="sizeChartContent"></div>
        <p class="chart-note">💡 Click on any size to select it!</p>
    </div>
</div>`;
document.body.insertAdjacentHTML('beforeend', modalHTML);

const sizeData = {
    tshirt: { title: "👕 T-Shirt Size Chart", sizes: ["S", "M", "L", "XL", "XXL"], chest: ["34-36", "38-40", "42-44", "46-48", "50-52"], length: ["28", "29", "30", "31", "32"] },
    hoodie: { title: "👚 Hoodie Size Chart", sizes: ["S", "M", "L", "XL", "XXL"], chest: ["36-38", "40-42", "44-46", "48-50", "52-54"], length: ["27", "28", "29", "30", "31"] },
    bag: { title: "👜 Bag Size Chart", sizes: ["One Size"], width: ["38 cm"], height: ["41 cm"], strap: ["61 cm"] },
    cap: { title: "🧢 Cap Size Chart", sizes: ["S/M", "L/XL"], circumference: ["53-56 cm", "58-61 cm"], depth: ["11 cm", "13 cm"] },
    pants: { title: "👖 Pants Size Chart", sizes: ["S", "M", "L", "XL", "XXL"], waist: ["28-30", "32-34", "36-38", "40-42", "44-46"], inseam: ["30", "31", "32", "33", "34"] },
    sweater: { title: "🧥 Sweater Size Chart", sizes: ["S", "M", "L", "XL", "XXL"], chest: ["36-38", "40-42", "44-46", "48-50", "52-54"], length: ["26", "27", "28", "29", "30"] }
};

function generateSizeChart(garmentType) {
    const data = sizeData[garmentType];
    if (!data) return "<p>Size chart coming soon!</p>";
    
    let html = `<table class="size-chart-table">`;
    html += `<tr><th>Size</th>`;
    if (garmentType === 'tshirt' || garmentType === 'hoodie' || garmentType === 'sweater') html += `<th>Chest (inches)</th><th>Length (inches)</th>`;
    else if (garmentType === 'pants') html += `<th>Waist (inches)</th><th>Inseam (inches)</th>`;
    else if (garmentType === 'cap') html += `<th>Head Circumference</th><th>Depth</th>`;
    else if (garmentType === 'bag') html += `<th>Width</th><th>Height</th><th>Strap Length</th>`;
    html += `</tr>`;
    
    for (let i = 0; i < data.sizes.length; i++) {
        html += `<tr class="clickable-size" data-size="${data.sizes[i]}">`;
        html += `<td><strong>${data.sizes[i]}</strong></td>`;
        if (garmentType === 'tshirt' || garmentType === 'hoodie' || garmentType === 'sweater') html += `<td>${data.chest[i]}</td><td>${data.length[i]}</td>`;
        else if (garmentType === 'pants') html += `<td>${data.waist[i]}</td><td>${data.inseam[i]}</td>`;
        else if (garmentType === 'cap') html += `<td>${data.circumference[i]}</td><td>${data.depth[i]}</td>`;
        else if (garmentType === 'bag') html += `<td>${data.width[i]}</td><td>${data.height[i]}</td><td>${data.strap[i]}</td>`;
        html += `</tr>`;
    }
    html += `</table>`;
    return html;
}

function openSizeChart() {
    const data = sizeData[currentGarment];
    if (data) {
        chartTitle.innerHTML = data.title;
        sizeChartContent.innerHTML = generateSizeChart(currentGarment);
        setTimeout(() => {
            document.querySelectorAll('.clickable-size').forEach(row => {
                row.addEventListener('click', () => {
                    currentSize = row.getAttribute('data-size');
                    updateSizeButtons();
                    updateOrderSummary();
                    closeSizeChart();
                    const msg = document.createElement('div');
                    msg.textContent = `✅ Size ${currentSize} selected!`;
                    msg.style.cssText = `position:fixed;bottom:20px;right:20px;background:#4caf50;color:white;padding:10px 20px;border-radius:8px;z-index:2000;animation:fadeOut 2s ease;`;
                    document.body.appendChild(msg);
                    setTimeout(() => msg.remove(), 2000);
                });
            });
        }, 50);
    }
    modal.style.display = "flex";
}

function closeSizeChart() { modal.style.display = "none"; }

const modal = document.getElementById('sizeModal');
const sizeChartBtn = document.getElementById('sizeChartBtn');
const closeModal = document.querySelector('.close-modal');
const chartTitle = document.getElementById('chartTitle');
const sizeChartContent = document.getElementById('sizeChartContent');

if (sizeChartBtn) sizeChartBtn.addEventListener("click", openSizeChart);
if (closeModal) closeModal.addEventListener("click", closeSizeChart);
window.addEventListener("click", (e) => { if (e.target === modal) closeSizeChart(); });

// ===== INITIAL SETUP =====
document.addEventListener('DOMContentLoaded', () => {
    if (page1) showPage(page1);
    updateGarmentDisplay();
    updatePrice();
    updateOrderSummary();
});

// ===== MULTI-LANGUAGE SUPPORT =====
let currentLanguage = "en";

// Translation dictionary
const translations = {
    en: {
        home: "Home", about: "About", language: "Language", contact: "Contact",
        title: "Design your own clothes ", subtitle: "Create your unique style easily",
        startBtn: "Start Designing", exploreBtn: "Explore Designs",
        chooseGarment: "Choose your garment",
        customize: "Customize your design", side: "Side", front: "Front", back: "Back",
        color: "Color", size: "Size", sizeGuide: "Size Guide", design: "Design",
        uploadImage: "Upload Image", yourItems: "📋 Your Selected Items",
        garment: "Garment", quantity: "Quantity", totalPrice: "Total Price",
        orderNow: "Order Now", sizeChartNote: "💡 Click on any size to select it!",
        exploreTitle: "Explore Designs"
    },
    fr: {
        home: "Accueil", about: "À propos", language: "Langue", contact: "Contact",
        title: "Créez vos propres vêtements ", subtitle: "Créez votre style unique facilement",
        startBtn: "Commencer", exploreBtn: "Explorer",
        chooseGarment: "Choisissez votre vêtement",
        customize: "Personnalisez votre design", side: "Côté", front: "Devant", back: "Dos",
        color: "Couleur", size: "Taille", sizeGuide: "Guide des tailles", design: "Design",
        uploadImage: "Télécharger", yourItems: "📋 Vos articles",
        garment: "Vêtement", quantity: "Quantité", totalPrice: "Prix total",
        orderNow: "Commander", sizeChartNote: "💡 Cliquez sur une taille pour la sélectionner!",
        exploreTitle: "Explorer les designs"
    },
    ar: {
        home: "الرئيسية", about: "معلومات عنا", language: "اللغة", contact: "اتصل بنا",
        title: "صمم ملابسك الخاصة ", subtitle: "ابتكر أسلوبك الفريد بسهولة",
        startBtn: "ابدأ التصميم", exploreBtn: "استكشف التصاميم",
        chooseGarment: "اختر قطعتك",
        customize: "خصص تصميمك", side: "الجهة", front: "الأمام", back: "الخلف",
        color: "اللون", size: "المقاس", sizeGuide: "دليل المقاسات", design: "التصميم",
        uploadImage: "رفع صورة", yourItems: "📋 العناصر المحددة",
        garment: "القطعة", quantity: "الكمية", totalPrice: "السعر الإجمالي",
        orderNow: "اطلب الآن", sizeChartNote: "💡 انقر على أي مقاس لتحديده!",
        exploreTitle: "استكشف التصاميم"
    }
};

// ===== VIDEO POSITION FUNCTION FOR ARABIC =====
function updateVideoPosition() {
    const banner = document.querySelector('.banner');
    const video = document.querySelector('.video');
    const textDiv = document.querySelector('.banner > div:first-child');
    
    if (!banner || !video || !textDiv) return;
    
    if (currentLanguage === "ar") {
        // Arabic: video on LEFT, text on RIGHT
        banner.style.flexDirection = "row-reverse";
        video.style.marginRight = "0";
        video.style.marginLeft = "20px";
        textDiv.style.textAlign = "right";
    } else {
        // English/French: video on RIGHT, text on LEFT
        banner.style.flexDirection = "row";
        video.style.marginLeft = "0";
        video.style.marginRight = "20px";
        textDiv.style.textAlign = "left";
    }
}

// ===== UPDATE LANGUAGE FUNCTION =====
function updateLanguage() {
    const t = translations[currentLanguage];
    if (!t) return;
    
    // Update elements with data-lang-key
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (t[key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = t[key];
            } else {
                element.textContent = t[key];
            }
        }
    });
    
    // Update specific elements
    if (document.querySelector('.banner h1')) {
        document.querySelector('.banner h1').textContent = t.title;
        document.querySelector('.banner p').textContent = t.subtitle;
    }
    
    const startBtnEl = document.getElementById("startBtn");
    if (startBtnEl) startBtnEl.textContent = t.startBtn;
    
    const exploreBtnEl = document.getElementById("explore");
    if (exploreBtnEl) exploreBtnEl.textContent = t.exploreBtn;
    
    const page2Title = document.querySelector("#page2 h2");
    if (page2Title) page2Title.textContent = t.chooseGarment;
    
    const page3Title = document.querySelector("#page3 > h2");
    if (page3Title) page3Title.textContent = t.customize;
    
    const sideLabel = document.querySelector(".control-group h3");
    if (sideLabel) sideLabel.textContent = t.side;
    
    const frontButton = document.getElementById("front");
    if (frontButton) frontButton.textContent = t.front;
    
    const backButton = document.getElementById("back");
    if (backButton) backButton.textContent = t.back;
    
    const colorLabel = document.querySelectorAll(".control-group h3")[1];
    if (colorLabel) colorLabel.textContent = t.color;
    
    const sizeLabel = document.querySelectorAll(".control-group h3")[2];
    if (sizeLabel) sizeLabel.textContent = t.size;
    
    const sizeChart = document.getElementById("sizeChartBtn");
    if (sizeChart) sizeChart.textContent = t.sizeGuide;
    
    const designLabel = document.querySelectorAll(".control-group h3")[3];
    if (designLabel) designLabel.textContent = t.design;
    
    const uploadLabel = document.querySelector("label[for='fileInput2']");
    if (uploadLabel) uploadLabel.textContent = t.uploadImage;
    
    const orderBoxTitle = document.querySelector(".order-summary-box h3");
    if (orderBoxTitle) orderBoxTitle.textContent = t.yourItems;
    
    const orderLabels = document.querySelectorAll(".order-label");
    if (orderLabels.length >= 6) {
        orderLabels[0].textContent = t.garment;
        orderLabels[1].textContent = t.size;
        orderLabels[2].textContent = t.color;
        orderLabels[3].textContent = t.side;
        orderLabels[4].textContent = t.quantity;
        orderLabels[5].textContent = t.totalPrice;
    }
    
    const orderButton = document.getElementById("orderNowBtn");
    if (orderButton) orderButton.textContent = t.orderNow;
    
    // Update body direction and video position
    if (currentLanguage === "ar") {
        document.body.classList.add("arabic");
        document.body.style.direction = "rtl";
    } else {
        document.body.classList.remove("arabic");
        document.body.style.direction = "ltr";
    }
    
    // Update video position based on language
    updateVideoPosition();
    
    // Update size chart note
    const chartNote = document.querySelector(".chart-note");
    if (chartNote) chartNote.textContent = t.sizeChartNote;
}

// ===== LANGUAGE SWITCHER =====
function initLanguageSwitcher() {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLanguage = btn.getAttribute('data-lang');
            updateLanguage();
            localStorage.setItem('preferredLanguage', currentLanguage);
        });
    });
    
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang && ['en', 'fr', 'ar'].includes(savedLang)) {
        currentLanguage = savedLang;
        document.querySelector(`.lang-btn[data-lang="${savedLang}"]`)?.classList.add('active');
        updateLanguage();
    }
}

initLanguageSwitcher();