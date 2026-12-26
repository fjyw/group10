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
    if (pwd.type == "password") {
      pwd.type = "text";
      showBtn.textContent = "隱藏";
    } else {
      pwd.type = "password";
      showBtn.textContent = "顯示";
    }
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

    // 讀取已經註冊的帳號
    var users = JSON.parse(localStorage.getItem("users") || "[]");
    var sameEmail = false;

    // 檢查信箱有沒有重複
    for (var i = 0; i < users.length; i++) {
      if (users[i].email == email) {
        sameEmail = true;
      }
    }

    if (sameEmail == true) {
      alert("這個信箱已註冊過");
      return;
    }

    // 新增帳號
    var newUser = {
      email: email,
      password: password
    };

    users.push(newUser);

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
    var loginOK = false;

    // 檢查帳號跟密碼
    for (var i = 0; i < users.length; i++) {
      if (users[i].email == email && users[i].password == password) {
        loginOK = true;
      }
    }

    if (loginOK == false) {
      alert("帳號或密碼錯誤，請先註冊");
      return;
    }

    localStorage.setItem("isLogin", "true");
    localStorage.setItem("userEmail", email);

    alert("登入成功！");
    location.href = "Member.html";
  });
}

// 會員頁面切換
var tabs = document.querySelectorAll(".tab");
var panels = document.querySelectorAll(".panel");

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function() {

    // 移除原本選取的東西
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.remove("active");
    }

    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.remove("active");
    }

    // 顯示目前選擇的
    this.classList.add("active");

    var target = document.getElementById(this.dataset.target);

    if (target) {
      target.classList.add("active");
    }
  });
}

// 會員中心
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
var orderHistoryEl = document.getElementById("orderHistory");

if (orderHistoryEl) {
  var list = JSON.parse(localStorage.getItem("orderHistory") || "[]");
  var historyText = "";

  if (list.length == 0) {
    historyText = "<tr><td colspan='5'>尚無消費紀錄</td></tr>";
  } else {

    for (var i = 0; i < list.length; i++) {
      historyText += "<tr>";
      historyText += "<td>" + list[i].orderId + "</td>";
      historyText += "<td>" + list[i].date + "</td>";
      historyText += "<td>" + list[i].itemsText + "</td>";
      historyText += "<td>$" + list[i].total + "</td>";
      historyText += "<td>已付款</td>";
      historyText += "</tr>";
    }
  }

  orderHistoryEl.innerHTML = historyText;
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