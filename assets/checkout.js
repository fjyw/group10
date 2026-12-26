// 搜尋
var search = document.getElementById("searchForm");
if (search) {
  search.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("搜尋功能開發中");
  });
}

// 返回購物車
var backBtn = document.getElementById("backToCart");
if (backBtn) {
  backBtn.addEventListener("click", function(e) {
    e.preventDefault();
    alert("將返回上一頁修改收件資訊");
    location.href = "ShoppingCart.html";
  });
}

// 選擇付款方式
var options = document.querySelectorAll(".pay-item");
for (var i = 0; i < options.length; i++) {
  options[i].addEventListener("click", function() {
    for (var j = 0; j < options.length; j++) {
      options[j].classList.remove("picked");
    }
    this.classList.add("picked");
    this.querySelector("input").checked = true;
  });
}

// 讀取收件資料和購物車
var orderInfo = JSON.parse(localStorage.getItem("orderInfo") || "null");
var cart = JSON.parse(localStorage.getItem("cart") || "[]");

// 結帳頁
var checkout = document.getElementById("checkoutForm");
if (checkout) {
  if (orderInfo) {
    document.getElementById("userName").textContent = orderInfo.recipient;
    document.getElementById("userPhone").textContent = orderInfo.phone;
    document.getElementById("userAddress").textContent = orderInfo.delivery == "store" ? "門市自取" : orderInfo.address;
  }

  var subTotal = 0;
  for (var i = 0; i < cart.length; i++) {
    subTotal += cart[i].price * cart[i].quantity;
  }

  var shipFee = (subTotal >= 1000 || subTotal == 0) ? 0 : 120;
  var finalTotal = subTotal + shipFee;

  document.getElementById("subTotal").textContent = "$" + subTotal;
  document.getElementById("shipFee").textContent = "$" + shipFee;
  document.getElementById("finalTotal").textContent = "$" + finalTotal;

  // 送出訂單
  checkout.addEventListener("submit", function(e) {
    e.preventDefault();

    var selected = document.querySelector('input[name="payMethod"]:checked');
    if (!selected) {
      alert("請選擇付款方式！");
      return;
    }

    var payText = "信用卡線上刷卡";
    if (selected.value == "linepay") payText = "LINE Pay";
    if (selected.value == "atm") payText = "ATM 轉帳 / 超商代碼繳費";

    var lastOrder = {
      orderId: "ORD" + Date.now(),
      orderDate: new Date().toLocaleDateString(),
      payMethod: payText,
      orderInfo: orderInfo,
      items: cart,
      total: finalTotal
    };

    localStorage.setItem("lastOrder", JSON.stringify(lastOrder));

    var history = JSON.parse(localStorage.getItem("orderHistory") || "[]");
    history.push({
      orderId: lastOrder.orderId,
      date: lastOrder.orderDate,
      itemsText: "甜點訂單",
      total: finalTotal
    });
    localStorage.setItem("orderHistory", JSON.stringify(history));

    alert("訂單已送出！付款方式：" + payText);
    location.href = "Order_complete.html";
  });
}

// 訂單成立的頁面
var orderIdEl = document.getElementById("orderId");
if (orderIdEl) {
  var lastOrder = JSON.parse(localStorage.getItem("lastOrder") || "null");
  if (lastOrder) {
    orderIdEl.textContent = lastOrder.orderId;
    document.getElementById("orderDate").textContent = lastOrder.orderDate;
    document.getElementById("payType").textContent = lastOrder.payMethod;
    document.getElementById("buyerName").textContent = lastOrder.orderInfo.recipient;
    document.getElementById("orderTotal").textContent = "$" + lastOrder.total;

    var rows = "";
    for (var i = 0; i < lastOrder.items.length; i++) {
      var item = lastOrder.items[i];
      rows += "<tr><td>" + item.name + "</td><td>" + item.size + "</td><td>" + item.quantity + "</td><td>$" + (item.price * item.quantity) + "</td></tr>";
    }
    document.getElementById("orderItemList").innerHTML = rows;
  }
}

// 頁尾
var modalLinks = document.querySelectorAll(".open_modal");
var infoModal = document.getElementById("infoModal");
var closeModal = document.getElementById("closeModal");

for (var i = 0; i < modalLinks.length; i++) {
  modalLinks[i].addEventListener("click", function(e) {
    e.preventDefault();
    document.getElementById("modalTitle").textContent = this.dataset.title;
    document.getElementById("modalBody").innerHTML = this.dataset.body;
    infoModal.classList.add("open");
  });
}

if (closeModal && infoModal) {
  closeModal.addEventListener("click", function() {
    infoModal.classList.remove("open");
  });
  infoModal.addEventListener("click", function(e) {
    if (e.target == infoModal) infoModal.classList.remove("open");
  });
}