// Cerita Pendek Terbaik untuk Animasi AI — entry writer.
// Menulis satu cerita pendek Bahasa Indonesia (maksimal 1000 karakter)
// ke $MAKEFUN_OUTPUT_DIR/entry.txt agar dinilai oleh juri make.fun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `HUJAN YANG NAIK KE LANGIT

Di Kota Tirta, hujan tidak jatuh — ia naik. Tetes-tetes perak melesat dari genangan menuju awan, dan semua payung dibuka terbalik.

Sela, tujuh tahun, penjaga toko payung terkecil, punya satu payung merah yang tidak pernah ia jual. “Buat Ibu,” katanya, “kalau Ibu pulang lewat hujan.”

Ibu Sela adalah pelaut awan yang hilang tiga musim lalu.

Suatu sore, badai terbalik mengguncang kota. Atap-atap beterbangan ke langit. Sela berlari ke dermaga awan, memeluk payung merahnya. Di ujung dermaga, ia melihat cahaya kecil berjuang di antara tetes perak — perahu Ibu, bocor dan miring!

Sela membuka payung merahnya terbalik. Angin menangkapnya. Ia terangkat, melayang di atas kota, payungnya menjadi layar, tubuh kecilnya menjadi kemudi. Ia menambal perahu Ibu dengan syal rajutan neneknya.

Malam itu, untuk pertama kalinya, hujan di Tirta jatuh ke bumi — lembut, hangat — karena langit akhirnya mengembalikan apa yang ia pinjam: Ibu, dan keberanian Sela.`;

function main(): void {
  // Gerbang kompetisi: teks harus 1–1000 karakter; jaga batasnya di sini.
  if (STORY.length < 1 || STORY.length > 1000) {
    throw new Error(`Cerita di luar batas: ${STORY.length} karakter`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Buat direktori output bila perlu; jangan pernah menghapusnya (EBUSY).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
  console.log(`entry.txt ditulis (${STORY.length} karakter) ke ${outDir}`);
}

main();
