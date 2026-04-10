function discount() {
    let purchaseAmount = Number(document.getElementById("purchaseAmount").value);
    let hasCoupon = document.getElementById("hasCoupon").value === "true";
    let discountType = Number(document.getElementById("discountType").value);

    let finalPrice = purchaseAmount;
    let message = "";

    if (discountType === 20) {
        finalPrice *= 0.8;
    } else if (discountType === 10) {
        finalPrice *= 0.9;
    } else {
        message = "no discount selected";
    }

    if (hasCoupon) {
        finalPrice *= 0.95;
    }

    document.getElementById("discount").textContent =
        "final price: $" + finalPrice.toFixed(2);
}