# Defter

Bilgisayar mühendisliği dersleri ve çip tasarımı için Türkçe teknik wiki. Sayfalar `docs/` altında Markdown olarak yazılır ve VitePress ile derlenir.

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

1. [Program dizininden](docs/programlar/index.md) ilgili programı bulun. Bilgisayar organizasyonu için `docs/programlar/tedu-cmpe-ug/cmpe361/`, gelişmiş bilgisayar mimarileri için `docs/programlar/hu-ceng-grad/cmp634/` altındaki `index.md` dosyasını kullanın.
2. Konu zaten işlendiyse ders dizininden mevcut sayfaya bağlantı verin. Yeni bir konuysa kaynak geldikten sonra ders dizinine küçük harfli, tireli bir `.md` dosyası ekleyin. Başlık sırası ve kaynak gösterimi için [AGENTS.md](AGENTS.md) dosyasını izleyin.
3. Ders dizinine ve [sol menü yapılandırmasına](docs/.vitepress/config.mts) konu bağlantısını ekleyin. Dersin ilk notuysa ders sayfasındaki ve programın ders tablosundaki durumu `Notlar var` olarak güncelleyin.
4. Eğitim programı geldiğinde [modül dizinindeki](docs/cip-tasarimi/index.md) başlıkları ve sol menüdeki modül adlarıyla sırasını programla eşleştirin.
5. `npm run docs:build` çalıştırın. Yerel önizlemede bölüm menülerini, konu başlıklarını ve ilgili konu bağlantılarını kontrol edin.

## GitHub Pages

Site `/defter/` altında çalışacak şekilde yapılandırıldı. Repo ayarlarında **Settings → Pages → Build and deployment → Source** alanında **GitHub Actions** seçili olmalıdır. [Yayın iş akışı](.github/workflows/deploy.yml) `main` güncellendiğinde veya Actions sekmesinden elle başlatıldığında çalışır ve `docs/.vitepress/dist` çıktısını yayınlar. [GitHub Pages yayın kaynağı belgeleri](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Derleme, eski `/lisans/` ve `/lisansustu/` adresleri için [statik yönlendirme sayfalarını](docs/.vitepress/redirects.mts) oluşturur. Tarayıcı, adresin sorgusunu ve başlık bağlantısını yeni adrese taşır.
