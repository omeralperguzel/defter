# Büyük dil modelleri

Bu sayfa `lec10-Transformers_LLMs.pdf` sunumunun 25–41. sayfalarını aynı sırayla anlatır. Öncesi [Transformer mimarisi](./10a-transformer-mimarisi.md) sayfasındadır.

## Görevleri sözcük tahminine çevirme {#sozcuk-tahmini}

Birçok NLP görevi **sonraki sözcüğü tahmin etme** olarak kurulabilir. **Koşullu üretim** (*conditional generation*), bir girdi metnine (**istem**, *prompt*) koşullu metin üretmektir. Model hem istemi hem kendi ürettiği sözcükleri görür (s. 26). Sunumdaki 4096 belirteçlik bağlam o dönemin değeridir, güncel modellerin bağlamı çok daha uzundur.

| Görev | İstem | Karar |
| --- | --- | --- |
| Duygu çözümlemesi (s. 27) | `The sentiment of the sentence "I like Jackie Chan" is:` | P(positive) ile P(negative) karşılaştırılır |
| Soru cevaplama (s. 28) | `Q: Who wrote the book "The Origin of Species"? A:` | Önce `Charles`, sonra `Darwin` seçilir |
| Özetleme (s. 29) | Uzun metin + `tl;dr:` | Üretilen devamın tamamı özettir |

::: tip Alıştırma 1 — Soru
Türkçeden İngilizceye çeviriyi ve istenmeyen e-posta saptamayı sözcük tahmini olarak kur.
:::

::: details Alıştırma 1 — Cevap
- **Çeviri:** `Türkçe: Kedi uyuyor. İngilizce:` istemi verilir, devamı üretilir.
- **E-posta:** `E-posta: … Bu e-posta istenmeyen mi? Cevap:` verilir, P(evet) ile P(hayır) karşılaştırılır.

Birincisi serbest üretim, ikincisi az sayıda sözcük arasında seçimdir.
:::

## Çözme ve örnekleme {#cozme-ve-ornekleme}

Olasılıklara bakarak sonraki sözcüğü seçmeye **çözme** (*decoding*) denir (s. 31).

**Açgözlü çözme** (*greedy decoding*) her adımda en olası sözcüğü seçer. Metin çok tahmin edilebilir, sıradan ve tekrarlı olur (s. 30). Bu yüzden **örnekleme** (*sampling*) yeğlenir:

| Yöntem | Kural | Sorun |
| --- | --- | --- |
| Rastgele (s. 32) | Bütün dağılımdan olasılığa göre çek | Nadir sözcüklerin toplam payı büyüktür, tuhaf cümleler çıkar |
| Top-k (s. 33) | En olası $k$ sözcüğü tut, yeniden normalleştir, çek | $k$ sabittir, dağılımın biçimi ise değişir |
| Top-p (s. 34) | Toplam olasılığı en az $p$ olan **en küçük** kümeyi tut | Aday sayısı bağlama uyar |

$$
\sum_{w\in V^{(p)}}P(w\mid w_{<t})\ge p
$$

$k=1$ olan top-k, açgözlü çözmenin aynısıdır.

![p 0,8 iken sivri dağılımda üç, yassı dağılımda beş sözcüğün tutulması](./gorseller/10-05-top-p-ornekleme.svg)

::: tip Örnek 1 — Soru
Sonraki sözcüğün dağılımı 0,45; 0,25; 0,12; 0,08; 0,05; 0,03; 0,02. Top-k ($k=3$) ve top-p ($p=0{,}8$) hangi sözcükleri tutar? Yeni olasılıklar nedir?
:::

::: info Örnek 1 — Cevap
- **Top-k:** İlk 3 sözcük, toplam 0,82.
- **Top-p:** $0{,}45+0{,}25=0{,}70<0{,}8$; üçüncüyle $0{,}82\ge0{,}8$. Yine ilk 3 sözcük.

Yeni olasılıklar: $0{,}45/0{,}82=\mathbf{0{,}549}$; $\mathbf{0{,}305}$; $\mathbf{0{,}146}$. Burada iki yöntem aynı sonucu verir.
:::

::: tip Alıştırma 2 — Soru
Dağılım 0,20; 0,18; 0,16; 0,14; 0,12; 0,11; 0,09 ise $k=3$ ve $p=0{,}8$ ne tutar?
:::

::: details Alıştırma 2 — Cevap
- **Top-k:** 3 sözcük, kütlenin yalnızca **0,54**'ü. Makul adaylar atılır.
- **Top-p:** $0{,}20+0{,}18+0{,}16+0{,}14+0{,}12$ $=0{,}80$, **5 sözcük**.
:::

## Eğitim {#egitim}

Eğitim [RNN dil modelindeki](./09a-tekrarlayan-sinir-aglari.md#egitim) gibidir: **kendi kendine gözetim**, çapraz entropi ve **öğretmen zorlaması** (s. 35). Dizinin kaybı, konumların ortalamasıdır (s. 36):

$$
L=-\frac1T\sum_{t=1}^{T}\log\hat y_t[w_{t+1}]
$$

**RNN'den farkı** (s. 37): RNN'de kayıplar sırayla hesaplanır, çünkü $h_t$ için $h_{t-1}$ gerekir. Transformer'da bütün konumlar **paralel** hesaplanır. Bağlam penceresi tamamen doldurulur: Kısa belgeler, araya metin sonu belirteci konarak birleştirilir.

### Ölçek {#olcek}

GPT-3 çoğunlukla web'den (429 milyar belirteç), kitaplardan (67 milyar) ve Wikipedia'dan (3 milyar) öğrenmiştir. Başarımı üç etken belirler: **parametre sayısı**, **veri boyu** ve **hesaplama miktarı** (s. 38). Gömmeler dışındaki parametre sayısı yaklaşık:

$$
N\approx2\,d\,n_{layer}(2d_{attn}+d_{ff})\approx12\,n_{layer}\,d^2\qquad(d_{attn}=d_{ff}/4=d)
$$

::: tip Örnek 2 — Soru
$n_{layer}=96$, $d=12.288$ olan GPT-3'ün parametre sayısını tahmin et.
:::

::: info Örnek 2 — Cevap
$12\cdot96\cdot12.288^2\approx1{,}74\cdot10^{11}$, yani yaklaşık **175 milyar**.
:::

::: warning Kaynak düzeltmesi
Sunumun 38. sayfasındaki işlemde $12882^2$ yazılmıştır, rakamlar yer değiştirmiştir. Doğrusu, aynı satırda verilen $d=12288$'dir. $12882$ ile sonuç yaklaşık 191 milyar çıkardı.
:::

::: tip Alıştırma 3 — Soru
12 katmanlı, $d=768$ olan bir modelin parametre sayısını tahmin et. $d$ iki katına çıkarsa ne olur?
:::

::: details Alıştırma 3 — Cevap
$12\cdot12\cdot768^2\approx\mathbf{85}$ milyon. $d$ iki katına çıkarsa parametre sayısı **4 katına** çıkar.
:::

## Olası zararlar {#zararlar}

- **Halüsinasyon** (*hallucination*): Model akıcı ve tahmin edilebilir metin üretmek için eğitilir. Eğitim, metnin **doğru** olmasını sağlamaz.
- **Zehirli dil** (*toxic language*): Masum bir istem bile nefret söylemi veya kalıp yargı doğurabilir.
- **Mahremiyet:** Eğitim verisindeki ad, telefon, adres gibi bilgiler dışarı sızabilir. Sağlık kaydı gibi özel veriyle eğitim bu yüzden risklidir (s. 39).

Sunumun özeti yanlış bilgi, propaganda ve telif ihlalini de sayar (s. 41).

::: tip Alıştırma 4 — Soru
Açgözlü çözme kullanmak halüsinasyonu ortadan kaldırır mı?
:::

::: details Alıştırma 4 — Cevap
**Hayır.** Açgözlü çözme en **olası** sözcüğü seçer, en doğru olanı değil. Model yanlış bir bilgiye yüksek olasılık veriyorsa her seferinde aynı yanlışı üretir.
:::

## Özet {#ozet}

- Uygun istemle birçok görev sözcük tahminine dönüşür.
- Açgözlü çözme tekdüze, saf rastgele örnekleme tutarsız metin üretir. Top-k ve top-p ikisinin arasındadır.
- Eğitim kendi kendine gözetimlidir ve Transformer sayesinde paraleldir.
- Parametre sayısı yaklaşık $12\,n_{layer}\,d^2$'dir.
- Akıcılık doğruluk demek değildir.

## Kaynaklar

- `lec10-Transformers_LLMs.pdf`, s. 25–41. PDF bu depoda bulunmaz. Örnek 2 sunumdandır. Örnek 1 ve alıştırmalar bu not için yazılmıştır, dağılımları kurgusaldır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 7](https://web.stanford.edu/~jurafsky/slp3/7.pdf), s. 20–29.

## İlgili konular

- [Transformer mimarisi](./10a-transformer-mimarisi.md)
- [N-gram dil modelleri](./03a-n-gram-dil-modelleri.md)
- [CMP711 ders dizini](./index.md)
