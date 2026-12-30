
// ======================================
// BPJS LOGICCHECK
// PROGRAM LOGIKA INFORMATIKA
// ======================================


// FUNGSI MELINDUNGI INPUT TEKS
function aman(teks) {
    return teks.replace(/[&<>"']/g, function (karakter) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[karakter];
    });
}


// ======================================
// FUNGSI PEMERIKSAAN DATA
// ======================================

function periksa() {

    // Mengambil data peserta

    let nama = document.getElementById("nama").value.trim();
    let nomor = document.getElementById("nomor").value.trim();

    // Validasi input

    if (nama === "" || nomor === "") {
        alert("Nama dan nomor peserta contoh harus diisi!");
        return;
    }

    // Mengambil nilai proposisi

    let P = document.getElementById("P").checked;
    let Q = document.getElementById("Q").checked;
    let R = document.getElementById("R").checked;
    let S = document.getElementById("S").checked;


    // ======================================
    // RUMUS KONJUNGSI
    // L = P AND Q AND R AND S
    // ======================================

    let L = P && Q && R && S;


    // ======================================
    // HUKUM DE MORGAN
    // NOT(P AND Q AND R AND S)
    // = NOT P OR NOT Q OR NOT R OR NOT S
    // ======================================

    let deMorgan = !P || !Q || !R || !S;


    // ======================================
    // MENENTUKAN STATUS
    // ======================================

    let status;

    if (L) {
        status = "DATA LENGKAP (SIMULASI)";
    } else {
        status = "KRITERIA BELUM TERPENUHI";
    }


    // ======================================
    // MENENTUKAN ALASAN
    // ======================================

    let alasan = [];

    if (!P) {
        alasan.push("Status peserta tidak aktif.");
    }

    if (!Q) {
        alasan.push("Identitas atau data tidak valid.");
    }

    if (!R) {
        alasan.push("Iuran masih menunggak.");
    }

    if (!S) {
        alasan.push("Fasilitas kesehatan belum terdaftar.");
    }

    if (L) {
        alasan.push("Semua kriteria simulasi terpenuhi.");
    }


    // ======================================
    // PROSES PERHITUNGAN
    // ======================================

    let hasilLogika =
        Number(P) + " ∧ " +
        Number(Q) + " ∧ " +
        Number(R) + " ∧ " +
        Number(S);


    // ======================================
    // MENAMPILKAN HASIL
    // ======================================

    let hasil = document.getElementById("hasilBox");

    hasil.innerHTML = `

        <h3>${status}</h3>

        <b>DATA PESERTA</b><br>

        Nama: ${aman(nama)}<br>

        Nomor Contoh: ${aman(nomor)}

        <br><br>

        <b>NILAI KEBENARAN PROPOSISI</b><br>

        P = ${Number(P)}<br>
        Q = ${Number(Q)}<br>
        R = ${Number(R)}<br>
        S = ${Number(S)}

        <br><br>

        <b>PERHITUNGAN LOGIKA KONJUNGSI</b><br>

        L = P ∧ Q ∧ R ∧ S

        <br>

        L = ${hasilLogika}

        <br>

        Hasil L = ${Number(L)}

        <br><br>

        <b>HUKUM DE MORGAN</b><br>

        ¬P ∨ ¬Q ∨ ¬R ∨ ¬S

        <br>

        Hasil = ${Number(deMorgan)}

        <br><br>

        <b>ALASAN KEPUTUSAN</b><br>

        ${alasan.map(item => aman(item)).join("<br>")}

        <br><br>

        <b>KESIMPULAN</b><br>

        ${
            L
            ? "Semua proposisi bernilai benar (1). Hasil simulasi menunjukkan data lengkap."
            : "Terdapat proposisi bernilai salah (0). Hasil simulasi menunjukkan kriteria belum terpenuhi."
        }

    `;

    document.getElementById("hasil").scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// FUNGSI PENGUJIAN OTOMATIS
// ======================================

function uji(p, q, r, s) {

    document.getElementById("nama").value =
        "Peserta Contoh";

    document.getElementById("nomor").value =
        "000123456";

    document.getElementById("P").checked = Boolean(p);

    document.getElementById("Q").checked = Boolean(q);

    document.getElementById("R").checked = Boolean(r);

    document.getElementById("S").checked = Boolean(s);

    periksa();

}


// ======================================
// FUNGSI RESET DATA
// ======================================

function resetData() {

    document.getElementById("nama").value = "";

    document.getElementById("nomor").value = "";

    document.getElementById("P").checked = false;

    document.getElementById("Q").checked = false;

    document.getElementById("R").checked = false;

    document.getElementById("S").checked = false;

    document.getElementById("hasilBox").innerHTML =
        "Belum ada pemeriksaan. Silakan masukkan data dan periksa persyaratan.";

}
