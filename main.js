// komputer memilih angka acak dari 1 sampai 100
let angkarahasia = Math.floor(Math.random() * 100) + 1
let percobaan = 0

function cektebakan() {
  // ambil angka tebakan dari kotak teks input 
  let tebakan =  Number(document.getElementById('input-tebakan').value)
  
  // teks pesan hasil tebakan 
let pesan = document.getElementById('pesan-hasil')

// tambah jumlah percobaan tebakan 
percobaan = percobaan + 1

// menampilkan jumlah percobaan tebakan 
document.getElementById('teks-percobaan').innerText = percobaan 

// logika perbandingan angka rahasia dan angka tebakan 
if (tebakan == angkarahasia) {
  // tebakan cocok, tampilkan pesan bahwa tebakam benar 
  pesan.innerText = "🥳 TEBAKAN BENAR!"
} else if (tebakan > angkarahasia) {
  // tebakan lebih besar, tampilkan pesan bahwa tebakan terlalu besar 
  pesan.innerText = "terlalu BESAR! coba turunkan."
} else {
  // tebakan lebih kecil, tampilkan pesan bahwa tebakan terlalu kecil 
  pesan.innerText = "terlalu KECIL! coba naikan."
}
}