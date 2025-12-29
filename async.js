/* 
    secara dasar javascript adalah asyncronous
    atau bisa di sebut denagan single thread.

    setTimeOUt itu digunakan untuk asyncronous
    penggunaannya untuk mengatur waktu yang akan 
    di lakukan dengan cara fleksibel.
*/

/* 
    * Promise terdapat 3 status :
    * 1. Pending (tertunda)
    * 2. Fullfilled / resolved (terpenuhi)
    * 3. Rejected (ditolak)
*/

function rebusAir() {
 return new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve( "Rebus Air" );
    }, 3000);
 });   
};

function masakMie() {
 return new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve( "Masak Mie" );
    }, 2000);
 })   
};

function makanMie() {
 return new Promise((resolve, reject) => {
     setTimeout(() => {
        resolve( "Makan Mie" );
    }, 4000);
 })  
};

// // Ini disebut dengan callback hell
// rebusAir(() => {
//     masakMie(() => {
//         makanMie();
//     });
// });

// ==========================================================
// INi untuk then catch (pengelolaan asyncronous promise)
// ==========================================================
// rebusAir()
//     .then((outRebus) => {
//         console.log(outRebus); 
//         return masakMie();
//     })
//     .then((outMasak) => {
//         console.log(outMasak);
//         return makanMie();
//     })
//     .then((outMakan) => {
//         console.log(outMakan); 
//     })
//     .catch((error) => {
//         console.log(`Gagal ${error}`);
//     });
// =============================================================

// =============================================================
// Ini async await untuk mengelola promise asyncronous
// =============================================================
async function buatMie() {
    try {
        const outRebus = await rebusAir();
        console.log(outRebus);

        const outMasak = await masakMie();
        console.log(outMasak);
        
        const outMakan = await makanMie();
        console.log(outMakan);
    } catch (error) {
        console.log(`Gagal: ${error}`);  
    };
};
buatMie();
// ===============================================================