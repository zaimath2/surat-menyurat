// Data awal dari localStorage
let suratMasuk = JSON.parse(localStorage.getItem('esurat_masuk')) || [];
let suratKeluar = JSON.parse(localStorage.getItem('esurat_keluar')) || [];
let settings = JSON.parse(localStorage.getItem('esurat_settings')) || {
  nama: 'SMAN Nusantara',
  alamat: 'Jl. Pendidikan No. 1, Makassar',
  kontak: 'Telp. (0411) 123456 | Email: info@smannusantara.sch.id',
  kepsek: 'Dr. Budi Santoso, M.Pd.',
  nip: '19750101 200003 1 001'
};

// Navigasi Tab
function showTab(tabName, btn) {
  document.querySelectorAll('.tab-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  if (btn) btn.classList.add('active');
}

// Render seluruh tampilan
function renderAll() {
  // Update Nama Sekolah di Sidebar & Form Settings
  document.getElementById('sidebarSchoolName').textContent = settings.nama;
  document.getElementById('setNama').value = settings.nama;
  document.getElementById('setAlamat').value = settings.alamat;
  document.getElementById('setKontak').value = settings.kontak;
  document.getElementById('setKepsek').value = settings.kepsek;
  document.getElementById('setNip').value = settings.nip;

  // Update Statistik Dashboard
  document.getElementById('statMasuk').textContent = suratMasuk.length;
  document.getElementById('statKeluar').textContent = suratKeluar.length;
  document.getElementById('statTotal').textContent = suratMasuk.length + suratKeluar.length;

  // Render Tabel Surat Masuk
  const tbodyMasuk = document.getElementById('tbodyMasuk');
  tbodyMasuk.innerHTML = suratMasuk.length ? '' : '<tr><td colspan="6" style="text-align:center;color:#64748b;">Belum ada data surat masuk.</td></tr>';
  suratMasuk.forEach((item, index) => {
    tbodyMasuk.innerHTML += `
      <tr>
        <td>${item.nomor}</td>
        <td>${item.tanggal}</td>
        <td>${item.pengirim}</td>
        <td>${item.perihal}</td>
        <td>${item.disposisi || '-'}</td>
        <td>
          <button class="btn-sm btn-delete" onclick="hapusMasuk(${index})">Hapus</button>
        </td>
      </tr>
    `;
  });

  // Render Tabel Surat Keluar
  const tbodyKeluar = document.getElementById('tbodyKeluar');
  tbodyKeluar.innerHTML = suratKeluar.length ? '' : '<tr><td colspan="5" style="text-align:center;color:#64748b;">Belum ada data surat keluar.</td></tr>';
  suratKeluar.forEach((item, index) => {
    tbodyKeluar.innerHTML += `
      <tr>
        <td>${item.nomor}</td>
        <td>${item.tanggal}</td>
        <td>${item.tujuan}</td>
        <td>${item.perihal}</td>
        <td>
          <button class="btn-sm btn-print" onclick="cetakSurat(${index})">Cetak</button>
          <button class="btn-sm btn-delete" onclick="hapusKeluar(${index})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

// Tambah Surat Masuk
document.getElementById('formMasuk').addEventListener('submit', function(e) {
  e.preventDefault();
  suratMasuk.unshift({
    nomor: document.getElementById('inNomor').value,
    tanggal: document.getElementById('inTanggal').value,
    pengirim: document.getElementById('inPengirim').value,
    perihal: document.getElementById('inPerihal').value,
    disposisi: document.getElementById('inDisposisi').value
  });
  localStorage.setItem('esurat_masuk', JSON.stringify(suratMasuk));
  this.reset();
  renderAll();
});

// Tambah Surat Keluar
document.getElementById('formKeluar').addEventListener('submit', function(e) {
  e.preventDefault();
  suratKeluar.unshift({
    nomor: document.getElementById('outNomor').value,
    tanggal: document.getElementById('outTanggal').value,
    tujuan: document.getElementById('outTujuan').value,
    perihal: document.getElementById('outPerihal').value,
    isi: document.getElementById('outIsi').value
  });
  localStorage.setItem('esurat_keluar', JSON.stringify(suratKeluar));
  this.reset();
  renderAll();
});

// Simpan Pengaturan Sekolah
document.getElementById('formSettings').addEventListener('submit', function(e) {
  e.preventDefault();
  settings = {
    nama: document.getElementById('setNama').value,
    alamat: document.getElementById('setAlamat').value,
    kontak: document.getElementById('setKontak').value,
    kepsek: document.getElementById('setKepsek').value,
    nip: document.getElementById('setNip').value
  };
  localStorage.setItem('esurat_settings', JSON.stringify(settings));
  renderAll();
  alert('Pengaturan sekolah berhasil disimpan!');
});

// Hapus Data
function hapusMasuk(index) {
  if (confirm('Hapus surat masuk ini?')) {
    suratMasuk.splice(index, 1);
    localStorage.setItem('esurat_masuk', JSON.stringify(suratMasuk));
    renderAll();
  }
}

function hapusKeluar(index) {
  if (confirm('Hapus surat keluar ini?')) {
    suratKeluar.splice(index, 1);
    localStorage.setItem('esurat_keluar', JSON.stringify(suratKeluar));
    renderAll();
  }
}

// Cetak Surat Keluar
function cetakSurat(index) {
  const s = suratKeluar[index];
  const printArea = document.getElementById('printArea');
  printArea.innerHTML = `
    <div class="kop-surat">
      <h2>${settings.nama}</h2>
      <p>${settings.alamat}</p>
      <p>${settings.kontak}</p>
    </div>
    <div class="surat-meta">
      <p><strong>Nomor</strong> : ${s.nomor}</p>
      <p><strong>Tanggal</strong> : ${s.tanggal}</p>
      <p><strong>Perihal</strong> : ${s.perihal}</p>
      <br>
      <p>Kepada Yth.<br><strong>${s.tujuan}</strong><br>di Tempat</p>
    </div>
    <div class="surat-isi">
      <p>${s.isi.replace(/\n/g, '<br>')}</p>
    </div>
    <div class="ttd-box">
      <p>Kepala Sekolah,</p>
      <div class="ttd-space"></div>
      <p><strong><u>${settings.kepsek}</u></strong><br>NIP. ${settings.nip}</p>
    </div>
  `;
  window.print();
}

// Inisialisasi saat halaman dimuat
renderAll();
