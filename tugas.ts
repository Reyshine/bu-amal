type Book = {
    id: number;
    judul: string;
    kategori: string;
    harga: number;
    stok: number;
};

const books: Book[] = [
    { id: 1, judul: "TS Dasar", kategori: "Pemrogramman", harga: 150000, stok: 10 },
    { id: 2, judul: "NestJS Lanjutan", kategori: "Web", harga: 200000, stok: 5 },
    { id: 3, judul: "Data Structures", kategori: "Ilmu Komputer", harga: 180000, stok: 8 },
    { id: 4, judul: "React Pemula", kategori: "Web", harga: 175000, stok: 12 },
];

// 1. Daftar Buku Berdasarkan Kategori
function byCategory(category: string): Book[] {
    return books.filter(b => b.kategori.toLowerCase() === category.toLowerCase());
}

console.log("Buku kategori Web:", byCategory("Web"));

// 2. Total Nilai Gudang (stok * harga)
const totalNilaiGudang = books.map(b => ({
    judul: b.judul,
    total: b.stok * b.harga
}));
console.log("Total Nilai Gudang:", totalNilaiGudang);

// 3. Tambahkan Stok untuk Penjualan Terbesar
function tambahStokTerbesar() {
    if (books.length === 0) return;
    let bukuTerbanyak = books.reduce((max, b) => b.stok > max.stok ? b : max, books[0] as Book);
    if (bukuTerbanyak) {
        bukuTerbanyak.stok += 10;
    }
}
tambahStokTerbesar();
console.log("Setelah tambah stok:", books);

// 4. Konversi ke Format Ringkas
const formatRingkas = books.map(b => `${b.judul} — Rp${b.harga} (Stok: ${b.stok})`);
console.log("Format Ringkas:", formatRingkas);

// 5. Menampilkan semua judul buku
books.forEach(b => console.log("Judul:", b.judul));
