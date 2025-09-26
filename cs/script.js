// Minta nama ketika user buka web
let nama1 = prompt("Silakan isi nama Anda:");

// Jika user isi nama, tampilkan di halaman
if (nama1) {
  document.getElementById("welcome-text").textContent = 'Selamat Datang '+ nama1;
}

 document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault(); // cegah reload halaman

    // Ambil data dari input
    let nama = document.getElementById("input_nama").value;
    let ttl = document.getElementById("input_ttl").value;
    let pesan = document.getElementById("isipesan").value;
    let seks = document.querySelector('input[name="seg"]:checked')?.value;
    if (!nama ) {
        document.getElementById("warm1").textContent = 'nama harus ada';
        return;
    }
    else if(!ttl){
        document.getElementById("warm2").textContent = 'tanggal lahir harus ada';
    }
    else if(!pesan){
            document.getElementById("warm4").textContent = 'pesan harus ada';
    }
    else if(!seks){
document.getElementById("warm3").textContent = 'jenis kelamin harus ada';
    }
    // Ambil waktu hari ini
    let today = new Date();
    let tanggal = today.toLocaleDateString();
    let jam = today.toLocaleTimeString();

    // Masukkan ke card
    document.getElementById("hari_ini").textContent = tanggal + " " + jam;
    
    document.getElementById("nama2").textContent = nama;
   
    document.getElementById("ttl").textContent = ttl;
    document.getElementById("segg").textContent = seks;
    document.getElementById("pesan").textContent = pesan;
     console.log(nama);
     console.log(seks);
     console.log(pesan);

  });