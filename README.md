# Türk Masalları Derlemesi — Final

Programlamaya Giriş dersi final projesi. Önceki dijital kitabın tasarımı, sekiz masalı, illüstrasyonları ve okuma özellikleri korunmuştur. Finalde **Masalların İzleri** bölümü eklenmiştir.

## Proje içeriği

- index.html: etkileşimli dijital kitap
- final.css ve final.js: yeni analiz bölümü ve canlı API
- Masal_Analizi.ipynb: Google Colab'da çalıştırılmış Python notebook'u
- masallar.json: sekiz masalın tam metinlerinden oluşan veri seti
- analiz.js: Colab'da oluşturulan analiz sonuçları
- kelime_bulutu.png, kelime_sikligi.png, masal_uzunluklari.png: Colab grafik çıktıları
- gorseller/: sekiz masalın illüstrasyonları

## Kullanım

Depoyu indirip index.html dosyasını tarayıcıda açın. "Masalların İzleri" bölümünde kelime sayıları, kelime bulutu, anahtar kelimeler ve yaklaşık okuma süreleri yer alır. API için internet bağlantısı gerekir.

## Metin analizi ve API

Google Colab üzerinde Python, Pandas, Matplotlib ve WordCloud kullanılarak sekiz masalın 4.270 kelimesi analiz edilmiştir. Çıktılar doğrudan web kitabının yeni bölümünü besler.

API: Türkçe Vikipedi / MediaWiki Action API. Bir konu seçildiğinde JSON yanıtı alınır, gelen açıklama kaynak bağlantısıyla kitapta gösterilir.

API dokümantasyonu: https://www.mediawiki.org/wiki/API:Cross-site_requests