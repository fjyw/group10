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

    alert("訂單已送出！付款方式：" + payName[selected.value]);
    location.href = "order_complete.html";
  });
}