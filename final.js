// Colab'da hesaplanan sonuçlar analiz.js dosyasından geliyor.
function analizSol() {
  const veri = window.MASAL_ANALIZ;
  const enUzun = Math.max(...veri.masallar.map(m => m.kelime));
  let grafik = "";
  for (let masal of veri.masallar) {
    let oran = masal.kelime / enUzun * 100;
    grafik += `<div class="analiz-satir">
      <div class="analiz-etiket"><span>${masal.isim}</span><b>${masal.kelime}</b></div>
      <div class="analiz-cubuk"><span style="width:${oran}%"></span></div>
    </div>`;
  }
  return `<p class="bolum-etiketi">ARAŞTIRMA DEFTERİ • 01</p>
    <h2>Masalların İzleri</h2>
    <p>Sekiz masalın anlatılarını kelimeler üzerinden keşfedelim.</p>
    <div class="ozet-sayi"><span><strong>${veri.masallar.length}</strong>Masal</span>
    <span><strong>${veri.toplam.toLocaleString("tr-TR")}</strong>Kelime</span></div>
    <h3>Masal uzunlukları</h3>${grafik}
    <p>Çubuklar, masalların tam metinlerindeki kelime sayılarını karşılaştırır.</p>`;
}

function analizSag() {
  let secenekler = "";
  window.MASAL_ANALIZ.masallar.forEach((m, i) => {
    secenekler += `<option value="${i}">${m.isim}</option>`;
  });
  return `<p class="bolum-etiketi">ARAŞTIRMA DEFTERİ • 02</p>
    <h2>Kelimeden kültüre</h2>
    <h3>En sık kullanılan kelimeler</h3>
    <img class="kelime-bulutu" src="kelime_bulutu.png" alt="Sekiz masalın en sık kullanılan kelimelerinden oluşturulmuş kelime bulutu">
    <p class="bulut-aciklama">Kelime büyüklüğü tekrar sıklığını gösterir.</p>
    <h3>Masala göre anahtar kelimeler</h3>
    <select id="masalSec">${secenekler}</select>
    <p id="anahtarlar"></p>
    <div class="api-kutu"><h3>Masal kültürünü keşfet</h3>
    <p>Türkçe Vikipedi'den canlı bilgi al.</p>
    <select id="apiKonu"><option>Masal</option><option>Keloğlan</option><option>Padişah</option></select>
    <button id="apiGetir">Bilgi getir</button>
    <p id="apiSonuc" aria-live="polite">Bir konu seç ve bilgi getir.</p>
    <a id="apiKaynak" href="#" target="_blank" rel="noopener" hidden>Vikipedi'de oku ↗</a></div>`;
}

// Masal seçildiğinde notebook'tan gelen anahtar kelimeler gösterilir.
function analizButonlari() {
  const liste = document.getElementById("masalSec");
  function guncelle() {
    const masal = window.MASAL_ANALIZ.masallar[Number(liste.value)];
    document.getElementById("anahtarlar").textContent =
      masal.anahtarlar.map(k => k[0]).join(" · ") + " | Yaklaşık " + Math.ceil(masal.kelime / 200) + " dk okuma";
  }
  liste.onchange = guncelle;
  guncelle();
  document.getElementById("apiGetir").onclick = bilgiGetir;
}

// MediaWiki API: internetten JSON verisi al, gelen özeti sayfada göster.
async function bilgiGetir() {
  const konu = document.getElementById("apiKonu").value;
  const sonuc = document.getElementById("apiSonuc");
  const kaynak = document.getElementById("apiKaynak");
  kaynak.hidden = true;
  sonuc.textContent = "Bilgi yükleniyor...";
  const adres = "https://tr.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&exchars=420&redirects=1&format=json&formatversion=2&origin=*&titles=" + encodeURIComponent(konu);
  try {
    const cevap = await fetch(adres);
    if (!cevap.ok) throw new Error("Bağlantı hatası");
    const veri = await cevap.json();
    const sayfa = veri.query.pages[0];
    if (!sayfa.extract) {
      sonuc.textContent = "Bu konu için bilgi bulunamadı.";
      return;
    }
    sonuc.textContent = sayfa.extract;
    kaynak.href = "https://tr.wikipedia.org/wiki/" + encodeURIComponent(sayfa.title.replaceAll(" ", "_"));
    kaynak.hidden = false;
  } catch (hata) {
    sonuc.textContent = "Bilgi alınamadı. İnternet bağlantısını kontrol edip tekrar dene.";
  }
}
