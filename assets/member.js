// 搜尋
var search = document.getElementById("searchForm");
if (search) {
  search.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("搜尋功能開發中");
  });
}

// 顯示或隱藏密碼
var showBtn = document.getElementById("togglePwdBtn");
var pwd = document.getElementById("loginPassword");
if (showBtn && pwd) {
  showBtn.addEventListener("click", function() {
    pwd.type = pwd.type == "password" ? "text" : "password";
    showBtn.textContent = pwd.type == "password" ? "顯示" : "隱藏";
  });
}

// 忘記密碼
var forgotPwd = document.getElementById("forgotPwd");
if (forgotPwd) {
  forgotPwd.addEventListener("click", function(e) {
    e.preventDefault();
    alert("請聯繫客服協助重設密碼");
  });
}

// 註冊帳號
var register = document.getElementById("registerForm");
if (register) {
  register.addEventListener("submit", function(e) {
    e.preventDefault();

    var email = document.getElementById("regEmail").value;
    var password = document.getElementById("regPassword").value;
    var confirmPwd = document.getElementById("regConfirm").value;

    if (password != confirmPwd) {
      alert("兩次密碼不一樣");
      return;
    }

    var users = JSON.parse(localStorage.getItem("users") || "[]");
    for (var i = 0; i < users.length; i++) {
      if (users[i].email == email) {
        alert("這個信箱已註冊過");
        return;
      }
    }

    users.push({ email: email, password: password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("註冊成功");
    location.href = "Login.html";
  });
}

// 登入帳號
var login = document.getElementById("loginForm");
if (login) {
  login.addEventListener("submit", function(e) {
    e.preventDefault();

    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;
    var users = JSON.parse(localStorage.getItem("users") || "[]");

    for (var i = 0; i < users.length; i++) {
      if (users[i].email == email && users[i].password == password) {
        localStorage.setItem("isLogin", "true");
        localStorage.setItem("userEmail", email);
        alert("登入成功！");
        location.href = "Member.html";
        return;
      }
    }

    alert("帳號或密碼錯誤，請先註冊");
  });
}

// 會員頁切換
var tabs = document.querySelectorAll(".tab");
var panels = document.querySelectorAll(".panel");
for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function() {
    for (var j = 0; j < tabs.length; j++) tabs[j].classList.remove("active");
    for (var j = 0; j < panels.length; j++) panels[j].classList.remove("active");

    this.classList.add("active");
    document.getElementById(this.dataset.target).classList.add("active");
  });
}

// 會員中心登入檢查
var profEmail = document.getElementById("profEmail");
if (profEmail) {
  if (localStorage.getItem("isLogin") != "true") {
    alert("請先登入");
    location.href = "Login.html";
  } else {
    profEmail.value = localStorage.getItem("userEmail");
  }
}

// 顯示消費紀錄
var orderHistory = document.getElementById("orderHistory");
if (orderHistory) {
  var list = JSON.parse(localStorage.getItem("orderHistory") || "[]");
  var rows = "";

  if (list.length == 0) {
    rows = "<tr><td colspan='5'>尚無消費紀錄</td></tr>";
  } else {
    for (var i = 0; i < list.length; i++) {
      rows += "<tr><td>" + list[i].orderId + "</td><td>" + list[i].date + "</td><td>" + list[i].itemsText + "</td><td>$" + list[i].total + "</td><td>已付款</td></tr>";
    }
  }
  orderHistory.innerHTML = rows;
}

// 登出
var logout = document.querySelector(".logout");
if (logout) {
  logout.addEventListener("click", function(e) {
    e.preventDefault();
    localStorage.removeItem("isLogin");
    localStorage.removeItem("userEmail");
    alert("已成功登出！");
    location.href = "Login.html";
  });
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
