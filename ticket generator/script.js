document.getElementById("ticketForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const film = document.getElementById("film").value;
  const tanggal = document.getElementById("tanggal").value;
  const jam = document.getElementById("jam").value;

  if (!nama || !film || !tanggal || !jam) {
    alert("Lengkapi semua data sebelum memesan!");
    return;
  }

  const jadwal = `${tanggal} pukul ${jam}`;
  const ticketData = `Nama: ${nama}\nFilm: ${film}\nJadwal: ${jadwal}`;

  // Sembunyikan form dan tampilkan tiket
  document.querySelector(".container").classList.add("hidden");
  const ticketSection = document.getElementById("ticket");
  ticketSection.classList.remove("hidden");

  // Ubah judul konfirmasi dinamis
  document.getElementById("judulKonfirmasi").textContent =
    `Kamu membeli tiket dari "${film}"`;

  // Isi data tiket
  document.getElementById("outNama").textContent = nama;
  document.getElementById("outFilm").textContent = film;
  document.getElementById("outJadwal").textContent = jadwal;

  // Buat QR Code
  const qrcodeContainer = document.getElementById("qrcode");
  qrcodeContainer.innerHTML = "";
  new QRCode(qrcodeContainer, {
    text: ticketData,
    width: 150,
    height: 150
  });
});
