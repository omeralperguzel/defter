# Genetik programlama: ağaçlar ve işleçler

## Kısa özet

Genetik programlama (*genetic programming*, GP), adayları sabit uzunluklu bit dizileri yerine çalıştırılabilir programlar olarak temsil eder. Bir program, işlev düğümleri ve uç düğümlerden oluşan bir sözdizim ağacı (*syntax tree*) olabilir. Sunum ağaçların ilk üretimini, alt ağaç çaprazlamasını, mutasyonu ve sembolik regresyonu (*symbolic regression*) ele alır.

## Temel kavramlar

- **Uç kümesi (*terminal set*):** Girdi değişkenleri, sabitler veya sıfır bağımsız değişkenli eylemler gibi yapraklar.
- **İşlev kümesi (*function set*):** Aritmetik, mantıksal veya koşullu işlemler gibi iç düğümler.
- **Tam üretim (*full initialization*):** Seçilen derinliğe kadar iç düğümleri işlev, son düzeyi uç yapar.
- **Büyüterek üretim (*grow initialization*):** Dalın derinlik sınırından önce bir uçla bitmesine izin verir. **Kademeli yarı yarıya (*ramped half-and-half*)** iki yöntemi çeşitli derinliklerde birleştirir.
- **Alt ağaç çaprazlaması (*subtree crossover*):** İki ebeveynden seçilen dalları değiş tokuş eder. Alt ağaç mutasyonu (*subtree mutation*) seçili dalı yeniden üretir.

Sembolik regresyonda programın biçimi de aranır. Örneğin sabit biçimli doğrusal regresyon (a+bx) katsayılarını ayarlarken GP, (x^2) gibi farklı yapıların da arasından seçim yapabilir.

## Çözümlü örnek

**Sunumdaki regresyon hesabının yeniden doğrulanması.** Gözlemler ((x,y)=(0{,}7,3{,}4),(1{,}6,5{,}8),(1{,}9,7{,}3),(2{,}4,8{,}8),(2{,}8,8{,}1),(3{,}3,12{,}5),(3{,}7,11{,}0)) olsun. Varsayım: (x) ve (y) birimsiz, uygunluk olarak mutlak hata toplamı (E=\sum_i|y_i-\hat y_i|) küçültülür. (3x+3) ağacı için (E=13{,}3); sabit 3'ün 2'ye mutasyonu sonrası (3x+2) için hatalar (0{,}7+1{,}0+0{,}4+0{,}4+2{,}3+0{,}6+2{,}1=7{,}5) olur. Hata birimi (y) ile aynıdır. Sonuç sunumla uyuşur; yuvarlama farkı yoktur.

## Kendini test et

1. `sin(x)+2` ağacında hangi düğümler uç, hangileri işlevdir?
2. Tam ve büyüterek üretim neden farklı ağaç biçimleri verir?
3. Alt ağaç çaprazlaması ağaç derinliğini nasıl değiştirebilir?

## Kaynaklar

- `CMP716_Lecture4_Genetic_Programming_7_1.pdf`, s. 5–9: temsil; s. 13–18: başlangıç ve işleçler; s. 20–25: sembolik regresyon örneği. PDF bu depoda bulunmaz.

## İlgili konular

- [Genetik algoritmalar ve problem gösterimi](./genetik-algoritmalar-ve-problem-gosterimi)
- [Genetik programlama: türler ve ağaç büyümesi](./genetik-programlama-turler-ve-agac-buyumesi)
