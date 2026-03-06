// Function to update total price based on package and extra pax
function calculateTotal() {
    const packageSelect = document.getElementById('package');
    const basePrice = parseInt(packageSelect.value);
    const extraPaxCount = parseInt(document.getElementById('extraPax').value) || 0;
    
    const total = basePrice + (extraPaxCount * 20);
    document.getElementById('totalDisplay').innerText = "RM " + total + ".00";
    
    return {
        pkgName: packageSelect.options[packageSelect.selectedIndex].text,
        pkgTotal: "RM " + total + ".00"
    };
}

// Function to logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = "index.html";
}

document.addEventListener('DOMContentLoaded', function() {
    // 1. Check Login Session
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if(!user) {
        alert("Session not found. Please register first.");
        window.location.href = "register.html";
        return;
    }

    // 2. Display Welcome Message
    document.getElementById('welcomeMsg').innerText = "Welcome, " + user.name + "!";

    // 3. Handle Form Submission
    const bookingForm = document.getElementById('bookingForm');
    bookingForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const priceData = calculateTotal();
        const date = document.getElementById('bookingDate').value;

        // Data booking yang mengandungi Email pemilik
        const newBooking = {
            ownerEmail: user.email,
            package: priceData.pkgName,
            date: date,
            total: priceData.pkgTotal,
            status: "Confirmed"
        };

        // Simpan ke LocalStorage
        let allBookings = JSON.parse(localStorage.getItem('rayaBookings')) || [];
        allBookings.push(newBooking);
        localStorage.setItem('rayaBookings', JSON.stringify(allBookings));

        alert("Reservation Confirmed! Thank you.");
        displayHistory();
    });

    displayHistory();
});

// Function to display history based on the logged-in user
function displayHistory() {
    const tableBody = document.getElementById('historyBody');
    if(!tableBody) return;

    const user = JSON.parse(localStorage.getItem('currentUser'));
    let allBookings = JSON.parse(localStorage.getItem('rayaBookings')) || [];

    // Tapis (Filter) hanya booking milik email yang sedang login
    const myBookings = allBookings.filter(item => item.ownerEmail === user.email);

    tableBody.innerHTML = myBookings.length > 0 ? 
        myBookings.map(item => `
            <tr>
                <td>${item.package}</td>
                <td>${item.date}</td>
                <td>${item.total}</td>
                <td style="color:green; font-weight:bold;">${item.status}</td>
            </tr>
        `).join('') : 
        `<tr><td colspan="4" style="text-align:center;">No bookings found.</td></tr>`;
}