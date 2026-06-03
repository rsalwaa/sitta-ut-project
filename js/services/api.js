// js/services/api.js
const ApiService = {
    async fetchBahanAjar() {
        try {
            const response = await fetch('./data/dataBahanAjar.json');
            return await response.json();
        } catch (error) {
            console.error("Gagal mengambil data JSON:", error);
            return null;
        }
    }
};