/* 
    1. JIka nilainya > 90 = A
    2. Jika nilainya > 70 = B
    3. JIka nilainya > 60 = C
    4. JIka nilainya < 60 = D
*/

const nilai = 100;
let grade;
if ( nilai > 90 && nilai <= 100 ) {
    grade = "A";
    console.log( "A" );
} else if ( nilai > 70 && nilai <= 90 ) {
    grade = "B";
    console.log( "B" );
} else if ( nilai > 60 && nilai <= 70) {
    grade = "C";
    console.log( "C" );
} else if ( nilai < 60 && nilai >= 0 ) {
    grade = "D";
    console.log( "D" );
} else {
    console.log( "Nilai Tidak Valid" );
};

switch (grade) {
    case "A":
        console.log( "Sangat Baik" );
        break;

    case "B":
        console.log( "Baik" );
        break;

    case "C":
        console.log( "Cukup" );
        break;

    case "D":
        console.log( "Kurang Baik" );
        break

    default:
        "Grade Tidak Valid"
        break;
};

// Operator Ternary
const age = 19;
const status = age > 21 ? "Dewasa" : "Belum Dewasa";
console.log(status);
