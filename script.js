/* =========================
FILE : script.js
========================= */

// Tombol Home
function welcomeMessage(){
    alert("Selamat datang di MyCafe!");
}

// Form Kontak
function kirimPesan(){

    let nama = document.getElementById("nama").value;

    alert("Terima kasih " + nama + ", pesan berhasil dikirim!");
}