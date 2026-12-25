var search = document.getElementById("searchForm");
if (search) {
  search.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("搜尋功能開發中");
  });
}

var showBtn = document.getElementById("togglePwdBtn");
var pwd = document.getElementById("loginPassword");

if (showBtn && pwd) {
  showBtn.addEventListener("click", function () {
    if (pwd.type == "password") {
      pwd.type = "text";
      showBtn.textContent = "隱藏";
    } else {
      pwd.type = "password";
      showBtn.textContent = "顯示";
    }
  });
}

var forgotPwd = document.getElementById("forgotPwd");
if (forgotPwd) {
  forgotPwd.addEventListener("click", function (e) {
    e.preventDefault();
    alert("請聯繫客服協助重設密碼");
  });
}

// 1. 註冊：存帳號密碼
var register = document.getElementById("registerForm");
if (register) {
  register.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("regEmail").value.trim();
    var pwd = document.getElementById("regPassword").value;
    var confirmPwd = document.getElementById("regConfirm").value;
    if (pwd !== confirmPwd) return alert("兩次密碼不一樣");

    var users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some(function (u) { return u.email === email; })) {
      return alert("這個信箱已註冊過");
    }
    users.push({ email: email, password: pwd });
    localStorage.setItem("users", JSON.stringify(users));
    alert("註冊成功");
    location.href = "Login.html";
  });
}

// 2. 登入：有註冊才給進
var login = document.getElementById("loginForm");
if (login) {
  login.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("loginEmail").value.trim();
    var pwd = document.getElementById("loginPassword").value;
    var users = JSON.parse(localStorage.getItem("users") || "[]");
    var ok = users.some(function (u) { return u.email === email && u.password === pwd; });
    if (!ok) return alert("帳號或密碼錯誤，請先註冊");

    localStorage.setItem("isLogin", "true");
    localStorage.setItem("userEmail", email);
    alert("登入成功！");
    location.href = "Member.html";
  });
}

var tabs = document.querySelectorAll(".tab");
var panels = document.querySelectorAll(".panel");

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    tabs.forEach(function (item) {
      item.classList.remove("active");
    });

    panels.forEach(function (panel) {
      panel.classList.remove("active");
    });

    tab.classList.add("active");
    document.getElementById(tab.dataset.target).classList.add("active");
  });
});

// 會員中心
var profEmail = document.getElementById("profEmail");
if (profEmail) {
  if (localStorage.getItem("isLogin") !== "true") {
    alert("請先登入");
    location.href = "Login.html";
  } else {
    profEmail.value = localStorage.getItem("userEmail") || "";
  }
}

// 3. 會員中心：顯示歷史消費紀錄
var orderHistoryEl = document.getElementById("orderHistory");
if (orderHistoryEl) {
  var list = JSON.parse(localStorage.getItem("orderHistory") || "[]");
  orderHistoryEl.innerHTML = list.length
    ? list.map(function (o) {
        return "<tr><td>" + o.orderId + "</td><td>" + o.date + "</td><td>" + o.itemsText + "</td><td>$" + o.total + "</td><td>已付款</td></tr>";
      }).join("")
    : "<tr><td colspan='5'>尚無消費紀錄</td></tr>";
}

var logout = document.querySelector(".logout");
if (logout) {
  logout.addEventListener("click", function (e) {
    e.preventDefault();
    localStorage.removeItem("isLogin");
    localStorage.removeItem("userEmail");
    alert("已成功登出！");
    location.href = "Login.html";
  });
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
