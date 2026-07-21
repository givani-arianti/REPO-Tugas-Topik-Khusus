const API = "http://localhost:8000";

// ============================================================
// UPLOAD COVER GAMBAR — Konversi ke Base64
// ============================================================
function handleCoverUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Cek ukuran maksimal 2MB
  if (file.size > 2 * 1024 * 1024) {
    alert("Ukuran gambar terlalu besar! Maksimal 2MB.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64 = e.target.result;
    // Simpan ke hidden input
    document.getElementById("b-cover").value = base64;
    // Tampilkan preview
    const previewImg = document.getElementById("preview-img");
    const uploadPreview = document.getElementById("upload-preview");
    previewImg.src = base64;
    previewImg.style.display = "block";
    uploadPreview.style.display = "none";
  };
  reader.readAsDataURL(file);
}

function resetCoverUpload() {
  document.getElementById("b-cover").value = "";
  document.getElementById("b-cover-file").value = "";
  const previewImg = document.getElementById("preview-img");
  const uploadPreview = document.getElementById("upload-preview");
  if (previewImg) { previewImg.style.display = "none"; previewImg.src = ""; }
  if (uploadPreview) uploadPreview.style.display = "flex";
}

// ============================================================
// GENRE DROPDOWN — Multi-select dengan Checkbox
// ============================================================
function toggleGenreDropdown() {
  const options = document.getElementById("genre-options");
  const chevron = document.getElementById("genre-chevron");
  const isOpen = options.classList.contains("open");
  options.classList.toggle("open");
  chevron.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
}

function updateGenreDisplay() {
  const checkboxes = document.querySelectorAll("#genre-options input[type=checkbox]:checked");
  const selected = Array.from(checkboxes).map(cb => cb.value);
  const display = document.getElementById("genre-display");
  const hiddenInput = document.getElementById("b-genre");

  if (selected.length === 0) {
    display.textContent = "— Pilih Genre —";
    display.style.color = "#94a3b8";
    hiddenInput.value = "";
  } else {
    display.textContent = selected.join(", ");
    display.style.color = "#1e293b";
    hiddenInput.value = selected.join(",");
  }
}

// Tutup dropdown genre jika klik di luar
document.addEventListener("click", function(e) {
  const dropdown = document.getElementById("genre-dropdown");
  if (dropdown && !dropdown.contains(e.target)) {
    const options = document.getElementById("genre-options");
    const chevron = document.getElementById("genre-chevron");
    if (options && options.classList.contains("open")) {
      options.classList.remove("open");
      if (chevron) chevron.style.transform = "rotate(0deg)";
    }
  }
});

// ============================================================
// AUTH GUARD — Redirect ke login jika belum login
// ============================================================
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

// ============================================================
// TOPBAR — Clock & User Info
// ============================================================
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const date = now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const el = document.getElementById("clock");
  if (el) el.textContent = `${date}  •  ${time}`;
}
setInterval(updateClock, 1000);
updateClock();

// Tampilkan nama user
const adminName = localStorage.getItem("adminName") || "Administrator";
const nameEl = document.getElementById("user-name");
const initEl = document.getElementById("user-initials");
if (nameEl) nameEl.textContent = adminName;
if (initEl) initEl.textContent = adminName.charAt(0).toUpperCase();

function handleLogout() {
  document.getElementById('logout-modal').style.display = 'flex';
}

function closeLogoutModal() {
  document.getElementById('logout-modal').style.display = 'none';
}

function confirmLogout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("adminName");
  window.location.href = "login.html";
}

// ============================================================
// NAVIGASI SECTION
// ============================================================
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  const navEl = document.getElementById("nav-" + id);
  if (navEl) navEl.classList.add("active");

  if (id === "buku") loadBuku();
  if (id === "anggota") loadAnggota();
  if (id === "peminjaman") loadPeminjaman();
  if (id === "booking") loadBookings();
}

// ============================================================
// HELPER
// ============================================================
function showAlert(elId, msg, type = "success") {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = msg;
  el.className = `alert alert-${type}`;
  el.style.display = "block";
  setTimeout(() => el.style.display = "none", 4000);
}

function formatDate(str) {
  if (!str) return "-";
  const d = new Date(str);
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

// ============================================================
// BUKU
// ============================================================
let allBukuData = [];
let currentPageBuku = 1;
const itemsPerPage = 10;
let editingBookId = null;

async function loadBuku() {
  try {
    const res = await fetch(`${API}/books/`);
    allBukuData = await res.json();
    updateBukuStats();
    renderBukuPage(1);
  } catch (e) {
    console.error("Gagal load buku", e);
  }
}

function updateBukuStats() {
  const total = allBukuData.length;
  const tersedia = allBukuData.filter(b => b.stok > 0).length;
  const habis = total - tersedia;
  const el1 = document.getElementById("stat-total-buku");
  const el2 = document.getElementById("stat-stok-ada");
  const el3 = document.getElementById("stat-stok-habis");
  if (el1) el1.textContent = total;
  if (el2) el2.textContent = tersedia;
  if (el3) el3.textContent = habis;
  const countEl = document.getElementById("count-buku");
  if (countEl) countEl.textContent = `${total} buku`;
}

function renderBukuPage(page) {
  currentPageBuku = page;
  const tbody = document.getElementById("buku-table");
  tbody.innerHTML = "";

  const start = (page - 1) * itemsPerPage;
  const items = allBukuData.slice(start, start + itemsPerPage);

  if (items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div class="empty-icon"></div><p>Belum ada data buku. Silakan tambahkan buku pertama!</p></div></td></tr>`;
    renderPaginationBuku();
    return;
  }

  items.forEach((b, i) => {
    const no = start + i + 1;
    const genreText = Array.isArray(b.genre) ? b.genre.map(g =>
      `<span class="badge badge-blue" style="margin-right:3px;">${g}</span>`).join("") : b.genre;
    tbody.innerHTML += `
      <tr>
        <td class="td-muted" style="font-size:0.8rem;">${no}</td>
        <td>
          <div class="td-title">${b.judul}</div>
          <div class="td-muted" style="font-size:0.78rem;margin-top:2px;">${b.penulis}</div>
        </td>
        <td>${genreText}</td>
        <td class="td-muted">${b.tahun_terbit || "-"}</td>
        <td>
          <span class="badge ${b.stok > 0 ? 'badge-success' : 'badge-danger'}">
            ${b.stok > 0 ? ` ${b.stok} tersedia` : ' Habis'}
          </span>
        </td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editBuku('${b.id}')"><i class="fas fa-edit"></i> Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteBuku('${b.id}')"><i class="fas fa-trash"></i> Hapus</button>
        </td>
      </tr>`;
  });

  renderPaginationBuku();
}

function renderPaginationBuku() {
  const totalPages = Math.ceil(allBukuData.length / itemsPerPage);
  const container = document.getElementById("pagination-buku");
  if (!container) return;

  if (totalPages <= 1) { container.innerHTML = ""; return; }

  let html = `<div style="display:flex;align-items:center;gap:6px;">`;
  html += `<button onclick="renderBukuPage(${currentPageBuku - 1})" ${currentPageBuku === 1 ? "disabled" : ""}
    style="width:34px;height:34px;border-radius:50%;border:1.5px solid ${currentPageBuku===1?'#e2e8f0':'#e2e8f0'};
    background:${currentPageBuku===1?'#f8fafc':'#fff'};color:${currentPageBuku===1?'#cbd5e1':'#1e293b'};
    cursor:${currentPageBuku===1?'not-allowed':'pointer'};font-size:14px;
    display:flex;align-items:center;justify-content:center;">&#8592;</button>`;

  for (let i = 1; i <= totalPages; i++) {
    const active = i === currentPageBuku;
    html += `<button onclick="renderBukuPage(${i})"
      style="width:34px;height:34px;border-radius:50%;
      border:${active?'none':'1.5px solid #e2e8f0'};
      background:${active?'#e94560':'#fff'};color:${active?'#fff':'#1e293b'};
      font-weight:${active?'700':'400'};cursor:pointer;font-size:13px;
      display:flex;align-items:center;justify-content:center;
      box-shadow:${active?'0 4px 12px rgba(233,69,96,0.3)':'none'};
      transition:all 0.2s;">${i}</button>`;
  }

  html += `<button onclick="renderBukuPage(${currentPageBuku + 1})" ${currentPageBuku === totalPages ? "disabled" : ""}
    style="width:34px;height:34px;border-radius:50%;border:1.5px solid ${currentPageBuku===totalPages?'#e2e8f0':'#e2e8f0'};
    background:${currentPageBuku===totalPages?'#f8fafc':'#fff'};color:${currentPageBuku===totalPages?'#cbd5e1':'#1e293b'};
    cursor:${currentPageBuku===totalPages?'not-allowed':'pointer'};font-size:14px;
    display:flex;align-items:center;justify-content:center;">&#8594;</button>`;
  html += `</div>`;
  container.innerHTML = html;
}

async function tambahBuku() {
  const payload = {
    judul: document.getElementById("b-judul").value,
    penulis: document.getElementById("b-penulis").value,
    genre: document.getElementById("b-genre").value.split(",").map(g => g.trim()),
    tahun_terbit: parseInt(document.getElementById("b-tahun").value),
    stok: parseInt(document.getElementById("b-stok").value),
    deskripsi: document.getElementById("b-deskripsi").value,
    cover_image: document.getElementById("b-cover").value
  };

  const method = editingBookId ? "PUT" : "POST";
  const url = editingBookId ? `${API}/books/${editingBookId}` : `${API}/books/`;

  const res = await fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    showAlert("alert-buku", editingBookId ? " Buku berhasil diupdate!" : " Buku berhasil ditambahkan ke koleksi!");
    resetBukuForm();
    // Reset genre dropdown
    document.querySelectorAll("#genre-options input[type=checkbox]").forEach(cb => cb.checked = false);
    updateGenreDisplay();
    resetCoverUpload();
    loadBuku();
  } else {
    showAlert("alert-buku", " Gagal memproses buku. Cek kembali data Anda.", "error");
  }
}

function resetBukuForm() {
  document.getElementById("form-buku").reset();
  document.querySelectorAll("#genre-options input[type=checkbox]").forEach(cb => cb.checked = false);
  updateGenreDisplay();
  resetCoverUpload();
  editingBookId = null;
  document.getElementById("btn-submit-buku").innerHTML = " Simpan Buku";
}

function editBuku(id) {
  try {
    const book = allBukuData.find(b => b.id === id);
    if (!book) {
      alert("Error: Data buku tidak ditemukan di memori! ID: " + id);
      return;
    }

  editingBookId = id;
  document.getElementById("b-judul").value = book.judul || "";
  document.getElementById("b-penulis").value = book.penulis || "";
  document.getElementById("b-tahun").value = book.tahun_terbit || "";
  document.getElementById("b-stok").value = book.stok || 0;
  document.getElementById("b-deskripsi").value = book.deskripsi || "";
  
  // Set cover
  document.getElementById("b-cover").value = book.cover_image || "";
  const preview = document.getElementById("preview-img");
  const placeholder = document.getElementById("upload-preview");
  if (book.cover_image) {
    preview.src = book.cover_image;
    preview.style.display = "block";
    placeholder.style.display = "none";
  } else {
    preview.style.display = "none";
    placeholder.style.display = "flex";
  }

  // Set genres
  document.querySelectorAll("#genre-options input[type=checkbox]").forEach(cb => {
    if (book.genre && book.genre.includes(cb.value)) {
      cb.checked = true;
    } else {
      cb.checked = false;
    }
  });
  updateGenreDisplay();

    document.getElementById("btn-submit-buku").innerHTML = "<i class='fas fa-save'></i> Update Buku";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    alert("Terjadi kesalahan saat membuka form edit: " + err.message);
  }
}

async function deleteBuku(id) {
  if (!confirm("Yakin ingin menghapus buku ini dari koleksi?")) return;
  await fetch(`${API}/books/${id}`, { method: "DELETE" });
  showAlert("alert-buku", "️ Buku berhasil dihapus dari koleksi.");
  loadBuku();
}

async function carieBuku() {
  const q = document.getElementById("search-q").value;
  const genre = document.getElementById("search-genre").value;
  let url = `${API}/search/books?q=${encodeURIComponent(q)}`;
  if (genre) url += `&genre=${encodeURIComponent(genre)}`;
  const res = await fetch(url);
  const data = await res.json();
  allBukuData = data.results || [];
  const countEl = document.getElementById("count-buku");
  if (countEl) countEl.textContent = `${allBukuData.length} hasil`;
  renderBukuPage(1);
}

// ============================================================
// ANGGOTA
// ============================================================
async function loadAnggota() {
  try {
    const res = await fetch(`${API}/members/`);
    const data = await res.json();
    const tbody = document.getElementById("anggota-table");
    const countEl = document.getElementById("count-anggota");
    if (countEl) countEl.textContent = `${data.length} anggota`;
    tbody.innerHTML = "";

    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">👥</div><p>Belum ada anggota terdaftar.</p></div></td></tr>`;
      return;
    }

    data.forEach((m, i) => {
      tbody.innerHTML += `
        <tr>
          <td class="td-muted" style="font-size:0.8rem;">${i + 1}</td>
          <td>
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:34px;height:34px;background:linear-gradient(135deg,#e94560,#f7971e);border-radius:50%;
                display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:0.85rem;flex-shrink:0;">
                ${m.nama.charAt(0).toUpperCase()}
              </div>
              <span class="td-title">${m.nama}</span>
            </div>
          </td>
          <td class="td-muted">${m.email}</td>
          <td class="td-muted">${m.no_hp}</td>
          <td class="td-muted">${formatDate(m.tanggal_daftar)}</td>
          <td>
            <span class="badge ${m.status === 'aktif' ? 'badge-success' : 'badge-danger'}">
              ${m.status === 'aktif' ? ' Aktif' : ' ' + m.status}
            </span>
          </td>
          <td>
            <button class="btn btn-danger btn-sm" onclick="deleteAnggota('${m.id}')"> Hapus</button>
          </td>
        </tr>`;
    });
  } catch (e) {
    console.error("Gagal load anggota", e);
  }
}

async function tambahAnggota() {
  const payload = {
    nama: document.getElementById("m-nama").value,
    email: document.getElementById("m-email").value,
    no_hp: document.getElementById("m-nohp").value,
  };

  const res = await fetch(`${API}/members/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    showAlert("alert-anggota", " Anggota berhasil didaftarkan!");
    document.getElementById("form-anggota").reset();
    loadAnggota();
  } else {
    showAlert("alert-anggota", " Gagal mendaftarkan anggota.", "error");
  }
}

async function deleteAnggota(id) {
  if (!confirm("Yakin ingin menghapus anggota ini?")) return;
  await fetch(`${API}/members/${id}`, { method: "DELETE" });
  showAlert("alert-anggota", "️ Anggota berhasil dihapus.");
  loadAnggota();
}

// ============================================================
// PEMINJAMAN
// ============================================================
let globalConfirmedUsers = [];

async function loadDropdowns() {
  try {
    const [resMem, resBk, resConf] = await Promise.all([
      fetch(`${API}/members/`),
      fetch(`${API}/books/`),
      fetch(`${API}/bookings/confirmed-users`)
    ]);
    const members = await resMem.json();
    const books   = await resBk.json();
    const confirmedUsers = await resConf.json();
    
    globalConfirmedUsers = confirmedUsers;

    const selMem = document.getElementById("l-member");
    selMem.innerHTML = '<option value="">— Pilih Anggota —</option>';
    
    // Group: Anggota Terdaftar
    const optgroupMem = document.createElement("optgroup");
    optgroupMem.label = "Anggota Terdaftar";
    members.forEach(m => {
      optgroupMem.innerHTML += `<option value="${m.id}">${m.nama} (${m.email})</option>`;
    });
    selMem.appendChild(optgroupMem);
    
    // Group: User Booking
    const optgroupConf = document.createElement("optgroup");
    optgroupConf.label = "User Booking (Terkonfirmasi)";
    confirmedUsers.forEach(u => {
      // Cek agar tidak duplikat dengan anggota terdaftar jika emailnya sama
      if (!members.find(m => m.email === u.email)) {
        optgroupConf.innerHTML += `<option value="${u.id}">${u.nama} (${u.email})</option>`;
      }
    });
    selMem.appendChild(optgroupConf);

    // Populate Datalist for Manajemen Anggota
    const dataList = document.getElementById("booking-users-list");
    if (dataList) {
      dataList.innerHTML = "";
      confirmedUsers.forEach(u => {
        dataList.innerHTML += `<option value="${u.nama}" data-email="${u.email}"></option>`;
      });
    }

    const selBk = document.getElementById("l-book");
    selBk.innerHTML = '<option value="">— Pilih Buku —</option>';
    books.forEach(b => {
      if (b.stok > 0) {
        selBk.innerHTML += `<option value="${b.id}">${b.judul} — Stok: ${b.stok}</option>`;
      }
    });
  } catch (err) {
    console.error("Gagal load dropdown", err);
  }
}

// Auto-fill email in Manajemen Anggota if selected from datalist
document.addEventListener("DOMContentLoaded", () => {
  const mNama = document.getElementById("m-nama");
  if (mNama) {
    mNama.addEventListener("input", (e) => {
      const val = e.target.value;
      const dataList = document.getElementById("booking-users-list");
      if (dataList) {
        const option = Array.from(dataList.options).find(opt => opt.value === val);
        if (option) {
          const emailInput = document.getElementById("m-email");
          if (emailInput) emailInput.value = option.getAttribute("data-email");
        }
      }
    });
  }

  // Auto-fill form Peminjaman Buku if user from confirmed bookings is selected
  const lMember = document.getElementById("l-member");
  if (lMember) {
    lMember.addEventListener("change", (e) => {
      const val = e.target.value;
      const user = globalConfirmedUsers.find(u => u.id === val);
      if (user) {
        const lBook = document.getElementById("l-book");
        const tglPinjam = document.getElementById("l-tgl-pinjam");
        const tglKembali = document.getElementById("l-tgl-kembali");
        
        if (lBook && user.book_id) lBook.value = user.book_id;
        if (tglPinjam && user.tanggal_pinjam) tglPinjam.value = user.tanggal_pinjam;
        if (tglKembali && user.tanggal_kembali) tglKembali.value = user.tanggal_kembali;
      }
    });
  }
});

async function loadPeminjaman() {
  await loadDropdowns();

  const membersMap = {};
  Array.from(document.getElementById("l-member").options).forEach(opt => {
    if (opt.value) membersMap[opt.value] = opt.text.split(" (")[0];
  });

  const booksMap = {};
  Array.from(document.getElementById("l-book").options).forEach(opt => {
    if (opt.value) booksMap[opt.value] = opt.text.split(" — Stok")[0];
  });

  const res = await fetch(`${API}/loans/`);
  const data = await res.json();
  const tbody = document.getElementById("loan-table");
  const countEl = document.getElementById("count-loan");
  if (countEl) countEl.textContent = `${data.length} data`;
  tbody.innerHTML = "";

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon"></div><p>Belum ada data peminjaman.</p></div></td></tr>`;
    return;
  }

  data.forEach((l, i) => {
    const memberName = membersMap[l.member_id] || l.member_id;
    const bookTitle  = booksMap[l.book_id]   || l.book_id;
    const isDipinjam = l.status === "dipinjam";

    // Cek apakah melewati batas
    const today = new Date();
    const tglKembali = new Date(l.tanggal_kembali);
    const isLate = isDipinjam && today > tglKembali;

    tbody.innerHTML += `
      <tr>
        <td class="td-muted" style="font-size:0.8rem;">${i + 1}</td>
        <td>
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="width:30px;height:30px;background:linear-gradient(135deg,#6366f1,#8b5cf6);border-radius:50%;
              display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:0.78rem;flex-shrink:0;">
              ${memberName.charAt(0).toUpperCase()}
            </div>
            <span class="td-title" style="font-size:0.85rem;">${memberName}</span>
          </div>
        </td>
        <td class="td-muted" style="font-size:0.85rem;">${bookTitle}</td>
        <td class="td-muted">${formatDate(l.tanggal_pinjam)}</td>
        <td>
          <span style="color:${isLate?'#b91c1c':'inherit'};font-weight:${isLate?'600':'400'};">
            ${formatDate(l.tanggal_kembali)}
            ${isLate ? '<span class="badge badge-danger" style="margin-left:4px;">Terlambat</span>' : ''}
          </span>
        </td>
        <td>
          <span class="badge ${isDipinjam ? (isLate ? 'badge-danger' : 'badge-warning') : 'badge-success'}">
            ${isDipinjam ? (isLate ? ' Terlambat' : ' Dipinjam') : ' Dikembalikan'}
          </span>
        </td>
        <td>
          ${isDipinjam
            ? `<button class="btn btn-success btn-sm" onclick="kembalikanBuku('${l.id}')"> Kembalikan</button>`
            : `<span class="td-muted" style="font-size:0.8rem;">Selesai</span>`
          }
        </td>
      </tr>`;
  });
}

function updateMaxTglKembali() {
  const tglPinjam = document.getElementById("l-tgl-pinjam").value;
  if (!tglPinjam) return;
  const d = new Date(tglPinjam);
  const minDate = new Date(d); minDate.setDate(d.getDate() + 1);
  const maxDate = new Date(d); maxDate.setMonth(d.getMonth() + 1);
  const defDate = new Date(d); defDate.setDate(d.getDate() + 7);
  const toISO = x => x.toISOString().split("T")[0];
  const inp = document.getElementById("l-tgl-kembali");
  inp.min = toISO(minDate);
  inp.max = toISO(maxDate);
  inp.value = toISO(defDate);
}

async function pinjamBuku() {
  const tglPinjam  = document.getElementById("l-tgl-pinjam").value;
  const tglKembali = document.getElementById("l-tgl-kembali").value;

  const d1 = new Date(tglPinjam);
  const d2 = new Date(tglKembali);
  const maxK = new Date(d1); maxK.setMonth(maxK.getMonth() + 1);

  if (d2 <= d1) {
    showAlert("alert-loan", " Tanggal kembali harus setelah tanggal pinjam!", "error"); return;
  }
  if (d2 > maxK) {
    showAlert("alert-loan", " Batas pengembalian maksimal 1 bulan dari tanggal pinjam!", "error"); return;
  }

  const payload = {
    member_id: document.getElementById("l-member").value,
    book_id:   document.getElementById("l-book").value,
    tanggal_pinjam:  tglPinjam,
    tanggal_kembali: tglKembali,
  };

  try {
    const res = await fetch(`${API}/loans/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if (res.ok) {
      showAlert("alert-loan", " Peminjaman berhasil dicatat!");
      document.getElementById("form-loan").reset();
      loadPeminjaman();
    } else {
      showAlert("alert-loan", ` ${result.detail || result.message || "Gagal mencatat peminjaman"}`, "error");
    }
  } catch (err) {
    showAlert("alert-loan", " Koneksi ke server gagal.", "error");
  }
}

async function kembalikanBuku(id) {
  const res = await fetch(`${API}/loans/${id}/kembalikan`, { method: "PUT" });
  if (res.ok) {
    showAlert("alert-loan", " Buku berhasil dikembalikan!");
    loadPeminjaman();
  } else {
    showAlert("alert-loan", " Gagal memproses pengembalian.", "error");
  }
}

// Load awal
window.onload = () => {
  loadBuku();
  loadBookingNotification();
};

// ============================================================
// BOOKING NOTIFICATION & LOGIC
// ============================================================
async function loadBookingNotification() {
  try {
    const res = await fetch(`${API}/bookings/pending-count`);
    const data = await res.json();
    const badge = document.getElementById("booking-badge");
    if (badge) {
      if (data.count > 0) {
        badge.textContent = data.count;
        badge.style.display = "flex";
      } else {
        badge.style.display = "none";
      }
    }
  } catch (e) {
    console.error("Gagal load pending count", e);
  }
}
setInterval(loadBookingNotification, 30000);

let currentBookingId = null;
let currentActionType = null;

async function loadBookings() {
  try {
    const res = await fetch(`${API}/bookings/`);
    const data = await res.json();
    const tbody = document.getElementById("booking-table");
    
    const total = data.length;
    const pending = data.filter(b => b.status === "pending").length;
    const confirmed = data.filter(b => b.status === "confirmed").length;
    const rejected = data.filter(b => b.status === "rejected").length;
    
    document.getElementById("stat-total-booking").textContent = total;
    document.getElementById("stat-pending-booking").textContent = pending;
    document.getElementById("stat-confirmed-booking").textContent = confirmed;
    document.getElementById("stat-rejected-booking").textContent = rejected;
    document.getElementById("count-booking").textContent = `${total} data`;
    
    tbody.innerHTML = "";
    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9"><div class="empty-state"><div class="empty-icon"></div><p>Belum ada data booking.</p></div></td></tr>`;
      return;
    }
    
    data.forEach((b, i) => {
      let statusBadge = '';
      if (b.status === 'pending') statusBadge = '<span class="badge badge-warning">Menunggu</span>';
      else if (b.status === 'confirmed') statusBadge = '<span class="badge badge-success">Konfirmasi</span>';
      else statusBadge = '<span class="badge badge-danger">Ditolak</span>';
      
      let aksiBtns = '';
      if (b.status === 'pending') {
        aksiBtns = `
          <button class="btn btn-success btn-sm" onclick="showBookingActionModal('${b.id}', 'confirmed')"><i class="fas fa-check"></i></button>
          <button class="btn btn-danger btn-sm" onclick="showBookingActionModal('${b.id}', 'rejected')"><i class="fas fa-times"></i></button>
        `;
      } else {
        aksiBtns = `<span class="td-muted">Selesai</span>`;
      }
      
      tbody.innerHTML += `
        <tr>
          <td class="td-muted">${i + 1}</td>
          <td><span class="td-title">${b.user_nama}</span></td>
          <td class="td-muted">${b.user_email}</td>
          <td class="td-muted">${b.book_judul}</td>
          <td class="td-muted">${formatDate(b.tanggal_pinjam || b.tanggal_booking)}</td>
          <td class="td-muted">${formatDate(b.tanggal_kembali || b.tanggal_booking)}</td>
          <td class="td-muted">${b.catatan || "-"}</td>
          <td>${statusBadge}</td>
          <td>${aksiBtns}</td>
        </tr>`;
    });
  } catch (e) {
    console.error("Gagal load booking", e);
  }
}

function showBookingActionModal(bookingId, actionType) {
  currentBookingId = bookingId;
  currentActionType = actionType;
  document.getElementById("modal-title").textContent = actionType === 'confirmed' ? "Konfirmasi Booking" : "Tolak Booking";
  document.getElementById("modal-pesan").value = "";
  document.getElementById("booking-modal").style.display = "flex";
}

function closeBookingModal() {
  document.getElementById("booking-modal").style.display = "none";
  currentBookingId = null;
  currentActionType = null;
}

async function submitBookingAction() {
  if (!currentBookingId || !currentActionType) return;
  const msg = document.getElementById("modal-pesan").value;
  try {
    const res = await fetch(`${API}/bookings/${currentBookingId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: currentActionType, pesan_admin: msg })
    });
    if (res.ok) {
      closeBookingModal();
      loadBookings();
      loadBookingNotification();
    } else {
      alert("Gagal memperbarui status booking.");
    }
  } catch (e) {
    console.error(e);
    alert("Terjadi kesalahan sistem.");
  }
}
