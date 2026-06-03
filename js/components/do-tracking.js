Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: ['data', 'paketList', 'ekspedisiList'], // Menerima data dari root
    data() {
        return {
            searchQuery: '',
            sudahDicari: false,
            hasilPencarian: null,
            noDoDitemukan: '',
            progressBaru: '',
            form: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketKode: '',
                // Set default tanggal hari ini
                tanggalKirim: new Date().toISOString().split('T')[0] 
            }
        };
    },
    computed: {
        // Auto-generate Nomor DO
        generateNoDO() {
            const tahun = new Date().getFullYear();
            const count = Object.keys(this.data).length + 1;
            const seq = String(count).padStart(3, '0');
            return `DO${tahun}-${seq}`;
        },
        detailPaket() {
            if (!this.form.paketKode) return null;
            return this.paketList.find(p => p.kode === this.form.paketKode);
        }
    },
    methods: {
        // Format tanggal ke Bahasa Indonesia
        formatTanggalIndo(tgl) {
            const d = new Date(tgl);
            const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
            return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
        },
        lacakDO() {
            this.sudahDicari = true;
            this.hasilPencarian = null;
            this.noDoDitemukan = '';
            const query = this.searchQuery.trim().toUpperCase();

            // Coba cari berdasarkan Nomor DO
            if (this.data[query]) {
                this.hasilPencarian = this.data[query];
                this.noDoDitemukan = query;
                return;
            }
            
            // Coba cari berdasarkan NIM
            for (let key in this.data) {
                if (this.data[key].nim === query) {
                    this.hasilPencarian = this.data[key];
                    this.noDoDitemukan = key;
                    return;
                }
            }
        },
        resetLacak() {
            this.searchQuery = '';
            this.sudahDicari = false;
            this.hasilPencarian = null;
            this.noDoDitemukan = '';
        },
        tambahProgress() {
            if (!this.progressBaru) return;
            const waktuSekarang = new Date().toLocaleString('id-ID'); // Local time
            
            this.hasilPencarian.perjalanan.push({
                waktu: waktuSekarang,
                keterangan: this.progressBaru
            });
            this.progressBaru = ''; // Kosongin input setelah dienter
        },
        simpanDO() {
            const noDo = this.generateNoDO;
            const hargaPaket = this.detailPaket.harga;
            const tglFormat = this.formatTanggalIndo(this.form.tanggalKirim);

            // Simpan data DO baru ke state tracking
            this.$set(this.data, noDo, {
                nim: this.form.nim,
                nama: this.form.nama,
                status: "Pesanan Dibuat",
                ekspedisi: this.form.ekspedisi,
                tanggalKirim: tglFormat,
                paket: this.form.paketKode,
                total: hargaPaket,
                perjalanan: [{
                    waktu: new Date().toLocaleString('id-ID'),
                    keterangan: "Data DO berhasil dibuat dan masuk ke sistem."
                }]
            });

            alert(`DO berhasil dibuat dengan nomor: ${noDo}`);
            
            // Reset Form
            this.form.nim = '';
            this.form.nama = '';
            this.form.ekspedisi = '';
            this.form.paketKode = '';
            
            // Otomatis lacak DO yang baru dibikin biar langsung pamer hasilnya
            this.searchQuery = noDo;
            this.lacakDO();
        }
    }
});