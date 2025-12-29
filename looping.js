/* 
    1. Looping For
    2. Nilai Awal
    3. Nilai Akhir
    4. Increment / Decrement
*/

for (let i = 0; i < 10; i++) {
    console.log(`Looping ke- ${i}`);
}

/* 
    1. Looping While
    2. Menjalankan Kode Selama Kondisi Terpenuhi
    3. Dicek Dulu Lalu Dijalankan
*/

let nilai = 0;
while ( nilai < 5 ) {
    console.log(nilai);
    nilai++;
}

/* 
    1. Looping Do While
    2. Menjalankan Kode Selama Kondisi Terpenuhi
    3. Dijalankan Dulu Lalu Dicek
*/
let input
let password = "admin123";
do {
    input = prompt( "Masukan Password" );
} while (input != password);