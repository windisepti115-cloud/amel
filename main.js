function ketik() {
  let nama = document.getElementById("nama").value;
  console.log("Nama diketik:", nama);
}

function nextStep(step) {
  document.getElementById("step" + step).style.display = "none";
  document.getElementById("step" + (step + 1)).style.display = "block";
}

function tampilkanBiodata() {
  document.getElementById("step4").style.display = "none";
  document.getElementById("hasil").style.display = "block";

  let nama = document.getElementById("nama").value;
  let umur = document.getElementById("umur").value;
  let alamat = document.getElementById("alamat").value;
  let tempat = document.getElementById("tempat").value;
  let tgl = document.getElementById("tgl").value;

  document.getElementById("hasilData").innerHTML =
    "Nama: " +
    nama +
    "<br>" +
    "Umur: " +
    umur +
    " Tahun<br>" +
    "Alamat: " +
    alamat +
    "<br>" +
    "TTL: " +
    tempat +
    ", " +
    tgl;

  let foto = document.getElementById("foto").files[0];
  if (foto) {
    document.getElementById("fotoPreview").src = URL.createObjectURL(foto);
  }

  alert("Biodata berhasil dibuat 💕");
}
