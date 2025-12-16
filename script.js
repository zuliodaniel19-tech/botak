function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "123") {
    localStorage.setItem("login", "true");
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("content").classList.remove("hidden");
  } else {
    alert("Username atau password salah!");
  }
}

function checkLogin() {
  if (localStorage.getItem("login") === "true") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("content").classList.remove("hidden");
  }
}

function logout() {
  localStorage.removeItem("login");
  location.reload();
}
