// Auth Guard
document.addEventListener("DOMContentLoaded", () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const userRole = localStorage.getItem("userRole");

    if (!isLoggedIn || userRole !== 'user') {
        window.location.href = "login.html";
        return;
    }

    // Set User Info
    const userName = localStorage.getItem("adminName") || "User";
    const userEmailStored = localStorage.getItem("userEmail") || "";
    document.getElementById("userName").textContent = userName;
    document.getElementById("userInitials").textContent = userName.charAt(0).toUpperCase();
    const emailEl = document.getElementById("userEmail");
    if (emailEl) emailEl.textContent = userEmailStored;

    // Start Clock
    setInterval(updateClock, 1000);
    updateClock();

    // Initial Load
    fetchBooks();
    fetchMyBookings();
    loadRandomQuote();
});

function updateClock() {
    const now = new Date();
    document.getElementById("clock").textContent = now.toLocaleTimeString('id-ID');
}

function logout() {
    document.getElementById("logoutModal").style.display = "flex";
}

function closeLogoutModal() {
    document.getElementById("logoutModal").style.display = "none";
}

function confirmLogout() {
    localStorage.clear();
    window.location.href = "login.html";
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    document.querySelectorAll('.menu li').forEach(li => li.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// Global Variables
let currentBooks = [];
let selectedBookId = null;

async function fetchBooks() {
    try {
        const res = await fetch("http://localhost:8000/books/");
        if (res.ok) {
            currentBooks = await res.json();
            renderBooks(currentBooks);
        }
    } catch (error) {
        console.error("Error fetching books:", error);
    }
}

async function handleSearch() {
    const query = document.getElementById("searchInput").value;
    const genre = document.getElementById("genreFilter").value;

    let url = "http://localhost:8000/books/";
    if (query) {
        url = `http://localhost:8000/search/books?q=${encodeURIComponent(query)}`;
    }

    try {
        const res = await fetch(url);
        if (res.ok) {
            let data = await res.json();
            let books = query ? data.results : data;
            if (genre) {
                // Backend might already filter genre if passed in URL, but let's filter client-side just in case
                books = books.filter(b => b.genre.some(g => g.toLowerCase() === genre.toLowerCase()));
            }
            renderBooks(books);
        }
    } catch (error) {
        console.error("Error searching books:", error);
    }
}

function renderBooks(books) {
    const grid = document.getElementById("bookGrid");
    grid.innerHTML = "";
    books.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";
        const isAvailable = book.stok > 0;
        
        card.innerHTML = `
            <div class="book-cover" style="padding: 0; overflow: hidden;">
                <img src="${book.cover_image || 'img/books.jpg'}" alt="Cover ${book.judul}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='img/books.jpg'">
            </div>
            <div class="book-info">
                <h4>${book.judul}</h4>
                <p class="author"><i class="fas fa-user-edit"></i> ${book.penulis}</p>
                <p class="genre"><i class="fas fa-tags"></i> ${Array.isArray(book.genre) ? book.genre.join(', ') : book.genre}</p>
                <p class="stock">Stok: <span class="${isAvailable ? 'text-success' : 'text-danger'}">${book.stok}</span></p>
                <button class="btn-book" ${!isAvailable ? 'disabled' : ''} onclick="openBookingModal('${book.id}', '${book.judul.replace(/'/g, "\\'")}')">
                    <i class="fas fa-bookmark"></i> Booking
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openBookingModal(bookId, title) {
    selectedBookId = bookId;
    document.getElementById("modalBookTitle").textContent = title;
    document.getElementById("bookingModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
    selectedBookId = null;
}

async function confirmBooking() {
    if (!selectedBookId) return;

    const userId = localStorage.getItem("userId");
    const userEmail = localStorage.getItem("userEmail");
    const userName = localStorage.getItem("adminName"); 

    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);
    const tglPinjam = today.toISOString().split("T")[0];
    const tglKembali = nextWeek.toISOString().split("T")[0];

    try {
        const res = await fetch("http://localhost:8000/bookings/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-user-id": userId,
                "x-user-email": userEmail,
                "x-user-nama": userName
            },
            body: JSON.stringify({ 
                book_id: selectedBookId, 
                tanggal_pinjam: tglPinjam,
                tanggal_kembali: tglKembali,
                catatan: "" 
            })
        });

        if (res.ok) {
            alert("Booking berhasil!");
            closeModal();
            fetchBooks();
            fetchMyBookings();
        } else {
            const data = await res.json();
            alert("Gagal booking: " + (data.detail || "Error"));
            closeModal();
        }
    } catch (error) {
        console.error("Booking error:", error);
        alert("Terjadi kesalahan.");
    }
}

async function fetchMyBookings() {
    const userId = localStorage.getItem("userId");
    try {
        const res = await fetch("http://localhost:8000/bookings/my", {
            headers: {
                "x-user-id": userId
            }
        });

        if (res.ok) {
            const bookings = await res.json();
            renderBookings(bookings);
        }
    } catch (error) {
        console.error("Error fetching bookings:", error);
    }
}

function renderBookings(bookings) {
    const tbody = document.getElementById("bookingTableBody");
    tbody.innerHTML = "";
    bookings.forEach(b => {
        let statusClass = "badge-pending";
        if (b.status === "confirmed") statusClass = "badge-approved";
        if (b.status === "rejected") statusClass = "badge-rejected";

        let statusText = b.status;
        if (b.status === "pending") statusText = "Menunggu";
        if (b.status === "confirmed") statusText = "Konfirmasi";
        if (b.status === "rejected") statusText = "Ditolak";

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${b.book_judul || "Buku ID: " + b.book_id}</td>
            <td>${b.tanggal_booking}</td>
            <td><span class="badge ${statusClass}">${statusText}</span></td>
            <td>${b.pesan_admin || '-'}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Random Quotes Generator for Literacy Corner
const quotes = [
    { text: "Membaca adalah alat paling mendasar untuk menjalani kehidupan yang tenang dan bermakna.", author: "Mortimer J. Adler" },
    { text: "Buku adalah cermin: Anda hanya melihat di dalamnya apa yang sudah Anda miliki di dalam diri Anda.", author: "Carlos Ruiz Zafón" },
    { text: "Membaca semua buku yang baik seperti percakapan dengan orang-orang terbaik dari abad-abad yang lalu.", author: "René Descartes" },
    { text: "Aku selalu membayangkan bahwa Surga adalah semacam perpustakaan.", author: "Jorge Luis Borges" },
    { text: "Ada lebih banyak harta karun di dalam buku daripada di semua jarahan bajak laut di Pulau Harta Karun.", author: "Walt Disney" },
    { text: "Membaca membuat imajinasimu terbang bebas mencari kebenaran dan kedamaian.", author: "Anonim" },
    { text: "Membaca tanpa merenungkan adalah seperti makan tanpa mencerna.", author: "Edmund Burke" }
];

function loadRandomQuote() {
    const quoteTextEl = document.getElementById("random-quote");
    const quoteAuthorEl = document.getElementById("random-author");
    if (quoteTextEl && quoteAuthorEl) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteTextEl.textContent = `"${quotes[randomIndex].text}"`;
        quoteAuthorEl.textContent = `— ${quotes[randomIndex].author}`;
    }
}
