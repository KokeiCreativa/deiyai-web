document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const user = document.getElementById('username').value.toLowerCase();
    const pass = document.getElementById('password').value;

    // Simulasi login sederhana
    if (user === 'dinas-pendidikan' && pass === 'pendidikan123') {
        window.location.href = 'opd/dinas-pendidikan.html';
    } else if (user === 'dinas-kesehatan' && pass === 'kesehatan123') {
        window.location.href = 'opd/dinas-kesehatan.html';
    } else {
        document.getElementById('loginMessage').innerText = 'Login gagal. Coba lagi.';
    }
});
