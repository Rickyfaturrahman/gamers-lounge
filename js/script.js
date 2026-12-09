/*
   GAMERS LOUNGE — script.js
   */

document.addEventListener("DOMContentLoaded", function () {

  /*
     1. MOBILE NAVIGATION TOGGLE
     Tombol hamburger menambah/menghapus class "open" pada menu,
     class itu yang diatur tampilannya lewat media query di CSS.
  */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("open");
    });
  }

  /*
     2. ACTIVE NAVIGATION STATE
     Membandingkan nama file di URL saat ini dengan href tiap
     link menu, lalu menandai link yang cocok dengan class "active".
   */
  const navLinks = document.querySelectorAll(".nav-menu a");
  let currentPage = window.location.pathname.split("/").pop();
  if (currentPage === "") currentPage = "index.html";

  navLinks.forEach(function (link) {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });

  /* -----------------------------------------------------------
     3. SCROLL TO TOP BUTTON
     Tombol muncul setelah user scroll ke bawah, klik untuk
     kembali ke atas halaman secara halus.
  ----------------------------------------------------------- */
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (scrollBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        scrollBtn.classList.add("show");
      } else {
        scrollBtn.classList.remove("show");
      }
    });

    scrollBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 
     4. FILTER GAME BERDASARKAN GENRE (khusus games.html)
     Setiap tombol filter punya atribut data-genre.
     Setiap card game punya atribut data-genre juga.
     Saat tombol diklik, card yang genre-nya tidak cocok
     disembunyikan dengan mengubah style.display.
     Ini murni tampilan, tidak ada data yang diubah/disimpan.
   */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const gameCards = document.querySelectorAll(".game-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      // ganti tombol yang aktif
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const genre = btn.getAttribute("data-genre");

      gameCards.forEach(function (card) {
        if (genre === "all" || card.getAttribute("data-genre") === genre) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  /*
     5. MODAL GALLERY (khusus gallery.html)
     Klik salah satu item gallery -> modal terbuka menampilkan
     versi lebih besar beserta judul & caption dari atribut
     data-title dan data-caption milik item tersebut.
   */
  const galleryItems = document.querySelectorAll(".gallery-item");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalCaption = document.getElementById("modalCaption");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");

  if (modalOverlay) {
    galleryItems.forEach(function (item) {
      item.addEventListener("click", function () {
        modalTitle.textContent = item.getAttribute("data-title");
        modalCaption.textContent = item.getAttribute("data-caption");

        // salin gambar dari item yang diklik ke dalam modal
        const img = item.querySelector("img");
        if (img && modalImg) {
          modalImg.removeAttribute("src");
          modalImg.src = img.currentSrc || img.src;
          modalImg.alt = item.getAttribute("data-title");
          modalImg.style.objectPosition = img.style.objectPosition || "center";
        }

        modalOverlay.classList.add("open");
      });
    });

    function closeModal() {
      modalOverlay.classList.remove("open");
    }

    modalClose.addEventListener("click", closeModal);

    // klik di luar kotak modal juga menutup modal
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeModal();
    });

    // tombol Escape menutup modal
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  const formTanggapan = document.getElementById("formTanggapan");

  if (formTanggapan) {
    const inputNama = document.getElementById("inputNama");
    const inputArtikel = document.getElementById("inputArtikel");
    const inputPesan = document.getElementById("inputPesan");
    const hitungKarakter = document.getElementById("hitungKarakter");
    const daftarTanggapan = document.getElementById("daftarTanggapan");
    const pesanKosong = document.getElementById("pesanKosong");
    const pesanSukses = document.getElementById("pesanSukses");

    // penghitung karakter: diperbarui setiap kali user mengetik
    inputPesan.addEventListener("input", function () {
      hitungKarakter.textContent = inputPesan.value.length;
    });

    // fungsi kecil untuk menulis / mengosongkan pesan error
    function setError(idElemen, teks) {
      document.getElementById(idElemen).textContent = teks;
    }

    formTanggapan.addEventListener("submit", function (e) {
      e.preventDefault();  // mencegah halaman reload saat form dikirim

      const nama = inputNama.value.trim();
      const pesan = inputPesan.value.trim();
      let valid = true;

      // kosongkan pesan error lama
      setError("errNama", "");
      setError("errArtikel", "");
      setError("errPesan", "");
      pesanSukses.textContent = "";

      // validasi tiap isian
      if (nama.length < 2) {
        setError("errNama", "Nama minimal 2 karakter.");
        valid = false;
      }
      if (inputArtikel.value === "") {
        setError("errArtikel", "Pilih artikel yang ingin ditanggapi.");
        valid = false;
      }
      if (pesan.length < 10) {
        setError("errPesan", "Tanggapan minimal 10 karakter.");
        valid = false;
      }

      if (!valid) { return; }  // berhenti kalau ada yang belum benar

      // buat kotak tanggapan baru
      // (textContent dipakai agar teks dari user tidak dibaca sebagai HTML)
      const waktu = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      const judulArtikel = inputArtikel.options[inputArtikel.selectedIndex].text;

      const item = document.createElement("div");
      item.className = "tanggapan-item";

      const elNama = document.createElement("strong");
      elNama.textContent = nama;

      const elMeta = document.createElement("span");
      elMeta.className = "tanggapan-meta";
      elMeta.textContent = "menanggapi: " + judulArtikel + " | " + waktu;

      const elPesan = document.createElement("p");
      elPesan.textContent = pesan;

      item.appendChild(elNama);
      item.appendChild(elMeta);
      item.appendChild(elPesan);

      // tanggapan terbaru tampil paling atas
      daftarTanggapan.insertBefore(item, daftarTanggapan.firstChild);
      pesanKosong.style.display = "none";

      // bersihkan form dan beri tahu user
      formTanggapan.reset();
      hitungKarakter.textContent = "0";
      pesanSukses.textContent = "Terima kasih! Tanggapanmu sudah tampil di samping.";
    });
  }
});
