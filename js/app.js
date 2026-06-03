// Mendaftarkan Vue Filter Global untuk format mata uang dan satuan
Vue.filter('currencyIDR', function (value) {
    if (!value) return 'Rp 0';
    return 'Rp ' + value.toLocaleString('id-ID');
});

Vue.filter('formatBuah', function (value) {
    if (value === undefined || value === null) return '0 buah';
    return value + ' buah';
});

// Inisialisasi Root Vue
new Vue({
    el: '#app',
    data: {
        tab: 'stok', // Routing default ke halaman stok
        loading: true,
        state: {
            upbjjList: [],
            kategoriList: [],
            pengirimanList: [],
            paket: [],
            stok: [],
            tracking: {}
        }
    },
    async created() {
        // Fetch data saat aplikasi pertama kali dibuat
        const fetchedData = await ApiService.fetchBahanAjar();
        if (fetchedData) {
            this.state.upbjjList = fetchedData.upbjjList;
            this.state.kategoriList = fetchedData.kategoriList;
            this.state.pengirimanList = fetchedData.pengirimanList;
            this.state.paket = fetchedData.paket;
            this.state.stok = fetchedData.stok;
            
            // Konversi tracking array dari JSON ke format Object agar lebih mudah dicari
            let trackingObj = {};
            fetchedData.tracking.forEach(item => {
                let key = Object.keys(item)[0];
                trackingObj[key] = item[key];
            });
            this.state.tracking = trackingObj;
        }
        this.loading = false;
    }
});