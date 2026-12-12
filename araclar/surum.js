// Dosya sürümlerini günceller (tarayıcı/service worker eski dosyayı kullanmasın diye).
// Kullanım: node araclar/surum.js   — bir dosyayı değiştirdikten sonra commit'ten önce çalıştır.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const kok = path.join(__dirname, "..");
const ozet = f => crypto.createHash("sha1").update(fs.readFileSync(path.join(kok, f))).digest("hex").slice(0, 10);
// 1) JS dosyaları: boot.js içindeki sıralı liste
const bootYol = path.join(kok, "frontend/js/boot.js");
let boot = fs.readFileSync(bootYol, "utf8");
const blok = boot.match(/\/\/DOSYALAR:BASLA\n([\s\S]*?)\/\/DOSYALAR:BIT/);
const dosyalar = [...blok[1].matchAll(/\["([^"]+)"/g)].map(m => m[1]);
const yeni = dosyalar.map(d => {
  if (!fs.existsSync(path.join(kok, "frontend/js", d))) throw new Error("Dosya yok: " + d);
  return `  ["${d}", "${ozet("frontend/js/" + d)}"],\n`;
}).join("");
boot = boot.replace(blok[0], "//DOSYALAR:BASLA\n" + yeni + "//DOSYALAR:BIT");
fs.writeFileSync(bootYol, boot);
// 2) index.html: CSS ve boot.js bağlantıları
const idxYol = path.join(kok, "index.html");
let idx = fs.readFileSync(idxYol, "utf8");
idx = idx.replace(/href="(frontend\/css\/[^"?]+)(\?v=[^"]*)?"/g, (_, f) => `href="${f}?v=${ozet(f)}"`);
idx = idx.replace(/src="frontend\/js\/boot\.js(\?v=[^"]*)?"/, () => `src="frontend/js/boot.js?v=${ozet("frontend/js/boot.js")}"`);
fs.writeFileSync(idxYol, idx);
console.log(dosyalar.length + " JS dosyası ve CSS sürümleri güncellendi.");
