document.getElementById('regForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value; // TAMBAH INI

    // Simpan objek user (Nama + Email)
    const userData = { name: name, email: email };
    localStorage.setItem('currentUser', JSON.stringify(userData));

    alert("Registration successful!");
    window.location.href = "booking.html";
});