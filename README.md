# SITTA - Tracking & Management System (Vue.js Prototype)

SITTA (Sistem Informasi Tracking & Asset) adalah sebuah *prototype* aplikasi *Single Page Application* (SPA) yang dikembangkan untuk mempermudah manajemen stok bahan ajar dan pelacakan *Delivery Order* (DO). Proyek ini dibangun menggunakan arsitektur *Component-Based* dengan kerangka kerja **Vue.js**.

**Live Preview:** [Klik di sini untuk mencoba aplikasi](https://rsalwaa.github.io/sitta-ut-prototype)

---

##  Tech Stack yang Digunakan
* **Framework:** Vue.js (v2)
* **Markup & Styling:** HTML5, CSS3 (Vanilla)
* **Logika Data:** JavaScript (ES6+), Fetch API
* **Data Source:** Asynchronous JSON (Simulasi API)

##  Fitur Utama
1. **Single Page Application (SPA) Routing:** Navigasi antar modul (Stok dan Tracking) yang mulus tanpa perlu *reload* halaman browser.
2. **Dynamic Data Rendering & Filtering:** - Menampilkan *array of objects* secara dinamis ke dalam tabel.
   - Fitur *filter* multi-kriteria dan pengurutan (*sorting*) menggunakan *Computed Properties* Vue untuk performa yang ringan.
   - *Dependent options*: Dropdown Kategori akan menyesuaikan secara cerdas berdasarkan input dari dropdown UPBJJ menggunakan *Watchers*.
3. **Interactive UI/UX & Conditional Formatting:**
   - Label status otomatis berubah warna dan teks ("Aman", "Menipis", "Kosong") berdasarkan kalkulasi stok aktual vs *safety stock*.
   - Fitur *Hover Tooltip* untuk menampilkan catatan tambahan (mendukung tag HTML).
4. **CRUD & Event Handling (Keyboard Support):**
   - Mendukung manipulasi data (Tambah, Edit, Hapus) lengkap dengan *pop-up* validasi untuk mencegah modifikasi data yang tidak disengaja.
   - Pengalaman pengguna ditingkatkan dengan *Event Handlers* (dukungan tombol `Enter` untuk menyimpan/mencari dan `Esc` untuk mereset).
5. **Auto-Generate & Formatting:**
   - Nomor Resi (DO) dibuat secara otomatis berdasarkan tahun dan *sequence* urutan transaksi.
   - Formatter *Currency* (Rupiah) dan Satuan menggunakan Vue Global Filters.

---

##  Tentang Proyek Ini
Proyek ini saya kembangkan untuk mendemonstrasikan kemampuan saya dalam menjembatani rancangan antarmuka pengguna (UI) dengan logika *Front-End* yang fungsional. Fokus utama dalam pengembangan ini adalah menciptakan struktur kode yang modular, *maintainable*, dan memberikan interaksi pengalaman pengguna yang *seamless*.

**Let's Connect!**
Dibuat oleh Rizky Salwa Azzahra
*Passionate about UI/UX, Product Design, & Front-End Development.*
