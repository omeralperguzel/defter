# Dil modellerinde düzleştirme

Bu sayfa `lec03-LanguageModels.pdf` sunumunun 41–58. sayfalarını anlatır. Önceki bölüm: [N-gram dil modelleri](./03a-n-gram-dil-modelleri.md).

## Bilinmeyen sözcükler {#bilinmeyen-sozcukler}

Test kümesinde eğitimde hiç görülmemiş **bilinmeyen sözcükler** (*unknown words*) olabilir. Bunlar `<UNK>` adlı sözde sözcükle modellenir (s. 42):

- Eğitimde $n$'den az geçen sözcükler `<UNK>` yapılır, veya
- Sözlük boyutu $V$ önceden seçilir, en sık $V$ sözcük tutulur, kalanlar `<UNK>` yapılır.

Sonra `<UNK>` sıradan bir sözcük gibi eğitilir. Diğer yol, k ekleme düzleştirmesidir.

## Genelleme ve sıfırlar {#sifirlar}

N-gram modeli eğitim derlemine sıkı sıkıya bağlıdır. Yalnızca test derlemi eğitim derlemine benziyorsa iyi çalışır. Eğitimde geçmeyip testte geçen N-gramlar (**sıfırlar**) iki sorun yaratır (s. 43):

1. Gerçekte olabilecek dizilerin olasılığı düşük tahmin edilir.
2. Tek bir sıfır, tüm test kümesinin olasılığını 0 yapar. Şaşkınlık tanımsız (sonsuz) olur.

**Düzleştirme** (*smoothing*, *discounting*), sık olaylardan biraz olasılık kütlesi alıp görülmemişlere verir (s. 44).

## Laplace düzleştirmesi {#laplace}

**Laplace** veya **bir ekleme** (*add-one*) düzleştirmesi her sayıma 1 ekler (s. 45–48). $V$ sözlük boyutu, $N$ sözcükbirim sayısıdır:

$$
P_{\text{Lap}}(w_i)=\frac{c_i+1}{N+V},\qquad
P_{\text{Lap}}(w_n\mid w_{n-1})=\frac{C(w_{n-1}w_n)+1}{C(w_{n-1})+V}
$$

Paydaya $V$ eklenir, çünkü her bağlamda $V$ olası sözcüğün her birine 1 eklenmiştir.

**Düzeltilmiş sayım** (*adjusted count*) etkiyi özgün sayımla karşılaştırmayı sağlar. **İndirim oranı** (*discount*) $d_c=c^*/c$'dir (s. 47–48):

$$
c^*(w_{n-1}w_n)=\frac{\bigl(C(w_{n-1}w_n)+1\bigr)\,C(w_{n-1})}{C(w_{n-1})+V}
$$

::: tip Örnek 1 — Soru
Berkeley Restaurant Project derleminde $V=1446$, $C(\text{want})=927$, $C(\text{want to})=608$, $C(\text{chinese})=158$, $C(\text{chinese food})=82$. Bir ekleme düzleştirmesi bu iki bigramı nasıl değiştirir (s. 49–51)?
:::

::: info Örnek 1 — Cevap
| | want to | chinese food |
| --- | --- | --- |
| MLE | $608/927\approx0{,}66$ | $82/158\approx0{,}52$ |
| Laplace | $609/2373\approx0{,}26$ | $83/1604\approx0{,}052$ |
| Düzeltilmiş sayım | $609\cdot927/2373\approx238$ | $83\cdot158/1604\approx8{,}2$ |
| İndirim $d_c$ | $238/608\approx0{,}39$ | $8{,}2/82\approx0{,}10$ |

`want to` sayımı 608'den 238'e, `chinese food` 82'den 8,2'ye düşer. Kütlenin çok büyük bir bölümü sıfırlara gider. Bağlam ne kadar azsa ($C=158$) $V$'nin etkisi o kadar büyüktür.
:::

![want bağlamında düzleştirmeden önceki ve sonraki olasılıklar](./gorseller/03-03-duzlestirme-kutle-kaymasi.svg)

## k ekleme düzleştirmesi {#k-ekleme}

Sıfırlara daha az kütle vermek için 1 yerine kesirli bir $k$ (0,5; 0,05; 0,01 gibi) eklenir (s. 51):

$$
P_{+k}(w_n\mid w_{n-1})=\frac{C(w_{n-1}w_n)+k}{C(w_{n-1})+kV}
$$

::: tip Alıştırma 1 — Soru
Örnek 1'deki `want to` için $k=0{,}05$ ile olasılığı bul. Laplace ile karşılaştır.
:::

::: details Alıştırma 1 — Cevap
$$
\frac{608+0{,}05}{927+0{,}05\cdot1446}=\frac{608{,}05}{999{,}3}\approx\mathbf{0{,}608}
$$

MLE 0,66 iken Laplace 0,26 verir, küçük $k$ özgün değere çok daha yakın kalır. $k$ ayrılmış veride seçilir.
:::

### Bilinmeyen sözcükler için kullanım {#unk-ekleme}

Sözlüğe sayımı 0 olan `<unk>` eklenir, sonra düzleştirme uygulanır.

::: tip Örnek 2 — Soru
Derlem: `the cat sat on the hat on the mat`. `<unk>` eklenmiş sözlükle $P(\text{the})$, $P(\text{dog})$, $P(\text{cat}\mid\text{the})$, $P(\text{the}\mid\text{on})$ ve $P(\text{the}\mid\text{dog})$ değerlerini bul (s. 52–53).
:::

::: info Örnek 2 — Cevap
$N=9$. Sayımlar: the 3, on 2, cat, sat, hat, mat 1. `<unk>` ile $V=7$.

| Olasılık | Hesap | Sonuç |
| --- | --- | --- |
| $P(\text{the})$ | $(3+1)/(9+7)$ | 4/16 |
| $P(\text{dog})=P(\text{unk})$ | $(0+1)/(9+7)$ | 1/16 |
| $P(\text{cat}\mid\text{the})$ | $(1+1)/(3+7)$ | 2/10 |
| $P(\text{the}\mid\text{on})$ | $(2+1)/(2+7)$ | 3/9 |
| $P(\text{the}\mid\text{dog})$ | $(0+1)/(0+7)$ | 1/7 |

**Denetim:** Unigramlar $4+3+2+2+2+2+1=16$, toplam 16/16 = 1. `the` bağlamı: cat, hat ve mat için 2/10, kalan dört sözcük için 1/10. Toplam $6/10+4/10=1$.
:::

::: tip Alıştırma 2 — Soru
Aynı modelde `the dog sat` dizisinin ($P(\text{the})$ unigramdan başlayarak) bigram olasılığını bul. Düzleştirme olmasaydı ne olurdu?
:::

::: details Alıştırma 2 — Cevap
$$
\tfrac{4}{16}\cdot P(\text{unk}\mid\text{the})\cdot P(\text{sat}\mid\text{unk})=\tfrac14\cdot\tfrac1{10}\cdot\tfrac17=\tfrac1{280}\approx0{,}0036
$$

Düzleştirmesiz model $P(\text{dog}\mid\text{the})=0$ verir ve sonuç 0 olur.
:::

## Geri çekilme ve ara değerleme {#backoff-interpolation}

Bazen daha az bağlam kullanmak daha iyidir (s. 54).

- **Geri çekilme** (*backoff*): Trigram için kanıt varsa trigram, yoksa bigram, o da yoksa unigram kullanılır.
- **Ara değerleme** (*interpolation*): Üçü her zaman ağırlıklı olarak karıştırılır.

$$
\begin{aligned}
\hat P(w_n\mid w_{n-2}w_{n-1})&=\lambda_1P(w_n)+\lambda_2P(w_n\mid w_{n-1}) \\[4pt]
&\quad+\lambda_3P(w_n\mid w_{n-2}w_{n-1}),\qquad \sum_i\lambda_i=1
\end{aligned}
$$

Daha gelişmiş biçimde $\lambda$ değerleri bağlama ($w_{n-2:n-1}$) göre değişir (s. 55).

::: tip Örnek 3 — Soru
$P(\text{food})=0{,}01$, $P(\text{food}\mid\text{chinese})=0{,}52$, $P(\text{food}\mid\text{eat chinese})=0$ ve $\lambda=(0{,}1;\,0{,}3;\,0{,}6)$ olsun. Ara değerleme ne verir? Geri çekilme (indirimsiz) hangi değeri kullanır?
:::

::: info Örnek 3 — Cevap
$$
0{,}1\cdot0{,}01+0{,}3\cdot0{,}52+0{,}6\cdot0=0{,}001+0{,}156=\mathbf{0{,}157}
$$

Trigram sıfır olsa da sonuç sıfır değildir. Geri çekilme trigramı atlar ve bigramın **0,52** değerine döner. Gerçek geri çekilmede olasılıkların 1'e toplanması için ayrıca indirim gerekir. Bu örneğin unigram, trigram ve $\lambda$ değerleri bu not için seçilmiştir.
:::

### λ değerlerini seçme {#lambda-secimi}

Veri üçe bölünür: eğitim, **ayrılmış** (*held-out*) ve test (s. 56).

1. N-gram olasılıkları eğitim verisinde hesaplanır ve sabitlenir.
2. Ayrılmış verinin olasılığını en büyük yapan $\lambda$ değerleri aranır.
3. Sonuç bir kez test verisinde ölçülür.

::: tip Alıştırma 3 — Soru
$\lambda$ değerleri eğitim verisinde seçilseydi ne olurdu?
:::

::: details Alıştırma 3 — Cevap
MLE trigram, eğitim verisine en iyi uyan modeldir. Arama bu yüzden ağırlığın neredeyse tümünü trigrama verirdi: $\lambda_3\approx1$. Bu ayar görülmemiş veride kötü geneller. Test verisinde seçmek de yanlıştır, çünkü test sonucu artık tarafsız olmaz.
:::

## Çok büyük dil modelleri {#cok-buyuk}

Google 1 trilyondan çok sözcükten N-gram sayımları çıkarmıştır. Bu ölçekte verimlilik önemlidir: **Budama** (*pruning*) ile sayımı eşiğin altındaki N-gramlar atılır (Google eşiği 40). Kneser-Ney gibi gelişmiş düzleştirmeler kullanılabilir, ama çok büyük veride daha basit yöntemler yeterli olabilir (s. 57).

## Özet {#ozet}

- Görülmemiş N-gramlar MLE'de 0 alır ve test olasılığını sıfırlar.

| Yöntem | Fikir | Ne zaman? |
| --- | --- | --- |
| `<UNK>` | Seyrek sözcükleri tek simgede topla | Sözlük dışı sözcükler |
| Laplace | Her sayıma 1 ekle | Metin sınıflandırmada yeterli, dil modelinde fazla sert |
| k ekleme | Her sayıma küçük $k$ ekle | $k$ ayrılmış veride seçilir |
| Geri çekilme | Kanıt yoksa kısa bağlama dön | İndirim gerekir |
| Ara değerleme | Tüm düzeyleri karıştır | $\lambda$ ayrılmış veride seçilir |

- Doğruluk denetimi: Her bağlam için düzleştirilmiş olasılıklar 1'e toplanmalıdır.

## Kaynaklar

- `lec03-LanguageModels.pdf`, s. 41–58. PDF bu depoda bulunmaz. Örnek 1 ve 2'nin girdileri sunumdandır ve hesaplar yenilenmiştir. Örnek 3 ve alıştırmalar bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026: [Bölüm 3](https://web.stanford.edu/~jurafsky/slp3/3.pdf), s. 12–18; [Ek C](https://web.stanford.edu/~jurafsky/slp3/C.pdf) (Kneser-Ney düzleştirmesi).

## İlgili konular

- [N-gram dil modelleri](./03a-n-gram-dil-modelleri.md)
- [CMP711 ders dizini](./index.md)
