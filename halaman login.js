
const btnWarga = document.getElementById("btnWarga");
const btnPetugas = document.getElementById("btnPetugas");
const roleTitle = document.getElementById("roleTitle");
const registerForm = document.getElementById("registerForm");


let role = "warga";
btnWarga.classList.add("active");


btnWarga.addEventListener("click", () => {
    role = "warga";
    btnWarga.classList.add("active");
    btnPetugas.classList.remove("active");
    roleTitle.textContent = "Registrasi Warga";
});

btnPetugas.addEventListener("click", () => {
    role = "petugas";
    btnPetugas.classList.add("active");
    btnWarga.classList.remove("active");
    roleTitle.textContent = "Registrasi Petugas";
});


registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (!user || !pass) {
        alert("Username dan password wajib diisi");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("role", role);

    alert("Registrasi berhasil");

   
    if (role === "warga") {
        window.location.href = "dashboard.html";
    } else {
        window.location.href = "petugas.html";
    }
});
