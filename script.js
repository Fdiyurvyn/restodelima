function pesanSekarang(){
    alert("Terima kasih telah memilih Resto Delima!");
}

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Pesan berhasil dikirim!");

    this.reset();
});