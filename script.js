// تأكيد تحميل الملف
console.log("script.js loaded");

window.addToCart = function(name, price, buttonElement) {
    console.log("addToCart اشتغلت", name, price);
};
// متغيرات السلة
let cart = [];
let total = 0;

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    if (sidebar) sidebar.classList.toggle('active');
}

function addToCart(itemName, itemPrice, buttonElement) {
    // التأكد من تحويل السعر لرقم
    const price = parseInt(itemPrice);
    
    // إضافة العنصر للمصفوفة
    cart.push({ name: itemName, price: price });
    
    // إضافة السعر للمجموع
    total += price;
    
    console.log("تمت إضافة: " + itemName + " بسعر: " + price);
    
    // تحديث شكل السلة فوراً
    updateUI();

    // تأثير الزر
    if (buttonElement) {
        buttonElement.innerText = "تمت الإضافة ✅";
        buttonElement.style.background = "#27ae60";
        setTimeout(() => {
            buttonElement.innerText = "أضف للسلة";
            buttonElement.style.background = "#2c3e50";
        }, 800);
    }
}

function updateUI() {
    const listContainer = document.getElementById('cart-items-list');
    const totalDisplay = document.getElementById('total-price');
    const countDisplay = document.getElementById('cart-count');

    if (countDisplay) countDisplay.innerText = cart.length;
    if (totalDisplay) totalDisplay.innerText = total.toLocaleString();

    if (listContainer) {
        listContainer.innerHTML = ""; // تفريغ القائمة القديمة
        cart.forEach((item) => {
            // انتبه: يجب استخدام علامة حرف الـ ذ () وليس الاقتباس العادي
            listContainer.innerHTML += `
                <div style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #eee; color:white;">
                    <span>${item.name}</span>
                    <span>${item.price.toLocaleString()} د.ع</span>
                </div>`;
        });
    }
}