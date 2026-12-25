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

var login = document.getElementById("loginForm");
if (login) {
  login.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("loginEmail").value; // 欄位 id 若不同再改
    localStorage.setItem("isLogin", "true");
    localStorage.setItem("userEmail", email);
    alert("登入成功！");
    location.href = "Member.html";
  });
}

var register = document.getElementById("registerForm");
if (register) {
  register.addEventListener("submit", function (e) {
    e.preventDefault();

    var password = document.getElementById("regPassword").value;
    var confirmPwd = document.getElementById("regConfirm").value;

    if (password !== confirmPwd) {
      alert("兩次輸入的密碼不一樣，請重新確認！");
      return;
    }

    alert("註冊成功！請使用新帳號登入");
    location.href = "Login.html";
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

// 會員中心：沒登入就跳回登入頁，有登入就帶入帳號
var profEmail = document.getElementById("profEmail");
if (profEmail) {
  if (localStorage.getItem("isLogin") !== "true") {
    alert("請先登入");
    location.href = "Login.html";
  } else {
    profEmail.value = localStorage.getItem("userEmail") || "";
  }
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
