# Defter

Bilgisayar mühendisliği dersleri ve teknik eğitimler için Türkçe wiki. [Eğitimler dizini](docs/egitimler/index.md) çip tasarımı modüllerine bağlantı verir. Sayfalar `docs/` altında Markdown olarak yazılır ve VitePress ile derlenir.

## Yerel önizleme

Node.js 24 ve npm ile repo kökünde çalıştırın.

```sh
npm ci
npm run docs:dev
```

Geliştirme adresi varsayılan olarak `http://localhost:5173/defter/`. Üretim çıktısını oluşturup yerelde görmek için aşağıdaki komutları çalıştırın ve `http://localhost:4173/defter/` adresini açın.

```sh
npm run docs:build
npm run docs:preview
```

## Yeni not ekleme

1. [Program dizininden](docs/programlar/index.md) ilgili programı bulun. Bilgisayar organizasyonu için `docs/programlar/tedu-cmpe-ug/cmpe361/`, gelişmiş bilgisayar mimarileri için `docs/programlar/hu-ceng-grad/cmp634/`, doğal dil işleme için [CMP711](docs/programlar/hu-ceng-grad/cmp711/index.md), derin öğrenme için [CMP784](docs/programlar/hu-ceng-grad/cmp784/index.md) ders dizinini kullanın.
2. Konu zaten işlendiyse ders dizininden mevcut sayfaya bağlantı verin. Yeni bir konuysa kaynak geldikten sonra ders dizinine küçük harfli, tireli bir `.md` dosyası ekleyin. Başlık sırası ve kaynak gösterimi için [AGENTS.md](AGENTS.md) dosyasını izleyin. CMP711 ve CMP784 konu sayfaları sunum sırasını ve bu dosyadaki özel başlık düzenini izler.
3. Ders dizinine ve [sol menü yapılandırmasına](docs/.vitepress/config.mts) konu bağlantısını ekleyin. Dersin ilk notuysa ders sayfasındaki ve programın ders tablosundaki durumu `Notlar var` olarak güncelleyin.
4. Eğitim programı geldiğinde [çip tasarımı modül dizinindeki](docs/egitimler/cip-tasarimi/index.md) başlıkları ve sol menüdeki modül adlarıyla sırasını programla eşleştirin.
5. `npm run docs:build` çalıştırın. Yerel önizlemede bölüm menülerini, konu başlıklarını ve ilgili konu bağlantılarını kontrol edin.

## GitHub Pages

Site `/defter/` altında çalışacak şekilde yapılandırıldı. Repo ayarlarında **Settings → Pages → Build and deployment → Source** alanında **GitHub Actions** seçili olmalıdır. [Yayın iş akışı](.github/workflows/deploy.yml) `main` güncellendiğinde veya Actions sekmesinden elle başlatıldığında çalışır ve `docs/.vitepress/dist` çıktısını yayınlar. [GitHub Pages yayın kaynağı belgeleri](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Derleme, eski `/lisans/`, `/lisansustu/` ve `/cip-tasarimi/` adresleri için [statik yönlendirme sayfalarını](docs/.vitepress/redirects.mts) oluşturur. Tarayıcı, adresin sorgusunu ve başlık bağlantısını yeni adrese taşır.

## İçerik lisansı ve atıf

CC BY-SA 4.0, yalnızca Defter yazarının lisanslama hakkına sahip olduğu ve ilgili sayfada açıkça lisans bildirimi bulunan özgün notlar için geçerlidir. Bildirim, sayfanın sonunda lisanslanan metnin kapsamını, yazar adını ve lisans bağlantısını gösterir. [CC BY-SA 4.0 resmî lisansı](https://creativecommons.org/licenses/by-sa/4.0/).

### Örnek atıf

Aşağıdaki atıf kurgusal bir sayfa içindir. Lisanslı bir notu paylaşırken sayfa başlığını, yazarı, özgün URL’yi ve lisans bağlantısını verin. Uyarlama yaptıysanız değişikliği belirtin. [Creative Commons’ın atıf örnekleri](https://wiki.creativecommons.org/Recommended_practices_for_attribution).

> Deniz Kaya, “[Örnek ders notu](https://example.org/defter/ornek-not.html)”, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Değişiklik bilgisi — Örnekler kısaltıldı.

### Üçüncü taraf materyalleri, site kodu ve yazı tipi

- **Alıntılar ve görseller.** Üçüncü taraf materyalleri kendi lisans veya izin koşullarına tabidir. Alıntının yanında veya görsel açıklamasında eser adı, hak sahibi ve kullanım koşulları, özgün kaynak ve lisans bağlantılarıyla birlikte verilir. Lisans bilgisi doğrulanamayan kaynaklar inceleme listesinde işaretlenir.
- **Ana sayfa görseli.** Kalem ve defter görseli Defter için ImageGen ile üretildi. Görsel için bir yeniden kullanım lisansı belirtilmemiştir. [Kalem ve defter görseli](docs/public/images/defter-kalem.webp).
- **Site kodu.** Defter’in özgün site kodu için depo genelinde bir yeniden kullanım lisansı verilmemiştir. Üçüncü taraf yazılım bağımlılıkları kendi lisanslarına tabidir.
- **Playwrite AU SA.** Yazı tipi SIL Open Font License 1.1 kapsamında sunulur. [Playwrite AU SA lisans metni (OFL.txt)](docs/public/fonts/playwrite-au-sa/OFL.txt).

### Hak sahipliği incelemesi

Aşağıdaki notlara lisans bildirimi eklenmeden önce belirtilen materyallerin hak sahipliği ve kullanım koşulları doğrulanmalıdır.

| Sayfa | İncelenecek materyal |
| --- | --- |
| [Önbellek Mimarisi ve Adres Bitleri](docs/programlar/hu-ceng-grad/cmp634/onbellek-mimarisi-ve-adres-bitleri.md) | `CMP634_MidtermNote1.pdf` kaynaklı örnek ve anlatım. PDF’nin hak sahibi ve lisansı depoda belirtilmemiş. |
| [Cache Performansı ve AMAT](docs/programlar/hu-ceng-grad/cmp634/cache-performansi-ve-amat.md) | `CMP634_MidtermNote1.pdf` kaynaklı hesaplama örneği ve model. |
| [Sanal Bellek ve TLB](docs/programlar/hu-ceng-grad/cmp634/sanal-bellek-ve-tlb.md) | `CMP634_MidtermNote1.pdf` kaynaklı adres ve gecikme örnekleri. |
| [MIPS Adresleme ve Bellek Erişimi](docs/programlar/hu-ceng-grad/cmp634/mips-adresleme-ve-bellek-erisimi.md) | `CMPE634_MidtermNote3-3.pdf` kaynaklı komut örnekleri. PDF’nin hak sahibi ve lisansı depoda belirtilmemiş. |
| [Komut Boru Hattı ve Tehlikeler](docs/programlar/hu-ceng-grad/cmp634/komut-boru-hatti-ve-tehlikeler.md) | `CMPE634_MidtermNote2.pdf` kaynaklı zamanlama ve tehlike örnekleri. PDF’nin hak sahibi ve lisansı depoda belirtilmemiş. |
| [Fare beyni örneğinden AnnData’ya](docs/arastirma/tek-hucre-ve-mekansal-transkriptomik/fare-beyni-orneginden-anndata-ya.md) | Öğretim amaçlı 6 × 5 tablonun yeniden kullanım koşulları henüz kayda geçirilmemiş. |
