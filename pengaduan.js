document.addEventListener('DOMContentLoaded', () => {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');
    const form1 = document.getElementById('form1');
    const form2 = document.getElementById('form2');

    let data = {};

    document.getElementById('nama').addEventListener('input', () => {
        const nama = document.getElementById('nama').value.trim();
        const initials = nama.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'AA';
        document.getElementById('page1Icon').textContent = initials;
        document.getElementById('page1Nama').textContent = nama || 'Nama Pengguna';
    });

    form1.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form1.checkValidity()) return;

        data.nama = document.getElementById('nama').value.trim();
        data.kontak = document.getElementById('kontak').value.trim();

        page1.classList.remove('active');
        page2.classList.add('active');
    });

    document.getElementById('backToPage1').addEventListener('click', () => {
        page2.classList.remove('active');
        page1.classList.add('active');
    });

    form2.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form2.checkValidity()) return;

        data.jenis = document.getElementById('jenis').value;
        data.deskripsi = document.getElementById('deskripsi').value.trim();

        const now = new Date();
        data.waktu = now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) +
            ' · ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        data.id = '#TRX-' + now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0') + '-001';
        data.initials = data.nama.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'AA';

        document.getElementById('previewIcon').textContent = data.initials;
        document.getElementById('previewNama').textContent = data.nama;
        document.getElementById('previewNama2').textContent = data.nama;
        document.getElementById('previewKontak').textContent = data.kontak;
        document.getElementById('previewWaktu').textContent = data.waktu;
        document.getElementById('previewJenis').textContent = 'Riwayat ' + data.jenis;
        document.getElementById('previewJenis2').textContent = data.jenis;
        document.getElementById('previewId').textContent = data.id;
        document.getElementById('previewDeskripsi').textContent = data.deskripsi;

        page2.classList.remove('active');
        page3.classList.add('active');
    });
    document.getElementById('downloadPdfBtn').addEventListener('click', () => {
        const element = document.getElementById('pdfContent').parentElement;
        const opt = {
            margin: [0.5, 0.5, 1, 0.5],
            filename: 'Pengaduan_' + data.nama.replace(/ /g, '_') + '.pdf',
            image: { type: 'jpeg', quality: 1 },
            html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
            jsPDF: { unit: 'cm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            const btn = document.getElementById('downloadPdfBtn');
            btn.innerHTML = '✓ Berhasil Diunduh';
            btn.style.backgroundColor = '#4caf50';
            btn.disabled = true;
            setTimeout(() => { btn.style.display = 'none'; }, 3000);
        });
    });
});