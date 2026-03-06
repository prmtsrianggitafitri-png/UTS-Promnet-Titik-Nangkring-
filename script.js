let cart = [];

// addEventListener = ini script java yg ngebuat web jadi interaktif
// "DOMContentLoaded" = ini mastiin struktur html udah dimuat semuanya => STRUKTUR HTMLNYA, BUKAN HALAMAN SELURUH HTMLNYA
document.addEventListener("DOMContentLoaded", () => {
  // event tambah ke keranjang. pake dokument.getElementById buat akses ke spesifik elemen di html pake id. parameternya list produk
  const productContainer = document.getElementById("list_produk");
  if (productContainer) {
    productContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("add-to-cart")) {
        const button = e.target;
        const id = button.getAttribute("data-id");
        const nama = button.getAttribute("data-nama");
        const harga = parseInt(button.getAttribute("data-harga"));
        addItemToCart(id, nama, harga);
      }
    });
  }

  // Fungsi Filter produk dengan triger yg diarahkan ke fungsi produk
  const navItems = document.querySelectorAll(".navbar-nav .nav-link");
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const category = item.getAttribute("data-category");
      // ini manggil fungsi filterproduk
      filterProducts(category);
      // ini terus ulangi kalau nge-KLIK navbar lain
      navItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // Fungsi Checkout
  const checkoutButton = document.getElementById("btn-checkout");
  if (checkoutButton) {
    checkoutButton.addEventListener("click", checkout);
  }
  // menampilkan fungsi yang ada di renderCart waktu tombol btn-checkout di klik
  renderCart();
});

// Fungsi filter produk
function filterProducts(category) {
  const productContainer = document.getElementById("list_produk");
  if (!productContainer) return;
  const productCols = productContainer.querySelectorAll(".col");
  productCols.forEach((col) => {
    // *mengambil elemen card
    const card = col.querySelector(".card");
    if (!card) return;
    // mengambil data-category
    const cardCategory = card.getAttribute("data-category");
    if (category === "all" || cardCategory === category) {
      col.style.display = "block"; // muncul
    } else {
      col.style.display = "none"; // sembunyi
    }
  });
}

function renderCart() {
  // ini buat ngambil DOM
  const cartList = document.getElementById("list_belanja");
  const cartTotal = document.getElementById("total_belanja");
  const cartCount = document.getElementById("cart-count");
  const emptyMessage = document.getElementById("kartu_pesanan");
  const checkoutButton = document.getElementById("btn-checkout");
  let totalHarga = 0;
  cartList.innerHTML = "";

  if (cart.length === 0) {
    emptyMessage.style.display = "block";
    checkoutButton.disabled = true; //kalau keranjangnya 0, text "pesab sekarang dinoaktifkan"
  } else {
    emptyMessage.style.display = "none";
    checkoutButton.disabled = false; //kalu keranjanya ada isinya, "pesan sekarangnya" bakal aktif.

    cart.forEach((item) => {
      const subtotal = item.harga * item.qty; //total harga disesuaikan dengan harga produk dan kuantitanya gtu DARI 1 PRODUK
      totalHarga += subtotal;

      // ini buat atur tampilan detail keranjangnya nanti ke HTML
      const itemElement = document.createElement("div");
      itemElement.className = "cart-item mb-2 p-2 border-bottom";

      itemElement.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <span>
                        <span class="fw-bold">${item.nama}</span> 
                        (${item.qty}x) - Rp ${subtotal.toLocaleString("id-ID")}
                    </span>
                    <div class="cart-actions">
                        <button class="btn btn-sm btn-info edit-item me-1" data-id="${
                          item.id
                        }">Edit</button>
                        <button class="btn btn-sm btn-danger remove-item" data-id="${
                          item.id
                        }">Hapus</button>
                    </div>
                </div>
            `;
      cartList.appendChild(itemElement);
    });
  }

  // Update total
  cartTotal.textContent = `Total Belanja: Rp ${totalHarga.toLocaleString(
    "id-ID"
  )}`;
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  // fungsi buat nampilih edit atau hapusnya
  attachCartEventListeners();
}

// Fungsi menambahkan kartu
function addItemToCart(id, nama, harga) {
  // cart.find = mencari elemen yg ssama
  const existingItem = cart.find((item) => item.id === id);
  if (existingItem) {
    // menyimpan kuantitas lama
    const previousQty = existingItem.qty; // menampilkan pop-up
    Swal.fire({
      // showCancelButton: true = dua pilihan aksi (biasanya Konfirmasi dan Pembatalan)
      showCancelButton: true,
      title: "Sudah Ada di Keranjang! ⚠️",
      text: `Produk "${nama}" sudah ada. Apakah kamu mau menambahkannya 1 lagi?`,
      icon: "warning",
      confirmButtonText: "Ya, Tambahkan",
      cancelButtonText: "Batalkan",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
    }).then((result) => {
      // logika tombol cancell atau confirm
      if (result.isConfirmed) {
        existingItem.qty += 1; // // Opsional: Tampilkan notifikasi singkat konfirmasi penambahan
        Swal.fire({
          title: "Diperbarui!",
          text: `Kuantitas menjadi **${existingItem.qty}**`,
          icon: "success",
          timer: 1000,
          showConfirmButton: false,
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire({
          title: "Dibatalkan",
          text: `Penambahan pesanan dibatalkan. Kuantitas tetap ${previousQty}.`,
          icon: "error",
          timer: 1000,
          showConfirmButton: false,
        });
      } // menampilkan updet dari logika yg di klik
      renderCart();
    });
    return;
  } else {
    // ini kondisi waktu produk lain belum ada
    cart.push({ id, nama, harga, qty: 1 });
    Swal.fire({
      title: "Berhasil Ditambahkan! ✅",
      text: `Produk "${nama}" telah masuk ke keranjang.`,
      icon: "success",
      timer: 1000,
      showConfirmButton: false,
    });

    renderCart();
  }
}

// Fungsi pas mau cekot
function checkout() {
  if (cart.length === 0) {
    Swal.fire(
      "Keranjang Kosong",
      "Tambahkan item ke keranjang sebelum memesan.",
      "warning"
    );
    return;
  }

  const totalHarga = cart.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const totalFormat = `Rp ${totalHarga.toLocaleString("id-ID")}`;
  let itemList = '<ul style="list-style: none; padding: 0; text-align: left;">';
  cart.forEach((item) => {
    const subtotal = (item.harga * item.qty).toLocaleString("id-ID");
    itemList += `<li>${item.qty}x **${item.nama}** &mdash; Rp ${subtotal}</li>`;
  });
  itemList += "</ul>";

  Swal.fire({
    title: "Konfirmasi Pesanan",
    html: `<div style="text-align: center;"> <p>Anda akan memesan item berikut:</p> ${itemList} <hr> <h4 style="color: green;">Total Akhir: ${totalFormat}</h4> </div>`,
    icon: "info",
    showCancelButton: true,
    confirmButtonColor: "#28a745",
    cancelButtonColor: "#dc3545",
    confirmButtonText: "Bayar Sekarang!",
    cancelButtonText: "Ubah Pesanan",
  }).then((result) => {
    if (result.isConfirmed) {
      cart = [];
      renderCart();

      Swal.fire(
        "Pesanan Berhasil! 🎉",
        `Total ${totalFormat} telah berhasil diproses. Terima kasih!`,
        "success"
      );
    }
  });
}

// pelaksana edit kuantitas
function editQuantity(id) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  Swal.fire({
    title: `Edit Kuantitas ${item.nama}`,
    input: "number",
    inputValue: item.qty,
    showCancelButton: true,
    confirmButtonText: "Simpan",
    cancelButtonText: "Batal",
    inputValidator: (value) => {
      const val = parseInt(value);
      if (!value || isNaN(val) || val < 1) {
        return "Kuantitas harus berupa angka minimal 1! Untuk menghapus, gunakan tombol Hapus.";
      }
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const newQty = parseInt(result.value);

      item.qty = newQty;
      renderCart();

      Swal.fire(
        "Berhasil!",
        `Kuantitas **${item.nama}** diubah menjadi **${newQty}**. Total harga diperbarui.`,
        "success"
      );
    }
  });
}

// Fungsi untuk menghapus dan mengedit detail keranjang
function attachCartEventListeners() {
  // mengambil seluruh elemen .revome-item dan perulangannya dilakukan buat tombol itu
  document.querySelectorAll(".remove-item").forEach((button) => {
    button.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      removeItemFromCart(id);
    });
  });

  // triger endit kuantitasnya
  document.querySelectorAll(".edit-item").forEach((button) => {
    button.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      editQuantity(id);
    });
  });
}

// fungsi buat konfirmasi penghapusan
function removeItemFromCart(id) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  Swal.fire({
    title: "Konfirmasi Penghapusan",
    text: `Anda akan menghapus produk "${item.nama}" dari keranjang!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Ya, Hapus!",
    cancelButtonText: "Batalkan",
  }).then((result) => {
    if (result.isConfirmed) {
      cart = cart.filter((i) => i.id !== id);
      renderCart();

      Swal.fire(
        "Terhapus!",
        `Produk "**${item.nama}**" telah berhasil dihapus.`,
        "success"
      );
    }
  });
}
