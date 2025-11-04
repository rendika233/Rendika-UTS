window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const namaKucing = urlParams.get('nama_kucing');

    const judul = document.querySelector('h1');

    if (namaKucing) {
        judul.textContent = `Cek Kesehatan Kucing Kamu (${namaKucing})`;
    }
});

function diagnosa() {
    
    const G01 = document.querySelector('input[value="G01"]').checked; 
    const G02 = document.querySelector('input[value="G02"]').checked; 
    const G03 = document.querySelector('input[value="G03"]').checked; 
    const G04 = document.querySelector('input[value="G04"]').checked; 
    const G05 = document.querySelector('input[value="G05"]').checked; 
    const G06 = document.querySelector('input[value="G06"]').checked; 
    const G07 = document.querySelector('input[value="G07"]').checked; 
    const G08 = document.querySelector('input[value="G08"]').checked; 
    const G09 = document.querySelector('input[value="G09"]').checked; 
    const G10 = document.querySelector('input[value="G10"]').checked;

    const teksHasil = document.getElementById('teks-hasil');

    let hasilPenyakit = ""; 
    let gejalaDipilih = G01 || G02 || G03 || G04 || G05 || G06 || G07 || G08 || G09 || G10;


    if (G01 && G02 && G03) {
        hasilPenyakit = " Sangat Serius!! (Penyakit Parah): Kombinasi Lemas, Tidak Mau Makan, dan Muntah Harus segera dibawa ke dokter";
    } 
    
    else if (G10) {
        hasilPenyakit = "Darurat Kencing : Kucing mungkin mengalami [Masalah Saluran Kencing]. Ini sangat serius harus Segera!! ditangani Dokter Hewan.";
    }

    else if (G07) {
        hasilPenyakit = "Masalah Pernapasan Serius: [Batuk atau sulit bernapas] Segera dibawa ke dokter hewan dengan cepat.";
    }
    
    else if (G05 || G06) {
        hasilPenyakit = "Kucing mengalami [Flu Kucing] (Infeksi Saluran Pernapasan). Pastikan ia tetap hangat, hidung/mata bersih, dan minum.";
    }
    
    else if (G03 && G04) {
        hasilPenyakit = "Kucing mengalami [Gangguan Pencernaan (Muntah dan Diare)]. Jaga asupan air untuk menghindari dehidrasi.";
    }
    
    else if (G08 || G09) {
        hasilPenyakit = "Kemungkinan [Infeksi Jamur atau Kutu]. Perlu pemeriksaan kulit lebih lanjut untuk pengobatan spesifik.";
    }
    
    else if (!gejalaDipilih) {
        hasilPenyakit = "Silakan centang minimal satu gejala yang dialami oleh kucing Anda.";
    }
    else {
        hasilPenyakit = "Tidak ada kombinasi gejala serius yang dipilih. Amati terus kondisi kucing Anda dan segera konsultasi jika gejala memburuk.";
    }

    
    teksHasil.innerHTML = hasilPenyakit;

    
    const hasilDiagnosaElement = document.getElementById('hasil-diagnosa');
    if (hasilDiagnosaElement) {
        hasilDiagnosaElement.scrollIntoView({ behavior: 'smooth' });
    }
}