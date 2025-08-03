function loginOPD(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.toLowerCase();
    const password = document.getElementById("password").value;

    const validAccounts = {
        "dinaspendidikan": "123456",
        "kominfo": "admin123",
        "dinas-kesehatan": "123456",
        // Tambahkan semua OPD lainnya di sini
    };

    if (validAccounts[username] && validAccounts[username] === password) {
        localStorage.setItem("opdLogin", username);
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("login-error").textContent = "Login gagal. Periksa kembali.";
    }
}

function checkLoginAccess() {
    const loggedIn = localStorage.getItem("opdLogin");
    if (!loggedIn) {
        alert("Silakan login terlebih dahulu.");
        window.location.href = "login.html";
    }
}

function logoutOPD() {
    localStorage.removeItem("opdLogin");
    window.location.href = "index.html";
}
