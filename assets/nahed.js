document.addEventListener('DOMContentLoaded', function() {
    
    const selectTiket = document.getElementById('PilihTiket');
    const selectJumlah = document.getElementById('jumlah');
    const displayTotal = document.getElementById('totalHarga');

    function hitungOtomatis() {
        // 1. Ambil elemen option yang sedang dipilih
        const pilihan = selectTiket.options[selectTiket.selectedIndex];
        
        // 2. Ambil harga dari data-harga
        const hargaSatuan = pilihan.getAttribute('data-harga');
        
        // 3. Ambil jumlah
        const jumlah = selectJumlah.value;

        // 4. Hitung (Ubah string ke angka)
        const total = parseInt(hargaSatuan) * parseInt(jumlah);

        // 5. Update tampilan di HTML
        if (!isNaN(total)) {
            displayTotal.innerText = "Rp " + total.toLocaleString('id-ID');
            console.log("Harga Satuan:", hargaSatuan, "| Jumlah:", jumlah, "| Total:", total);
        }
    }

    // Jalankan fungsi setiap kali dropdown berubah
    selectTiket.addEventListener('change', hitungOtomatis);
    selectJumlah.addEventListener('change', hitungOtomatis);
    
    // Jalankan sekali saat pertama kali halaman dimuat
    hitungOtomatis();
});