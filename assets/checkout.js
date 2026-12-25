var search = document.getElementById("searchForm");
if (search) {
  search.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("搜尋功能開發中");
  });
}

var backBtn = document.getElementById("backToCart");
if (backBtn) {
  backBtn.addEventListener("click", function (e) {
    e.preventDefault();
    alert("將返回上一頁修改收件資訊");
    location.href = "ShoppingCart.html";
  });
}

var options = document.querySelectorAll(".pay-item");

options.forEach(function (option) {
  option.addEventListener("click", function () {
    options.forEach(function (item) {
      item.classList.remove("picked");
    });

    option.classList.add("picked");
    option.querySelector("input").checked = true;
  });
});

// 1. 收件資訊與購物車金額
var orderInfo = JSON.parse(localStorage.getItem("orderInfo") || "null");
var cart = JSON.parse(localStorage.getItem("cart") || "[]");

if (orderInfo) {
  if (document.getElementById("userName")) {
    document.getElementById("userName").textContent = orderInfo.recipient || "";
  }
  if (document.getElementById("userPhone")) {
    document.getElementById("userPhone").textContent = orderInfo.phone || "";
  }
  if (document.getElementById("userAddress")) {
    document.getElementById("userAddress").textContent =
      orderInfo.delivery === "store" ? "門市自取" : (orderInfo.address || "");
  }
}

var subTotal = 0;
cart.forEach(function (item) {
  subTotal += item.price * item.quantity;
});
var shipFee = subTotal >= 1000 || subTotal === 0 ? 0 : 120;
var finalTotal = subTotal + shipFee;

if (document.getElementById("subTotal")) {
  document.getElementById("subTotal").textContent = "$" + subTotal;
}
if (document.getElementById("shipFee")) {
  document.getElementById("shipFee").textContent = "$" + shipFee;
}
if (document.getElementById("finalTotal")) {
  document.getElementById("finalTotal").textContent = "$" + finalTotal;
}

// 2. 付款送出時存訂單
var checkout = document.getElementById("checkoutForm");

if (checkout) {
  checkout.addEventListener("submit", function (e) {
    e.preventDefault();

    var selected = document.querySelector(
      'input[name="payMethod"]:checked'
    );

    if (!selected) {
      alert("請選擇付款方式！");
      return;
    }

    var payName = {
      card: "信用卡線上刷卡",
      linepay: "LINE Pay",
      atm: "ATM 轉帳 / 超商代碼繳費"
    };

    var payText = payName[selected.value] || selected.value;

    var lastOrder = {
      orderId: "ORD" + Date.now(),
      orderDate: new Date().toLocaleDateString(),
      payMethod: payText,
      orderInfo: orderInfo,
      items: cart,
      total: finalTotal
    };
    localStorage.setItem("lastOrder", JSON.stringify(lastOrder));

    var orderHistory = JSON.parse(localStorage.getItem("orderHistory") || "[]");
    orderHistory.push({
      orderId: lastOrder.orderId,
      date: new Date().toLocaleDateString(),
      itemsText: "甜點訂單",
      total: finalTotal
    });
    localStorage.setItem("orderHistory", JSON.stringify(orderHistory));

    alert("訂單已送出！付款方式：" + payText);
    location.href = "Order_complete.html";

  });
}
// 訂單成立頁
var orderIdEl = document.getElementById("orderId");
if (orderIdEl) {
  var lastOrder = JSON.parse(localStorage.getItem("lastOrder") || "null");

  if (lastOrder) {
    orderIdEl.textContent = lastOrder.orderId || "";

    if (document.getElementById("orderDate")) {
      document.getElementById("orderDate").textContent =
        lastOrder.orderDate || new Date().toLocaleDateString();
    }
    if (document.getElementById("payType")) {
      document.getElementById("payType").textContent = lastOrder.payMethod || "依結帳選擇";
    }
    if (document.getElementById("buyerName")) {
      document.getElementById("buyerName").textContent =
        (lastOrder.orderInfo && lastOrder.orderInfo.recipient) || "";
    }
    if (document.getElementById("orderTotal")) {
      document.getElementById("orderTotal").textContent = "$" + (lastOrder.total || 0);
    }

    var tbody = document.getElementById("orderItemList");
    if (tbody && Array.isArray(lastOrder.items)) {
      tbody.innerHTML = lastOrder.items.map(function (item) {
        var subtotal = (item.price || 0) * (item.quantity || 0);
        return (
          "<tr>" +
          "<td style='padding: 10px; border-bottom: 1px solid #EDE2D5;'>" + (item.name || "") + "</td>" +
          "<td style='padding: 10px; border-bottom: 1px solid #EDE2D5;'>" + (item.size || "") + "</td>" +
          "<td style='padding: 10px; border-bottom: 1px solid #EDE2D5;'>" + (item.quantity || 0) + "</td>" +
          "<td style='padding: 10px; border-bottom: 1px solid #EDE2D5;'>$" + subtotal + "</td>" +
          "</tr>"
        );
      }).join("");
    }
  }
}
/* 頁尾彈窗 */
var modalLinks = document.querySelectorAll(".open_modal");
var infoModal = document.getElementById("infoModal");
var modalTitle = document.getElementById("modalTitle");
var modalBody = document.getElementById("modalBody");
var closeModal = document.getElementById("closeModal");

modalLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    modalTitle.textContent = link.dataset.title;
    modalBody.innerHTML = link.dataset.body;
    infoModal.classList.add("open");
  });
});

if (closeModal && infoModal) {
  closeModal.addEventListener("click", function () {
    infoModal.classList.remove("open");
  });

  infoModal.addEventListener("click", function (e) {
    if (e.target === infoModal) {
      infoModal.classList.remove("open");
    }
  });
}

