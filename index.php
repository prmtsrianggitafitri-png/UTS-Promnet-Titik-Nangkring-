<?php
// Deklarasi assosiative array buat nanti ditampilin di foreach
$produk = [

    "1" => //PK (?)
    [
        "nama" => "The Affogato King",
        "kategori" => "aura_ekspresso", //katefori buat manipulasi bagian navbar
        "harga" => 35000,
        "deskripsi" => "Dua scoop Es Krim Vanilla yang disiram shot Espresso pekat (full-bodied). Pilihan klasik pahit-dingin.",
        "gambar" => "img/fto1.jpg",
    ],

    "2" => 
    [
        "nama" => "Kopi Crush Crumble",
        "kategori" => "aura_ekspresso",
        "harga" => 30000,
        "deskripsi" => "Es Krim rasa Kopi Espresso dingin dengan topping remahan biskuit Oreo Black dan saus cokelat hitam yang pahit.",
        "gambar" => "img/ftop2.jpg",
    ],

    "3" => 
    [
        "nama" => "Mix Berry Blizzard",
        "kategori" => "manis_melayang",
        "harga" => 33000 ,
        "deskripsi" => "Es Krim Buah rasa Mixed Berry (Strawberry, Blueberry) yang tart dan segar, dicampur dengan potongan buah segar di dalamnya.",
        "gambar" => "img/ftop3.jpg",
    ],

    "4" => 
    [
        "nama" => "Nastar Delight",
        "kategori" => "manis_melayang",
        "harga" => 35000,
        "deskripsi" => "Es Krim Vanilla yang dicampur dengan selai Nanas asli dan remahan biskuit/kue kering Nastar. Rasa festive yang unik.",
        "gambar" => "img/ftop4.jpg",
    ],

    "5" => 
    [
        "nama" => "Midnight Mocha Scoop",
        "kategori" => "aura_ekspresso",
        "harga" => 30000 ,
        "deskripsi" => "Es Krim Cokelat Murni yang dicampur dengan potongan brownies lembut dan sirup Mocha pekat. Manis dengan sentuhan akhir pahit.",
        "gambar" => "img/ftop5.jpg",
    ],

    "6" => 
    [
        "nama" => "Pistachio Cloud",
        "kategori" => "manis_melayang",
        "harga" => 35000,
        "deskripsi" => "Es Krim Pistachio creamy yang lembut, ditaburi kacang Pistachio panggang dan sedikit drizzle madu. Rasa nutty dan premium.",
        "gambar" => "img/ftop6.jpg",
    ],

    "7" => 
    [
        "nama" => "Red Velvet Lava",
        "kategori" => "manis_melayang",
        "harga" => 32000,
        "deskripsi" => "Es Krim Red Velvet berwarna cerah dengan filling Cream Cheese yang manis dan saus Strawberry yang berani.",
        "gambar" => "img/ftop7.jpg",
    ],

    "8" => 
    [
        "nama" => "Cappu-Nangkring Ice",
        "kategori" => "aura_ekspresso",
        "harga" => 28000,
        "deskripsi" => "Es krim rasa Cappuccino yang lembut dengan whipped cream dan taburan bubuk Kayu Manis. Rasa kopi yang light.",
        "gambar" => "img/ftop8.jpg",
    ],

    "9" => 
    [
        "nama" => "Ice Cream Soda Float",
        "kategori" => "manis_melayang",
        "harga" => 25000,
        "deskripsi" => "Satu scoop Es Krim Lemon/Vanilla di atas minuman Soda rasa lemon atau lime. Kombinasi yang sparkling dan menyegarkan.",
        "gambar" => "img/ftop9.jpg",
    ]

];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Titik Nangkring</title>
    <!-- akses css botstrap -->
    <link rel="stylesheet" href="css/bootstrap.min.css" />

    <!-- style font untuk header -->
    <style>
        header h1 {
            font-family : georgia ;
        }
    </style>
    
</head>
<body>
    <header class="p-2 d-flex justify-content-between align-items-center border-bottom bg-success text-white">
    <h1 class="ms-2">Kedai Eskrim</h1>
        <div class="d-flex align-items-center">
            <span class="icon fs-3 me-2">🛒</span> 
            <span class="badge bg-warning rounded-pill fs-6" id="cart-count">0</span>
        </div>
    </header>

    <!-- Navbar star -->
    <!-- navbar-expand-lg = biar fleksible pas mode mobile -->
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container">
            <a class="navbar-brand" href="#"></a>
            <button 
            class="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNavAltMarkup" 
            aria-controls="navbarNavAltMarkup"  
            aria-expanded="false" 
            aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            </button>

            <div 
                class="collapse navbar-collapse justify-content-center" id="navbarNavAltMarkup">
                <!-- ms-auto = lala letak ditengah, data-category buat nyesuain navbarnya -->
                <div class="navbar-nav mx-auto"> 
                     <a class="nav-link active " data-category="all" aria-current="page" href="#">Semua Produk</a>
                     <a class="nav-link" data-category="aura_ekspresso" href="#">Aura Ekspresso</a>
                     <a class="nav-link" data-category="manis_melayang" href="#">Manis Melayang</a>
                </div>
            </div>
        </div>
    </nav>
    <!-- Navbar end -->

    <!-- section kategori menu start -->
     <section class="menu my-5">
        <div class="container">
        <h2 class="mb-4 text-center">Kategori Menu</h2>
            <div class="row row-cols-1 row-cols-md-3 g-4" id="list_produk"> 
            <?php
            // loop buat nampilin produk
            foreach ($produk as $id => $produk) { ?>
                <div class="col">
                    <div class="card h-100" 
                        data-id="<?php echo $id; ?>"
                        data-category="<?php echo $produk['kategori']; ?>">
                        
                        <img src="<?php echo $produk['gambar']; ?>"
                            class="card-img-top"
                            alt="<?php echo $produk['nama'];?>"
                            style="height: 200px; object-fit: cover;" >

                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title"><?php echo $produk['nama']; ?></h5>
                            <p class="card-text text-muted flex-grow-1"><?php echo $produk['deskripsi']; ?></p>
                            <p class="card-text fw-bold text-success fs-5">Rp <?php echo number_format($produk['harga'], 0, ',', '.'); ?></p>
                        </div>
                        
                        <div class="card-footer bg-white border-0">
                             <button class ="btn btn-success w-100 add-to-cart"
                                 data-id="<?php echo $id; ?>"
                                 data-nama="<?php echo $produk['nama']; ?>"
                                 data-harga="<?php echo $produk['harga']; ?>">
                                 Tambah ke Keranjang
                             </button>
                        </div>
                    </div>
                </div>
            <?php } ?>
            </div>
        </div>
    </section>
    <!-- Section Kategori menu end -->

    <!-- Section Detail Belanja Start -->
    <section class="keranjang my-5">
    <div class="container">
        <h2 class="mb-4 text-center">Detail Belanja</h2>
        
        <div class="card p-4 shadow-lg border-0"> 
            <p id="kartu_pesanan" class="text-center text-muted fs-5 fw-bold p-3" style="border: 1px dashed #ccc;">
                Ayo Belanja Sekarang Juga!
            </p>

            <div id="list_belanja" class="list_belanja mb-3">
                </div>

            <div class="total_belanja pt-3 border-top">
                <h3 id="total_belanja" class="text-end fw-bold mb-3">Total Belanja Rp 0</h3>
                <button class="btn btn-success w-100" id="btn-checkout" disabled>Pesan Sekarang</button>
            </div>
        </div>
    </div>
</section>
<!-- Section Detail Belanja End -->

<!-- src buat masukin fungsi allert -->
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script> 
<!-- src masukin js -->
<script src = "script.js"></script>
</body>
</html>