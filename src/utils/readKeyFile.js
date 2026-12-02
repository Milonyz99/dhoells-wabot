// Baca file kunci dari disk. Kalau file tidak ada atau tidak bisa dibaca,
// kembalikan string kosong supaya pemanggil tetap jalan dengan fitur
// terkait nonaktif, bukan crash. Dipakai config.js untuk kunci Agnes;
// src/utils/netraCore.js punya salinan lokal dengan perilaku yang sama.
function readKeyFile(path) {
  try {
    return require("fs").readFileSync(path, "utf8").trim();
  } catch (_) {
    return "";
  }
}

module.exports = readKeyFile;
