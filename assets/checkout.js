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

// 顯示收件資料
if (orderInfo != null) {
  var userName = document.getElementById("userName");
  var userPhone = document.getElementById("userPhone");
  var userAddress = document.getElementById("userAddress");

  if (userName) {
    userName.textContent = orderInfo.recipient;
  }

  if (userPhone) {
    userPhone.textContent = orderInfo.phone;
  }

  if (userAddress) {
    if (orderInfo.delivery == "store") {
      userAddress.textContent = "門市自取";
    } else {
      userAddress.textContent = orderInfo.address;
    }
  }
}

// 計算商品金額
var subTotal = 0;

for (var i = 0; i < cart.length; i++) {
  subTotal = subTotal + cart[i].price * cart[i].quantity;
}

// 計算運費
var shipFee = 120;

if (subTotal >= 1000 || subTotal == 0) {
  shipFee = 0;
}

var finalTotal = subTotal + shipFee;

// 顯示金額
var subTotalEl = document.getElementById("subTotal");
var shipFeeEl = document.getElementById("shipFee");
var finalTotalEl = document.getElementById("finalTotal");

if (subTotalEl) {
  subTotalEl.textContent = "$" + subTotal;
}

if (shipFeeEl) {
  shipFeeEl.textContent = "$" + shipFee;
}

if (finalTotalEl) {
  finalTotalEl.textContent = "$" + finalTotal;
}

// 送出訂單
var checkout = document.getElementById("checkoutForm");

if (checkout) {
  checkout.addEventListener("submit", function(e) {
    e.preventDefault();

    var selected = document.querySelector('input[name="payMethod"]:checked');

    if (selected == null) {
      alert("請選擇付款方式！");
      return;
    }

    // 判斷付款方式
    var payText = "";

    if (selected.value == "card") {
      payText = "信用卡線上刷卡";
    } else if (selected.value == "linepay") {
      payText = "LINE Pay";
    } else if (selected.value == "atm") {
      payText = "ATM 轉帳 / 超商代碼繳費";
    } else {
      payText = selected.value;
    }

    // 建立訂單
    var lastOrder = {
      orderId: "ORD" + Date.now(),
      orderDate: new Date().toLocaleDateString(),
      payMethod: payText,
      orderInfo: orderInfo,
      items: cart,
      total: finalTotal
    };

    localStorage.setItem("lastOrder", JSON.stringify(lastOrder));

    // 儲存消費紀錄
    var history = JSON.parse(localStorage.getItem("orderHistory") || "[]");

    history.push({
      orderId: lastOrder.orderId,
      date: new Date().toLocaleDateString(),
      itemsText: "甜點訂單",
      total: finalTotal
    });

    localStorage.setItem("orderHistory", JSON.stringify(history));

    alert("訂單已送出！付款方式：" + payText);
    location.href = "Order_complete.html";
  });
}

// 訂單成立頁面
var orderIdEl = document.getElementById("orderId");

if (orderIdEl) {
  var lastOrder = JSON.parse(localStorage.getItem("lastOrder") || "null");

  if (lastOrder != null) {

    orderIdEl.textContent = lastOrder.orderId;

    var orderDateEl = document.getElementById("orderDate");
    var payTypeEl = document.getElementById("payType");
    var buyerNameEl = document.getElementById("buyerName");
    var orderTotalEl = document.getElementById("orderTotal");

    if (orderDateEl) {
      orderDateEl.textContent = lastOrder.orderDate;
    }

    if (payTypeEl) {
      payTypeEl.textContent = lastOrder.payMethod;
    }

    if (buyerNameEl) {
      buyerNameEl.textContent = lastOrder.orderInfo.recipient;
    }

    if (orderTotalEl) {
      orderTotalEl.textContent = "$" + lastOrder.total;
    }

    // 顯示訂單商品
    var tbody = document.getElementById("orderItemList");

    if (tbody) {
      var rows = "";

      for (var i = 0; i < lastOrder.items.length; i++) {
        var item = lastOrder.items[i];
        var subtotal = item.price * item.quantity;

        rows += "<tr>";
        rows += "<td>" + item.name + "</td>";
        rows += "<td>" + item.size + "</td>";
        rows += "<td>" + item.quantity + "</td>";
        rows += "<td>$" + subtotal + "</td>";
        rows += "</tr>";
      }

      tbody.innerHTML = rows;
    }
  }
}

// 頁尾彈窗
var modalLinks = document.querySelectorAll(".open_modal");
var infoModal = document.getElementById("infoModal");
var modalTitle = document.getElementById("modalTitle");
var modalBody = document.getElementById("modalBody");
var closeModal = document.getElementById("closeModal");

for (var i = 0; i < modalLinks.length; i++) {
  modalLinks[i].addEventListener("click", function(e) {
    e.preventDefault();

    if (modalTitle) {
      modalTitle.textContent = this.dataset.title;
    }

    if (modalBody) {
      modalBody.innerHTML = this.dataset.body;
    }

    if (infoModal) {
      infoModal.classList.add("open");
    }
  });
}

if (closeModal && infoModal) {
  closeModal.addEventListener("click", function() {
    infoModal.classList.remove("open");
  });

  infoModal.addEventListener("click", function(e) {
    if (e.target == infoModal) {
      infoModal.classList.remove("open");
    }
  });
}