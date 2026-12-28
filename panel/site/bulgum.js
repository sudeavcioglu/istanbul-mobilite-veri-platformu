bulgu(async () => {
  const gunler = (await yukle("sehir")).gunler;
  const hat = (await yukle("hat_detay"))["97T"];
  const enCok = hat.g.indexOf(Math.max(...hat.g));
  const haftaIci = toplam(hat.s[0]);
  const fark = hat.g[enCok] - haftaIci;

  return {
    baslik: `97T'nin en kalabalık günü: ${tarih(gunler[enCok].gun)}`,
    metin: [
      `Basınsitesi ile Taksim arasında çalışan 97T otobüsünde en yoğun gün ${tarih(gunler[enCok].gun)} oldu. O gün ${sayi(hat.g[enCok])} yolculuk yapıldı.`,
      `Olağan bir hafta içi gününde bu sayı ${sayi(haftaIci)}. En yoğun günde ${sayi(fark)} yolculuk daha fazla var.`,
    ],
    cubuk: {
      etiketler: gunler.map(g => tarih(g.gun)),
      veri: hat.g,
      birim: "yolculuk",
      renk: hat.g.map((n, i) => (i === enCok ? RENK.karayolu : "#c3cbe0")),
      aciklama: [["En kalabalık gün", RENK.karayolu], ["Diğer günler", "#c3cbe0"]],
    },
    not: "Ocak-Mart 2024, 97T hattının gün gün yolculukları.",
  };
});