let itemsTotal = 0;
const shippingFees = 30; // مصاريف الشحن

// تحديث السعر بمجرد اختيار صنف من القائمة
function updatePriceDisplay() {
    const select = document.getElementById('product-select');
    const selectedOption = select.options[select.selectedIndex];
    const price = selectedOption.getAttribute('data-price');
    document.getElementById('current-item-price').innerText = price;
}

// إضافة الصنف المختار من القائمة المنسدلة
function addSelectedToCart() {
    const select = document.getElementById('product-select');
    const selectedOption = select.options[select.selectedIndex];
    const price = parseFloat(selectedOption.getAttribute('data-price'));

    if (price > 0) {
        addToCart(price);
    } else {
        alert("Please select a product first!");
    }
}

// الوظيفة الأساسية للإضافة
function addToCart(price) {
    itemsTotal += price;
    updateUI();
}

// تحديث الأرقام في الصفحة
function updateUI() {
    document.getElementById('items-total').innerText = itemsTotal.toFixed(2);
    
    // الشحن يظهر فقط إذا كان هناك طلبات
    const currentShipping = itemsTotal > 0 ? shippingFees : 0;
    document.getElementById('shipping-fees').innerText = currentShipping.toFixed(2);
    
    const grandTotal = itemsTotal + currentShipping;
    document.getElementById('grand-total').innerText = grandTotal.toFixed(2);
}

// مسح السلة
function resetCart() {
    itemsTotal = 0;
    updateUI();
    document.getElementById('product-select').selectedIndex = 0;
    document.getElementById('current-item-price').innerText = "0";
    alert("Order Cleared!");
}