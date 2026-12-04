// Cerita Pendek Terbaik untuk Animasi AI — entry for
// u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
// Writes one original short story (Indonesian) to /output/entry.txt.
// Node 22, standard library only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY = `Setiap hujan turun, Mbok Sari melipat surat-surat cinta lamanya menjadi perahu kertas. Surat pertama dari Darma, 1968. Surat terakhir, 1994 — tahun perahu nelayan itu tak pernah kembali.

Dengan tangan yang gemetar ia meletakkan perahu-perahu itu di selokan depan rumah, menontonnya berlayar menjauh di antara daun mangga dan bungkus permen, sampai hujan reda dan jalanan kembali sepi.

Sore itu hujan sudah berhenti. Air selokan nyaris diam — ketika sebuah perahu berlayar melawan arus.

Perahu itu berhenti tepat di depan kakinya, basah tapi utuh. Dengan napas tertahan ia membukanya. Di dalamnya, tulisan tangan yang ia kenali lebih dari namanya sendiri: "Aku sudah sampai di laut yang tenang. Jangan menunggu di jendela lagi, Sayang."

Mbok Sari tersenyum. Ia melipat satu perahu terakhir — dari kertas kosong — dan melepaskannya ke selokan. Lalu ia masuk ke rumah, menyalakan lampu teras, dan untuk pertama kalinya dalam tiga puluh tahun, menutup jendela tanpa menoleh ke laut.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(`wrote /output/entry.txt (${[...STORY].length} chars)`);
