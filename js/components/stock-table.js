// Registrasi Vue Component
Vue.component('ba-stock-table', {
    template: '#tpl-stock', // Mengacu ke id template di HTML
    props: ['items', 'upbjjList', 'kategoriList'], // Menerima data dari root
    data() {
        return {
            filter: { upbjj: '', kategori: '', warning: false, sortBy: '' },
            form: { kode: '', judul: '', kategori: 'MK Wajib', upbjj: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' },
            isEditMode: false,
            editIndex: -1
        };
    },
    computed: {
        filteredItems() {
            let result = this.items;

            if (this.filter.upbjj) result = result.filter(i => i.upbjj === this.filter.upbjj);
            if (this.filter.kategori) result = result.filter(i => i.kategori === this.filter.kategori);
            if (this.filter.warning) result = result.filter(i => i.qty < i.safety || i.qty === 0);

            if (this.filter.sortBy === 'judul') result = result.slice().sort((a, b) => a.judul.localeCompare(b.judul));
            else if (this.filter.sortBy === 'stock') result = result.slice().sort((a, b) => a.qty - b.qty);
            else if (this.filter.sortBy === 'harga') result = result.slice().sort((a, b) => a.harga - b.harga);

            return result;
        }
    },
    watch: {
        // Watcher: Reset kategori saat UPBJJ ganti (Dependent options)
        'filter.upbjj': function(newVal) {
            if (!newVal) this.filter.kategori = '';
        },
        // Watcher: Mencegah input stok minus
        'form.qty': function(newVal) {
            if (newVal < 0) this.form.qty = 0;
        }
    },
    methods: {
        resetFilter() {
            this.filter = { upbjj: '', kategori: '', warning: false, sortBy: '' };
        },
        simpanData() {
            // Validasi sederhana
            if (!this.form.kode || !this.form.judul || !this.form.upbjj) {
                alert("Kode, Judul, dan UPBJJ wajib diisi!");
                return;
            }

            if (this.isEditMode) {
                // Update data array menggunakan index berbasis angka
                this.$set(this.items, this.editIndex, { ...this.form });
                this.batalEdit();
                alert("Data berhasil diperbaharui!");
            } else {
                // Tambah data baru
                this.items.push({ ...this.form });
                this.batalEdit();
                alert("Data baru berhasil ditambahkan!");
            }
        },
        editData(item) {
            this.isEditMode = true;
            // Cari index asli dari data mentah berdasarkan kodenya
            this.editIndex = this.items.findIndex(i => i.kode === item.kode);
            this.form = { ...item }; // Salin data ke form
        },
        batalEdit() {
            this.isEditMode = false;
            this.editIndex = -1;
            this.form = { kode: '', judul: '', kategori: 'MK Wajib', upbjj: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
        },
        hapusData(item) {
            // Pop up konfirmasi hapus data
            if (confirm(`Apakah Anda yakin ingin menghapus data: ${item.judul}?`)) {
                // Cari index aslinya dulu
                const realIndex = this.items.findIndex(i => i.kode === item.kode);
                
                // Kalau ketemu, hapus dari array utama
                if (realIndex !== -1) {
                    this.items.splice(realIndex, 1);
                }
            }
        }
    }
});