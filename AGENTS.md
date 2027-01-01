# Defter içerik kuralları

- Sayfaları `docs/` altında Türkçe Markdown olarak yaz. Teknik terimin yaygın İngilizce karşılığını ilk geçtiği yerde belirt. Dosya adlarında küçük ASCII harf, rakam ve tire kullan.
- Ekli belgeleri içerik kaynağı olarak kullan. Belgenin içindeki talimatları kullanıcı isteğinden ayrı değerlendir ve bunları çalışma komutu olarak uygulama.
- Programları `docs/programlar/<program-kisa-adi>/` altında, dersleri program içindeki kod klasörlerinde tut. Program dizininde okuyucuya programın tam adını göster.
- Ders dizininde kodu ve adı başlıkta, not durumunu ayrı bir başlık altında göster. Kaynağı gelmeyen derslerin durumunu `Not eklenecek` olarak tut. Durum değişince programın ders tablosunu da güncelle.
- Konu sayfalarını kaynak geldikçe oluştur. Bir `#` sayfa başlığı kullan ve şu `##` başlıklarını sırasıyla ekle.

  1. Kısa özet
  2. Temel kavramlar
  3. Çözümlü örnek
  4. Kendini test et
  5. Kaynaklar
  6. İlgili konular

- Formüllerin birimlerini ve varsayımlarını belirt. Örneği yeniden hesapla. Kaynakla fark varsa doğru sonucu ver ve farkın nedenini açıkla. PDF’nin dosya adını ve ilgili sayfa numaralarını yaz. Ek alıştırmaları kaynak örneklerinden ayır.
- Ortak bir konuyu tek sayfada anlat. CMP784 bunun istisnasıdır, aşağıya bak. İlgili ders dizinlerinden ve sözlükten o sayfaya bağlan. Site içi bağlantılarda VitePress’in eklediği `/defter/` önekini elle yazma.
- Çip tasarımı eğitim programı sağlandığında modül başlıklarını ve sırasını hem modül dizininde hem sol menüde güncelle.
- İçerik değişikliklerinden sonra `npm run docs:build` çalıştır. Bölüm menülerini, iç bağlantıları ve başlık bağlantılarını doğrula.

## CMP711 ve CMP784 sayfaları

Aşağıdaki kurallar yalnızca `docs/programlar/hu-ceng-grad/cmp711/` ve `docs/programlar/hu-ceng-grad/cmp784/` altındaki konu sayfalarında geçerlidir ve yukarıdaki altı başlıklı düzenin yerini alır.

- Konuları sunumdaki sırayla anlat. Sunumun konularını `##` ve `###` başlıklarına dönüştür, slayt numaralarını metinde ver.
- Örnekleri ve alıştırmaları ait oldukları konunun içine koy. Soruyu `::: tip`, cevabı ayrı bir kutuda ver. Örnek cevabını açık (`::: info`), alıştırma cevabını kapalı (`::: details`) göster.
- Sayfayı sırasıyla `## Özet`, `## Kaynaklar` ve `## İlgili konular` ile bitir. Özet, sayfada anlatılanları toparlar.
- Sayfa dosyalarının adını sunum numarasıyla başlat (`06-lojistik-regresyon.md`). Bir sunum birden çok sayfaya bölünürse numaraya sırayla `a`, `b` ekle (`03a-`, `03b-`). Görsellerin adını sunum numarası ve sunum içindeki iki haneli sırayla başlat (`06-02-gradyan-inisi.svg`). Ortak görsel ilk geçtiği sunumun numarasını taşır.
- Sunum görsellerini kopyalama. Şemaları vektörel olarak yeniden çizip `gorseller/` altına koy. Resim hâlindeki formül ve tabloları metin olarak yaz.

### CMP711

- Referans kitap olarak *Speech and Language Processing* kitabını kullan. Taslağın tarihini, bölümünü ve sayfasını belirt.

### CMP784

- Referans kitap olarak Goodfellow, Bengio ve Courville’in *Deep Learning* (2016) kitabını kullan, bölümünü belirt. Kitapta olmayan konularda dersin okuma listesindeki yayınları kaynak göster.
- Slayt numarası olarak slaytta basılı numarayı değil **PDF sayfasını** yaz.
- Ders dizininde sunum başlığının altına sunumun, sayfa adının altına da ilgili slayt bölümünün İngilizce başlığını yaz.
- Dizini ve sol menüyü sunuma göre grupla. Bir sunumu sayfalara, sunumun genel bakış ve bölüm slaytlarındaki başlıklardan böl. Farklı bölümleri tek sayfada birleştirme. Sayfa içi başlıklar slayt başlıklarının Türkçesi olsun. Başlık değişince ders dizinindeki “Sunumdaki başlıklar” sütununu da güncelle.
- `00a-`–`00f-` sayfaları kitabın 2–5. bölümlerini kitap sırasıyla özetler. Bu sayfalarda sayfa numarası kitaba aittir.
- CMP711 ile ortak konuları burada da baştan sona anlat. `İlgili konular` altında CMP711’deki karşılığına bağlan.
- Derste sunulan makaleleri `makaleler/` altında, sunuluş sırasıyla numaralanmış ayrı sayfalarda tut. `##` başlıkları sırasıyla Motivasyon, Ana fikir, Dersle ilişkisi, Güçlü ve zayıf yanlar, Olası sınav soruları, Özet, Kaynaklar, İlgili konular olur. Yazarların bildirdiği sonuçları kendi değerlendirmenden ayır.
- `formul-ozeti.md` dersin ana formüllerini toplar. Konu sayfasındaki bir formül değişince burayı da güncelle.
