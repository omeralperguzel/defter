# Metin sınıflandırma ve Naive Bayes

Bu sayfa `lec05-TextClassificationNaiveBayes.pdf` sunumunu aynı sırayla anlatır.

## Metin sınıflandırma {#metin-siniflandirma}

**Metin sınıflandırma** (*text classification*), bir metnin tamamına bir etiket atar (s. 2). Yaygın görevler:

- **Duygu çözümlemesi** (*sentiment analysis*): Yazarın bir nesneye olumlu mu olumsuz mu yaklaştığı.
- **İstenmeyen e-posta saptama** (*spam detection*).
- **Yazar belirleme**, yazarın yaşını veya cinsiyetini tahmin etme.
- **Dil belirleme** (*language identification*).

**Tanım** (s. 3): Girdi, bir belge $d$ ve sabit sınıf kümesi $C=\{c_1,\dots,c_n\}$. Çıktı, tahmin edilen sınıf $c\in C$.

### Sınıflandırma yöntemleri {#yontemler}

| Yöntem | Nasıl? | Güçlü yan | Zayıf yan |
| --- | --- | --- | --- |
| Elle yazılmış kurallar (s. 4) | `kara liste VEYA ("dollars" VE "have been selected")` | Uzman özenle geliştirirse doğruluk yüksektir | Kırılgandır, bakımı pahalıdır, alan bilgisi ister |
| Gözetimli öğrenme (*supervised learning*, s. 5) | $m$ etiketli belgeden $(d_1,c_1),\dots,(d_m,c_m)$ bir model öğrenir | Kural yazmak gerekmez | Etiketli veri ister |

Olasılıksal sınıflandırıcılar sınıfın yanında olasılığını da verir. İki aileye ayrılırlar (s. 6):

- **Üretici** (*generative*): Sınıfın veriyi nasıl ürettiğini modeller. Örnek: Naive Bayes.
- **Ayırt edici** (*discriminative*): Sınıfları ayırmaya en çok yarayan özellikleri öğrenir. Örnek: [lojistik regresyon](./06-lojistik-regresyon.md).

## Naive Bayes sınıflandırıcısı {#naive-bayes}

### Sözcük torbası {#sozcuk-torbasi}

**Sözcük torbası** (*bag of words*): Sözcüklerin konumu atılır, yalnızca sıklıkları tutulur (s. 8–9). Özellik olarak bütün sözcükler veya seçilmiş bir alt küme kullanılabilir (s. 10–11).

![Bir belgenin sözcük torbasına ve sayımlara dönüşmesi](./gorseller/05-01-sozcuk-torbasi.svg)

### Karar kuralı {#karar-kurali}

En yüksek sonsal olasılıklı (*maximum a posteriori*) sınıf aranır. Bayes kuralında $P(d)$ her sınıf için aynı olduğundan atılır (s. 12–13):

$$
\hat c=\arg\max_{c\in C}P(c\mid d)=\arg\max_{c\in C}\frac{P(d\mid c)P(c)}{P(d)}=\arg\max_{c\in C}P(d\mid c)\,P(c)
$$

$P(d\mid c)$ olabilirlik (*likelihood*), $P(c)$ önsel (*prior*) olasılıktır.

Belge $f_1,\dots,f_n$ özellikleriyle temsil edilir. Bütün özellik birleşimlerini tahmin etmek olanaksız olduğundan iki varsayım yapılır (s. 14):

1. **Sözcük torbası varsayımı:** Konum önemsizdir.
2. **Naive Bayes varsayımı:** Sınıf verildiğinde özellikler birbirinden bağımsızdır: $P(f_1,\dots,f_n\mid c)=\prod_iP(f_i\mid c)$.

$$
c_{NB}=\arg\max_{c\in C}P(c)\prod_{i}P(w_i\mid c)=\arg\max_{c\in C}\Big[\log P(c)+\sum_{i}\log P(w_i\mid c)\Big]
$$

$i$, belgedeki bütün sözcük konumlarını gezer. Log uzayı sayısal alttan taşmayı (*underflow*) önler ve hız kazandırır (s. 15–16).

::: tip Alıştırma 1 — Soru
Naive Bayes "film iyi değil, kötü" ile "film kötü değil, iyi" cümlelerini ayırabilir mi? Hangi varsayım belirleyicidir?
:::

::: details Alıştırma 1 — Cevap
**Ayıramaz.** İki cümle aynı sözcükleri aynı sayıda içerir. Sözcük torbası varsayımı sırayı attığı için skorları birebir aynıdır.
:::

### Eğitim {#egitim}

$$
P(c)=\frac{N_c}{N_{doc}},\qquad P(w_i\mid c)=\frac{\mathrm{count}(w_i,c)+1}{\left(\sum_{w\in V}\mathrm{count}(w,c)\right)+|V|}
$$

- $N_c$: $c$ sınıfındaki belge sayısı, $N_{doc}$: toplam belge sayısı (s. 17).
- $P(w_i\mid c)$ için $c$ sınıfındaki bütün belgeler tek metinde birleştirilir ve sayılır (s. 18–19).
- Sıfır olasılıkları önlemek için **bir ekleme düzleştirmesi** kullanılır (s. 20). [Düzleştirme sayfasındaki](./03b-dil-modellerinde-duzlestirme.md) yöntemin aynısıdır.
- $V$, **bütün** sınıflardaki sözcük tiplerinin birleşimidir.
- **Bilinmeyen sözcükler** test belgesinden silinir. Bazı sistemler `the`, `a` gibi **etkisiz sözcükleri** (*stop words*) de atar (s. 21).

Algoritma (s. 22–23):

```text
eğit(D, C):
  her c sınıfı için:
    logönsel[c] = log(N_c / N_doc)
    büyükbelge[c] = c sınıfındaki belgelerin birleşimi
    V içindeki her w için:
      logolabilirlik[w, c] = log((count(w, c) + 1) / (Σ count(w', c) + |V|))

test(belge):
  her c sınıfı için:
    toplam[c] = logönsel[c]
    belgedeki her konum için, sözcük V içindeyse:
      toplam[c] += logolabilirlik[sözcük, c]
  toplamı en büyük c sınıfını döndür
```

## Çözümlü örnek: duygu çözümlemesi {#duygu-ornegi}

::: tip Örnek 1 — Soru
Aşağıdaki eğitim kümesiyle "predictable with no fun" belgesini sınıflandır (s. 24–26).

| Sınıf | Belge |
| --- | --- |
| − | just plain boring |
| − | entirely predictable and lacks energy |
| − | no surprises and very few laughs |
| + | very powerful |
| + | the most fun film of the summer |
:::

::: info Örnek 1 — Cevap
**1. Önsel:** $P(-)=3/5$, $P(+)=2/5$.

**2. Sayımlar:** Olumsuz sınıfta 14, olumlu sınıfta 9 sözcük vardır. $|V|=20$.

**3. Bilinmeyen sözcük:** `with` eğitimde yoktur, atılır.

**4. Olabilirlikler:**

| Sözcük | $P(w\mid -)$ | $P(w\mid +)$ |
| --- | --- | --- |
| predictable | $(1+1)/(14+20)=2/34$ | $(0+1)/(9+20)=1/29$ |
| no | $(1+1)/34=2/34$ | $(0+1)/29=1/29$ |
| fun | $(0+1)/34=1/34$ | $(1+1)/29=2/29$ |

**5. Skorlar:**

$$
P(-)P(S\mid -)=\frac35\cdot\frac{2\cdot2\cdot1}{34^3}\approx6{,}1\cdot10^{-5}
$$

$$
P(+)P(S\mid +)=\frac25\cdot\frac{1\cdot1\cdot2}{29^3}\approx3{,}3\cdot10^{-5}
$$

**Sonuç: olumsuz (−).** Güven: $6{,}1/(6{,}1+3{,}3)\approx0{,}65$. Sunum ikinci skoru $3{,}2\cdot10^{-5}$ ve güveni 0,66 verir. Fark yuvarlamadandır.
:::

::: tip Alıştırma 2 — Soru
Aynı modelle "very fun summer" belgesini sınıflandır.
:::

::: details Alıştırma 2 — Cevap
| Sözcük | $P(w\mid -)$ | $P(w\mid +)$ |
| --- | --- | --- |
| very | $2/34$ | $2/29$ |
| fun | $1/34$ | $2/29$ |
| summer | $1/34$ | $2/29$ |

- (−): $0{,}6\cdot2/34^3\approx3{,}05\cdot10^{-5}$
- (+): $0{,}4\cdot8/29^3\approx1{,}31\cdot10^{-4}$

**Sonuç: olumlu (+)**, güven yaklaşık 0,81.
:::

## Dil modeli olarak Naive Bayes {#dil-modeli-olarak}

Bütün sözcükler kullanılırsa her sınıf bir **unigram dil modelidir**: $P(s\mid c)=\prod P(w\mid c)$ (s. 27).

::: tip Örnek 2 — Soru
"I love this fun film" cümlesine hangi sınıf daha yüksek olasılık verir (s. 28)?

| | I | love | this | fun | film |
| --- | --- | --- | --- | --- | --- |
| $P(w\mid pos)$ | 0,1 | 0,1 | 0,01 | 0,05 | 0,1 |
| $P(w\mid neg)$ | 0,2 | 0,001 | 0,01 | 0,005 | 0,1 |
:::

::: info Örnek 2 — Cevap
- $P(s\mid pos)$ $=0{,}1\cdot0{,}1\cdot0{,}01\cdot0{,}05\cdot0{,}1$ $=5\cdot10^{-7}$
- $P(s\mid neg)$ $=0{,}2\cdot0{,}001\cdot0{,}01\cdot0{,}005\cdot0{,}1$ $=1\cdot10^{-9}$

**Olumlu** sınıf 500 kat daha olasıdır. En büyük katkı `love` (100 kat) ve `fun` (10 kat) sözcüklerindendir, `I` ise tersine 2 kat düşürür.
:::

## Değerlendirme {#degerlendirme}

Sistem çıktısı, insanların verdiği **altın etiketlerle** (*gold labels*) karşılaştırılır ve **karışıklık matrisi** (*confusion matrix*) kurulur (s. 29):

| | Altın: pozitif | Altın: negatif |
| --- | --- | --- |
| **Sistem: pozitif** | Doğru pozitif (tp) | Yanlış pozitif (fp) |
| **Sistem: negatif** | Yanlış negatif (fn) | Doğru negatif (tn) |

$$
\text{Accuracy}=\frac{tp+tn}{tp+fp+tn+fn}\qquad P=\frac{tp}{tp+fp}\qquad R=\frac{tp}{tp+fn}
$$

- **Doğruluk** (*accuracy*): Doğru etiketlenenlerin oranı. Sınıflar dengesizse yanıltır.
- **Kesinlik** (*precision*, $P$): Pozitif dediklerimizin kaçı gerçekten pozitif?
- **Duyarlılık** (*recall*, $R$): Gerçek pozitiflerin kaçını bulduk? (s. 30)

Tek başına kesinlik veya duyarlılık yanıltır. **F ölçüsü** ikisini birleştirir (s. 31):

$$
F_\beta=\frac{(\beta^2+1)PR}{\beta^2P+R},\qquad F_1=\frac{2PR}{P+R}
$$

$\beta>1$ duyarlılığa, $\beta<1$ kesinliğe ağırlık verir.

::: tip Örnek 3 — Soru
İki aşırı sistem için kesinlik, duyarlılık ve $F_1$ hesapla: (a) tp=1, fp=0, fn=99 (b) tp=1, fp=99, fn=0.
:::

::: info Örnek 3 — Cevap
- (a) $P=1/1=\%100$, $R=1/100=\%1$
- (b) $P=1/100=\%1$, $R=1/1=\%100$

İkisinde de $F_1=2\cdot1\cdot0{,}01/1{,}01\approx0{,}0198$. Harmonik ortalama küçük değere yakın kalır, aritmetik ortalama ise yanıltıcı biçimde 0,505 verirdi.
:::

::: tip Alıştırma 3 — Soru
1.000 e-postanın 50'si istenmeyen. Sistem 40 e-postayı işaretliyor, bunların 30'u gerçekten istenmeyen. Doğruluk, kesinlik, duyarlılık, $F_1$ ve $F_2$ kaçtır? Hiçbir şeyi işaretlemeyen sistemin doğruluğu nedir?
:::

::: details Alıştırma 3 — Cevap
tp=30, fp=10, fn=20, tn=940.

- Doğruluk: $970/1000=0{,}97$
- $P=30/40=0{,}75$, $R=30/50=0{,}60$
- $F_1=2\cdot0{,}75\cdot0{,}60/1{,}35\approx0{,}667$
- $F_2$ $=5\cdot0{,}75\cdot0{,}60/(4\cdot0{,}75+0{,}60)$ $=2{,}25/3{,}6$ $=0{,}625$

Hiçbir şeyi işaretlemeyen sistem **%95 doğruluk** alır ama duyarlılığı 0'dır.
:::

### İkiden çok sınıf {#cok-sinif}

| | Birden çok etiket (*any-of*, *multi-label*) | Tek etiket (*one-of*, *multinomial*) |
| --- | --- | --- |
| Belge başına sınıf | 0, 1 veya daha çok | Tam 1 |
| Çözüm | Her sınıf için bağımsız ikili sınıflandırıcı | Bütün sınıflandırıcılar çalışır, en yüksek skor kazanır |

Kaynak: s. 32–33.

$c_{ij}$, gerçek sınıfı $i$ olup $j$ sınıfına atanan belge sayısı olsun (s. 34–35):

$$
\text{Accuracy}=\frac{\sum_ic_{ii}}{\sum_j\sum_ic_{ij}},\qquad P_i=\frac{c_{ii}}{\sum_jc_{ji}},\qquad R_i=\frac{c_{ii}}{\sum_jc_{ij}}
$$

::: warning Kaynak düzeltmesi
Sunumun 35. sayfasında kesinlik ve duyarlılığın payı $\sum_ic_{ii}$ yazılmıştır. Sınıf başına ölçüde pay, yalnızca o sınıfın doğru sayısı $c_{ii}$ olmalıdır. 34. sayfadaki sayısal örnek doğru biçimi kullanır.
:::

**Makro ortalama** (*macroaveraging*) her sınıfın ölçüsünü hesaplar ve ortalar. **Mikro ortalama** (*microaveraging*) bütün kararları tek tabloda toplar, sonra hesaplar (s. 36).

::: tip Örnek 4 — Soru
Her sınıfın kesinlik ve duyarlılığını, sonra makro ve mikro kesinliği bul (s. 34, 36).

| Sistem ↓ / Altın → | urgent | normal | spam |
| --- | --- | --- | --- |
| **urgent** | 8 | 10 | 1 |
| **normal** | 5 | 60 | 50 |
| **spam** | 3 | 30 | 200 |
:::

::: info Örnek 4 — Cevap
| Sınıf | Kesinlik (satır) | Duyarlılık (sütun) |
| --- | --- | --- |
| urgent | $8/19=0{,}42$ | $8/16=0{,}50$ |
| normal | $60/115=0{,}52$ | $60/100=0{,}60$ |
| spam | $200/233=0{,}86$ | $200/251=0{,}80$ |

- **Makro kesinlik:** $(0{,}42+0{,}52+0{,}86)/3=\mathbf{0{,}60}$
- **Mikro kesinlik:** tp toplamı $8+60+200=268$, fp toplamı $11+55+33=99$, $268/367=\mathbf{0{,}73}$

Mikro ortalamaya en kalabalık sınıf (spam) hükmeder. Küçük sınıflar da önemliyse makro ortalamaya bakılır.
:::

::: tip Alıştırma 4 — Soru
Aynı tabloda makro ve mikro **duyarlılığı** hesapla. Mikro duyarlılık neden mikro kesinliğe eşit?
:::

::: details Alıştırma 4 — Cevap
- Makro: $(0{,}50+0{,}60+0{,}797)/3\approx\mathbf{0{,}632}$
- Mikro: fn toplamı $8+40+51=99$, $268/367\approx\mathbf{0{,}73}$

Tek etiketli sınıflandırmada her yanlış, bir sınıf için fp ve başka bir sınıf için fn'dir. Toplam fp ile toplam fn eşit olur ve ikisi de doğruluğa ($268/367$) eşitlenir.
:::

### Çapraz doğrulama {#capraz-dogrulama}

**Çapraz doğrulama** (*cross-validation*) eğitim ve test bölünmesini tekrarlar, hata oranlarının ortalamasını alır (s. 37). Sunum 10 tur kullanır, buna **10 katlı** (*10-fold*) denir. Şekilde aynı düşünce 5 katla gösterilmiştir.

![Beş katlı çapraz doğrulamada her turda başka bir parçanın doğrulama kümesi olması](./gorseller/05-02-capraz-dogrulama.svg)

Sunumun metni bölmelerin her seferinde rastgele seçildiğini söyler. Şeklindeki standart 10 katlı yöntemde ise veri **bir kez** 10 ayrık parçaya bölünür ve her parça tam bir kez doğrulama kümesi olur.

## Özet {#ozet}

- Metin sınıflandırma, metne sonlu bir kümeden sınıf atar.
- Naive Bayes üreticidir: $\arg\max_cP(c)\prod_iP(w_i\mid c)$. Konumu yok sayar, sözcükleri sınıf verildiğinde bağımsız kabul eder.
- Eğitim yalnızca saymaktır. Bir ekleme düzleştirmesi uygulanır, bilinmeyen sözcükler atılır.
- Dengesiz sınıflarda doğruluk yerine kesinlik, duyarlılık ve $F_1$ kullanılır.
- Makro ortalama sınıflara, mikro ortalama belgelere eşit ağırlık verir.

## Kaynaklar

- `lec05-TextClassificationNaiveBayes.pdf`, s. 2–38. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır. Alıştırma 2 ve 4 sunumun verisine dayanır, diğerleri bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026: [Ek B](https://web.stanford.edu/~jurafsky/slp3/B.pdf), s. 2–15; [Bölüm 4](https://web.stanford.edu/~jurafsky/slp3/4.pdf), s. 21–25.

## İlgili konular

- [Lojistik regresyon](./06-lojistik-regresyon.md)
- [Dil modellerinde düzleştirme](./03b-dil-modellerinde-duzlestirme.md)
- [CMP711 ders dizini](./index.md)
