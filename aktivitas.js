document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.transaction-item');
    const searchInput = document.getElementById('searchInput');
    const sortButton = document.getElementById('sortButton');
    const sortIcon = document.getElementById('sortIcon');
    const overlay = document.getElementById('overlay');
    const bottomSheet = document.getElementById('bottomSheet');
    const closeSheet = document.getElementById('closeSheet');
    const viewDetailBtn = document.getElementById('viewDetailBtn');
    const mainPage = document.getElementById('mainPage');
    const detailPage = document.getElementById('detailPage');
    const downloadPage = document.getElementById('downloadPage');
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');

    let isAscending = false;
    let currentIndex = null;

    // Parse tanggal
    const parseDate = (text) => {
        const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, Mei: 4, Jun: 5, Jul: 6, Agu: 7, Sep: 8, Okt: 9, Nov: 10, Des: 11 };
        const [datePart] = text.split(' · ');
        const [day, mon, year] = datePart.split(' ');
        return new Date(year, months[mon], day);
    };

    // Sort
    sortButton.addEventListener('click', () => {
        isAscending = !isAscending;
        sortIcon.textContent = isAscending ? '▲' : '▼';
        const arr = Array.from(items);
        arr.sort((a, b) => {
            const da = parseDate(a.querySelector('.transaction-time').textContent);
            const db = parseDate(b.querySelector('.transaction-time').textContent);
            return isAscending ? da - db : db - da;
        });
        const list = document.getElementById('transactionList');
        arr.forEach(item => list.appendChild(item));
    });

    // Search
    searchInput.addEventListener('input', () => {
        const q = searchInput.value.toLowerCase().trim();
        items.forEach(item => {
            const name = item.querySelector('.transaction-name').textContent.toLowerCase();
            const time = item.querySelector('.transaction-time').textContent.toLowerCase();
            item.style.display = (q === '' || name.includes(q) || time.includes(q)) ? '' : 'none';
        });
    });

    // Klik item
    items.forEach(item => {
        item.addEventListener('click', () => {
            currentIndex = item.dataset.index;
            const icon = item.querySelector('.transaction-icon').textContent;
            const name = item.querySelector('.transaction-name').textContent;
            const time = item.querySelector('.transaction-time').textContent;
            const amount = item.querySelector('.transaction-amount').textContent;
            const jenis = amount.includes('Scanner') ? 'Scanner' : amount.includes('Game') ? 'Game' : 'Laporan';

            document.getElementById('popupIcon').textContent = icon;
            document.getElementById('popupName').textContent = name;
            document.getElementById('popupTime').textContent = time;
            document.getElementById('popupType').textContent = 'Riwayat ' + jenis;

            overlay.classList.add('active');
            bottomSheet.classList.add('active');
        });
    });

    // Tutup popup
    const closePopup = () => {
        overlay.classList.remove('active');
        bottomSheet.classList.remove('active');
    };
    closeSheet.onclick = overlay.onclick = closePopup;

    // Ke halaman detail
    viewDetailBtn.onclick = () => {
        const item = document.querySelector(`.transaction-item[data-index="${currentIndex}"]`);
        const icon = item.querySelector('.transaction-icon').textContent;
        const name = item.querySelector('.transaction-name').textContent;
        const time = item.querySelector('.transaction-time').textContent;
        const amount = item.querySelector('.transaction-amount').textContent;
        const jenis = amount.includes('Scanner') ? 'Scanner' : amount.includes('Game') ? 'Game' : 'Laporan';

        document.getElementById('detailIcon').textContent = icon;
        document.getElementById('detailName').textContent = name;
        document.getElementById('detailName2').textContent = name;
        document.getElementById('detailTime').textContent = time;
        document.getElementById('detailJenis').textContent = jenis;
        document.getElementById('detailTypeText').textContent = 'Riwayat ' + jenis;

        closePopup();
        mainPage.classList.remove('active');
        detailPage.classList.add('active');
    };

    // Ke halaman unduh
    document.getElementById('goDownload').onclick = () => {
        document.getElementById('downloadIcon').textContent = document.getElementById('detailIcon').textContent;
        document.getElementById('downloadName').textContent = document.getElementById('detailName').textContent;
        document.getElementById('downloadName2').textContent = document.getElementById('detailName2').textContent;
        document.getElementById('downloadTime').textContent = document.getElementById('detailTime').textContent;
        document.getElementById('downloadJenis').textContent = document.getElementById('detailJenis').textContent;
        document.getElementById('downloadTypeText').textContent = document.getElementById('detailTypeText').textContent;

        detailPage.classList.remove('active');
        downloadPage.classList.add('active');
    };

    // Unduh PDF → tombol menghilang setelah sukses
    downloadPdfBtn.onclick = () => {
        const element = document.getElementById('pdfContent');
        const namaFile = 'Riwayat_' + document.getElementById('downloadName').textContent.replace(/ /g, '_') + '.pdf';

        const opt = {
            margin: 1,
            filename: namaFile,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'cm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            // Setelah berhasil download
            downloadPdfBtn.textContent = '✓ Berhasil Diunduh';
            downloadPdfBtn.style.backgroundColor = '#4caf50';
            downloadPdfBtn.disabled = true;

            // Hilangkan tombol setelah 3 detik
            setTimeout(() => {
                downloadPdfBtn.style.display = 'none';
            }, 3000);
        });
    };

    // Navigasi kembali
    document.getElementById('backToMain').onclick = () => {
        detailPage.classList.remove('active');
        mainPage.classList.add('active');
    };
    document.getElementById('backToDetail').onclick = () => {
        downloadPage.classList.remove('active');
        detailPage.classList.add('active');
    };
    document.getElementById('backButton').onclick = () => alert('Kembali');
});