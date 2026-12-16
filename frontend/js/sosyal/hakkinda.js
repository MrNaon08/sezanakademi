/* Sezan Akademi – Ayarlar › Hakkında: sosyal medya / kanal düğmeleri */
// Link boşsa o düğme gösterilmez.
const SZ_SOSYAL = [
  { ad: "Instagram", alt: "@sezanakademi", ikon: "📸", url: "https://www.instagram.com/sezanakademi/", renk: "linear-gradient(90deg,#f58529,#dd2a7b,#8134af)", yazi: "Takip et" },
  { ad: "YouTube", alt: "Ders videoları", ikon: "▶️", url: "https://youtube.com/@sezanakademioffical", renk: "#e62117", yazi: "Abone ol" },
  { ad: "WhatsApp Kanalı", alt: "Duyurular", ikon: "💬", url: "https://whatsapp.com/channel/0029Vb7ze53Chq6SPpofqa30", renk: "#1fa855", yazi: "Katıl" }
];

const SzHakkinda = () => {
  const l = SZ_SOSYAL.filter(s => s.url);
  return e.createElement("div", { className: "bg-slate-900/70 border border-white/10 rounded-3xl p-5 space-y-3" },
    e.createElement("p", { className: "font-black text-white" }, "📢 Bizi takip et"),
    e.createElement("p", { className: "text-xs text-white/60" }, "Sezan Akademi – 1-8. sınıf online eğitim. Bizi takip et, kanalımıza katıl! \"Sezan\" A harfiyle yazılır."),
    l.map(s => e.createElement("a", {
      key: s.ad, href: s.url, target: "_blank", rel: "noopener",
      className: "flex items-center gap-3 p-3 rounded-2xl text-white font-bold active:scale-95 transition",
      style: { background: s.renk }
    },
      e.createElement("span", { className: "text-2xl" }, s.ikon),
      e.createElement("span", { className: "flex-1" }, s.ad, e.createElement("span", { className: "block text-xs font-medium opacity-80" }, s.alt)),
      e.createElement("span", { className: "text-xs bg-white/20 px-3 py-1 rounded-full" }, s.yazi))),
    e.createElement("a", { href: "/sezan-akademi.html", target: "_blank", className: "block text-center text-xs text-indigo-300 underline" }, "Sezan Akademi nedir?"));
};
