# N-gram dil modelleri

Bu sayfa `lec03-LanguageModels.pdf` sunumunun 1–40. sayfalarını aynı sırayla anlatır. Kalanı [Dil modellerinde düzleştirme](./03b-dil-modellerinde-duzlestirme.md) sayfasındadır.

## İstatistiksel dil işleme {#istatistiksel-dil-isleme}

Yazım düzeltme, konuşma tanıma, makine çevirisi, sözcük türü etiketleme ve ayrıştırma gibi problemlerde istatistiksel yöntemler belirsizliği çözmek ve en olası çözümü seçmek için kullanılır. İstatistik toplamak için yeterince büyük bir **derlem** (*corpus*) gerekir (s. 2).

## Temel olasılık {#temel-olasilik}

Olasılık 0 ile 1 arasındadır: kesin olay 1, olanaksız olay 0. $\Omega$ örnek uzayı ise $P(\Omega)=1$ ve $P(\varnothing)=0$ olur (s. 4–5).

| Kavram | Gösterim | Örnek |
| --- | --- | --- |
| Önsel olasılık (*prior*) | $P(A)$ | Metinde `put` görme olasılığı |
| Koşullu olasılık (*conditional*) | $P(A\mid B)$ | `put` görüldükten sonra `on` görme olasılığı |
| Birleşik olasılık (*joint*) | $P(A,B)$ | İkisinin birlikte gerçekleşmesi |

$P(B)>0$ ve $P(A)>0$ iken (s. 6–8):

$$
P(A\mid B)=\frac{P(A,B)}{P(B)},\qquad
P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}\ \text{(Bayes)}
$$

::: tip Örnek 1 — Soru
Adil bir para üç kez atılıyor. Üçünün de tura gelme olasılığı kaçtır (s. 4)?
:::

::: info Örnek 1 — Cevap
$2^3=8$ eş olasılıklı sonuçtan yalnızca biri uygundur: $1/8=0{,}125$.
:::

::: tip Alıştırma 1 — Soru
Bir derlemde `put` 200 kez, `put on` 50 kez geçiyor. $P(\text{on}\mid\text{put})$ kaçtır?
:::

::: details Alıştırma 1 — Cevap
$50/200=\mathbf{0{,}25}$. Birleşik sayım, koşulun sayımına bölünür. N-gram tahmini de tam olarak budur.
:::

## Dil modeli {#dil-modeli}

**Dil modeli** (*language model*, LM), sözcük dizilerine olasılık verir. İki eşdeğer görevi vardır (s. 10, 13):

- Bütün diziye olasılık verme: $P(w_1,\dots,w_n)$
- Sonraki sözcük için dağılım verme: $P(w_n\mid w_1,\dots,w_{n-1})$

Bu olasılık, seçenekler arasından daha uygun olanı seçmeye yarar (s. 11):

| Görev | Tercih |
| --- | --- |
| Çeviri | P(high winds tonight) > P(large winds tonight) |
| Yazım düzeltme | P(The office is) > P(Then office is) |
| Konuşma tanıma | P(I saw a van) ≫ P(eyes awe of an) |

**N-gram**, $N$ sözcüklük dizidir: `please` unigram, `please turn` bigram, `please turn your` trigramdır (s. 12).

## Zincir kuralı {#zincir-kurali}

Bir dizinin birleşik olasılığı koşullu olasılıklara ayrılır (s. 14–15):

$$
P(w_{1:n})=\prod_{k=1}^{n}P(w_k\mid w_{1:k-1})
$$

$$
\begin{aligned}
P(\text{the man from jupiter})&=P(\text{the})\,P(\text{man}\mid\text{the}) \\[4pt]
&\quad\cdot P(\text{from}\mid\text{the man})\,P(\text{jupiter}\mid\text{the man from})
\end{aligned}
$$

::: warning Kaynak düzeltmesi
Sunumun 14. sayfasındaki çarpımda koşul $w_{1:n-1}$ yazılmıştır. Doğrusu $w_{1:k-1}$ olmalıdır: Her sözcük yalnızca **kendinden önceki** sözcüklere koşullanır. Aynı sayfadaki açılım da böyledir.
:::

Uzun geçmişi sayarak tahmin etmek pratik değildir, çünkü olası cümle sayısı çok fazladır ve çoğu derlemde hiç geçmez (s. 16).

## N-gram yaklaşımı {#n-gram-yaklasimi}

Çözüm, bütün geçmiş yerine son birkaç sözcüğe bakmaktır (s. 17–18):

$$
P(w_n\mid w_{1:n-1})\approx P(w_n\mid w_{n-N+1:n-1})
$$

![Unigram, bigram, trigram ve tam geçmişin tahminde kullandığı sözcükler](./gorseller/03-01-n-gram-penceresi.svg)

Cümle başı `<s>` ve sonu `</s>` ile işaretlenir.

::: tip Örnek 2 — Soru
`the man from jupiter came` cümlesinin bigram ve trigram açılımını yaz (s. 19).
:::

::: info Örnek 2 — Cevap
**Bigram:** P(the|`<s>`) · P(man|the) · P(from|man) · P(jupiter|from) · P(came|jupiter) · P(`</s>`|came)

**Trigram:** P(the|`<s> <s>`) · P(man|`<s>` the) · P(from|the man) · P(jupiter|man from) · P(came|from jupiter) · P(`</s>`|jupiter came) · P(`</s>`|came `</s>`)

Trigramda ilk sözcüğün iki sözcüklük bağlamı olması için başa iki `<s>` eklenir.
:::

### N nasıl seçilir? {#n-secimi}

Diller uzun mesafeli bağımlılıklar içerir: "The **computer** which I had just put into the machine room **is** crashing." N-gram modeli bunu yakalayamaz, yine de kullanışlıdır (s. 20).

| | Büyük $N$ | Küçük $N$ |
| --- | --- | --- |
| Bağlam | Daha geniş, daha ayrıntılı | Dar |
| Tablo | Çok seyrek (*sparse*) | Daha dolu |
| Tahminin güvenilirliği | Düşük | Yüksek |

::: tip Örnek 3 — Soru
10.000 sözcüklük bir sözlükte kaç olası bigram ve trigram vardır (s. 20)?
:::

::: info Örnek 3 — Cevap
Bigram: $10^4\cdot10^4=10^8$. Trigram: $10^4\cdot10^4\cdot10^4=10^{12}$. Tablo her adımda 10.000 kat büyür, bu yüzden çoğu hücre boş kalır.
:::

### Markov varsayımı {#markov-varsayimi}

Bir sözcüğün olasılığının yalnızca önceki birkaç sözcüğe bağlı olduğu varsayımına **Markov varsayımı** (*Markov assumption*) denir. Bigram birinci dereceden, trigram ikinci dereceden, N-gram $N-1$. dereceden Markov modelidir (s. 21).

## N-gram olasılıklarını tahmin etme {#mle}

**En büyük olabilirlik tahmini** (*maximum likelihood estimation*, MLE), sayımları normalleştirir (s. 23–24):

$$
\begin{aligned}
P(w_n)&=\frac{C(w_n)}{N} \\[4pt]
P(w_n\mid w_{n-1})&=\frac{C(w_{n-1}w_n)}{C(w_{n-1})} \\[4pt]
P(w_n\mid w_{n-2}w_{n-1})&=\frac{C(w_{n-2}w_{n-1}w_n)}{C(w_{n-2}w_{n-1})}
\end{aligned}
$$

$C$ sayım, $N$ derlemdeki sözcükbirim sayısıdır.

::: tip Örnek 4 — Soru
Aşağıdaki mini derlemden bigram olasılıklarını bul. Sonra `<s> I am Sam </s>` cümlesinin olasılığını hesapla (s. 25).

```text
<s> I am Sam </s>
<s> Sam I am </s>
<s> I fly </s>
```
:::

::: info Örnek 4 — Cevap
Sayımlar: `<s>` 3, `I` 3, `am` 2, `Sam` 2, `fly` 1. Sıfırdan farklı olasılıklar:

| Önceki | Sonraki sözcükler |
| --- | --- |
| `<s>` | I: 2/3, Sam: 1/3 |
| `I` | am: 2/3, fly: 1/3 |
| `am` | Sam: 1/2, `</s>`: 1/2 |
| `Sam` | I: 1/2, `</s>`: 1/2 |
| `fly` | `</s>`: 1 |

Her satır 1'e toplanır.

$$
P=\tfrac23\cdot\tfrac23\cdot\tfrac12\cdot\tfrac12=\tfrac19\approx0{,}111
$$

Cümle olasılığı bu not için hesaplanmıştır.
:::

::: tip Alıştırma 2 — Soru
Aynı derlemde (a) $P(\text{I})$ unigram olasılığını `<s>` ve `</s>` hariç, (b) $P(\text{Sam}\mid\text{I am})$ değerini, (c) `<s> Sam fly </s>` cümlesinin bigram olasılığını bul (s. 26).
:::

::: details Alıştırma 2 — Cevap
- (a) 8 sözcükbirim var, 3'ü `I`: **3/8**
- (b) `I am` 2 kez, `I am Sam` 1 kez geçer: **1/2**
- (c) $P(\text{fly}\mid\text{Sam})=0$ olduğu için tüm çarpım **0**. Tek bir görülmemiş bigram cümleyi olanaksız yapar. Bunu [düzleştirme](./03b-dil-modellerinde-duzlestirme.md) giderir.
:::

### Berkeley Restaurant Project örneği {#berp}

Derlemde 9.332 cümle ve 1.446 sözcüklük bir sözlük vardır. Aşağıdaki tablo bigram sayımlarının bir bölümüdür. Satır önceki, sütun sonraki sözcüktür (s. 27–28).

| | i | want | to | eat | chinese | food | Satır sayımı |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **i** | 5 | 827 | 0 | 9 | 0 | 0 | 2533 |
| **want** | 2 | 0 | 608 | 1 | 6 | 6 | 927 |
| **to** | 2 | 0 | 4 | 686 | 2 | 0 | 2417 |
| **eat** | 0 | 0 | 2 | 0 | 16 | 2 | 746 |
| **chinese** | 1 | 0 | 0 | 0 | 0 | 82 | 158 |

::: tip Örnek 5 — Soru
Tablodan $P(\text{want}\mid\text{i})$ ve $P(\text{to}\mid\text{want})$ değerlerini hesapla. Sonra "I want English food" cümlesinin olasılığını bul (s. 28–29). Ek değerler: P(i|`<s>`) = 0,25; P(english|want) = 0,0011; P(food|english) = 0,5; P(`</s>`|food) = 0,68.
:::

::: info Örnek 5 — Cevap
$P(\text{want}\mid\text{i})=827/2533\approx0{,}33$ ve $P(\text{to}\mid\text{want})=608/927\approx0{,}66$.

$$
P=0{,}25\cdot0{,}33\cdot0{,}0011\cdot0{,}5\cdot0{,}68\approx3{,}1\cdot10^{-5}
$$

Sonuç sunumdaki 0,000031 ile uyuşur. Bigramlar hem dilbilgisini (`want` sonrası `to`) hem de derlemin konusunu (yemek) yansıtır.
:::

### Log olasılıklar {#log-olasilik}

Çok sayıda küçük olasılığın çarpımı sayısal alttan taşmaya (*underflow*) yol açar. Logaritma çarpmayı toplamaya çevirir (s. 30):

$$
p_1p_2p_3p_4=\exp(\log p_1+\log p_2+\log p_3+\log p_4)
$$

::: tip Alıştırma 3 — Soru
Örnek 5'i doğal logaritmayla yeniden hesapla.
:::

::: details Alıştırma 3 — Cevap
$-1{,}386$ ${}-1{,}109$ ${}-6{,}812$ ${}-0{,}693$ ${}-0{,}386$ $=-10{,}386$ ve $e^{-10{,}386}\approx3{,}1\cdot10^{-5}$. Karşılaştırma yapılacaksa üs almaya gerek yoktur: log artan bir işlevdir, sıralamayı korur.
:::

## Dil modellerini değerlendirme {#degerlendirme}

Model **eğitim kümesinde** (*training set*) eğitilir, hiç görmediği **test kümesinde** ölçülür (s. 32).

| | Dış değerlendirme (*extrinsic*) | İç değerlendirme (*intrinsic*) |
| --- | --- | --- |
| Nasıl? | Model bir uygulamaya konur, başarım ölçülür. | Test kümesine verdiği olasılık ölçülür. |
| Artısı | Gerçek etkiyi gösterir. | Hızlıdır. |
| Eksisi | Uzun sürer. | Uygulamadaki kazancı güvence altına almaz. |

### Şaşkınlık {#perplexity}

**Şaşkınlık** (*perplexity*), test kümesi olasılığının tersinin sözcük sayısına göre normalleştirilmiş hâlidir. Düşük olması iyidir (s. 35):

$$
PP(W)=P(w_1\dots w_N)^{-1/N}=\sqrt[N]{\prod_{i=1}^{N}\frac{1}{P(w_i\mid w_{i-1})}}\quad\text{(bigram)}
$$

$N$ hesaba `</s>` işaretini katar, `<s>` işaretini katmaz. Şaşkınlık birimsizdir ve **ağırlıklı ortalama dallanma sayısı** olarak yorumlanabilir: Model her adımda ortalama kaç eşit seçenek arasında kalıyor?

::: tip Örnek 6 — Soru
Rastgele rakamlardan oluşan bir dizide model her rakama 1/10 veriyor. Şaşkınlık kaçtır (s. 36)?
:::

::: info Örnek 6 — Cevap
$$
PP=\left(\left(\tfrac1{10}\right)^N\right)^{-1/N}=10
$$

Dizinin uzunluğundan bağımsızdır. Model her adımda 10 eşit seçenek arasındadır.
:::

::: tip Alıştırma 4 — Soru
Örnek 4'teki modelin `<s> I am Sam </s>` cümlesindeki şaşkınlığı kaçtır?
:::

::: details Alıştırma 4 — Cevap
$P=1/9$ ve $N=4$ (I, am, Sam, `</s>`): $PP=(1/9)^{-1/4}=9^{1/4}=\sqrt3\approx\mathbf{1{,}73}$.

Değer düşüktür çünkü cümle eğitim kümesindedir. Gerçek değerlendirme **görülmemiş** cümleyle yapılmalıdır.
:::

38 milyon sözcüklük WSJ eğitim, 1,5 milyon sözcüklük test verisinde (s. 37):

| Model | Unigram | Bigram | Trigram |
| --- | --- | --- | --- |
| Şaşkınlık | 962 | 170 | 109 |

Şaşkınlıktaki iyileşme çoğu zaman uygulama başarımıyla birlikte gelir ama bunu güvence altına almaz. Son karar uçtan uca bir değerlendirmeyle verilmelidir.

## Dil modelinden cümle örnekleme {#ornekleme}

**Örnekleme** (*sampling*), cümleleri modelin verdiği olasılıklarla orantılı biçimde rastgele üretmektir. Olası cümleler daha sık çıkar (s. 39–40).

![Bir bigram modelinden I want to eat Chinese food cümlesinin üretilmesi ve want sonrası dağılımdan bir kesit](./gorseller/03-02-bigram-ornekleme.svg)

::: tip Alıştırma 5 — Soru
Örnek 4'teki dağılımdan örnekleme yapıyorsun. Sıradaki sözcük, 0–1 arasında çekilen sayının düştüğü aralıkla seçiliyor (sıra tablodaki gibi). Çekilen sayılar 0,80; 0,30; 0,90; 0,70 ise hangi cümle üretilir?
:::

::: details Alıştırma 5 — Cevap
- `<s>`: I [0; 0,667), Sam [0,667; 1). 0,80 → **Sam**
- `Sam`: I [0; 0,5), `</s>` [0,5; 1). 0,30 → **I**
- `I`: am [0; 0,667), fly [0,667; 1). 0,90 → **fly**
- `fly`: `</s>` 1. → **`</s>`**

Üretilen cümle "Sam I fly". Eğitim kümesinde yoktur ama bütün bigramları vardır.
:::

## Özet {#ozet}

- Dil modeli, dizilere veya sonraki sözcüğe olasılık verir.
- Zincir kuralı kesindir. N-gram modeli onu Markov varsayımıyla yaklaşıklar.
- MLE: N-gram sayımı bölü bağlam sayımı. Görülmeyen N-gramlar 0 alır.
- Hesap log uzayında yapılır.
- Şaşkınlık $P(W)^{-1/N}$'dir. Düşük olan iyidir ve yalnızca aynı test kümesinde, aynı sözlükle karşılaştırılmalıdır.

## Kaynaklar

- `lec03-LanguageModels.pdf`, s. 1–40. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır ve hesaplar yenilenmiştir. Alıştırma 2'nin (a) ve (b) seçenekleri sunuma dayanır, kalan alıştırmalar bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 3](https://web.stanford.edu/~jurafsky/slp3/3.pdf), s. 2–12.

## İlgili konular

- [Dil modellerinde düzleştirme](./03b-dil-modellerinde-duzlestirme.md)
- [CMP711 ders dizini](./index.md)
