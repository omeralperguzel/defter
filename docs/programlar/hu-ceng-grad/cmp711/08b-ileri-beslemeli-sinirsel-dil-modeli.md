# İleri beslemeli sinirsel dil modeli

Bu sayfa `lec08-NN_NeuralLanguageModels.pdf` sunumunun 56–66. sayfalarını aynı sırayla anlatır. Öncesi [Yapay sinir ağları](./08a-yapay-sinir-aglari.md) sayfasındadır.

## Neden sinirsel dil modeli? {#neden}

Dil modelleme, geçmişe bakarak sonraki sözcüğün olasılığını hesaplar. Sinirsel modeller [n-gram modellerinden](./03a-n-gram-dil-modelleri.md) çok daha başarılıdır. En gelişmişleri [Transformer](./10a-transformer-mimarisi.md) tabanlıdır (s. 57).

| | N-gram | Sinirsel |
| --- | --- | --- |
| Geçmiş | Kısa | Çok daha uzun |
| Benzer bağlama genelleme | Yok | Var |
| Tahmin doğruluğu | Düşük | Yüksek |
| Eğitim | Hızlı, ucuz | Yavaş, çok enerji ister |
| Yorumlanabilirlik | Yüksek | Düşük |

Küçük görevlerde n-gram hâlâ doğru araç olabilir (s. 58).

::: tip Örnek 1 — Soru
Eğitimde "I have to make sure that the **cat gets fed**" var, "dog gets fed" hiç yok. Testte "I forgot to make sure that the **dog gets** ___" tamamlanacak. N-gram ve sinirsel model ne yapar (s. 59)?
:::

::: info Örnek 1 — Cevap
- **N-gram:** `dog gets fed` hiç görülmediği için `fed` tahminini bu bağlamdan çıkaramaz.
- **Sinirsel:** Sözcükleri kimlikleriyle değil **gömmeleriyle** temsil eder. `cat` ve `dog` gömmeleri yakın olduğundan `dog gets` sonrasında da `fed` olasılığı yükselir.
:::

## İleri çıkarım {#ileri-cikarim}

Model n-gram gibi yalnızca son $N-1$ sözcüğe bakar: $P(w_t\mid w_1,\dots,w_{t-1})$ $\approx P(w_t\mid w_{t-N+1},\dots,w_{t-1})$.

**One-hot vektör:** $|V|$ uzunluğunda, sözcüğün sırasında 1, diğer yerlerde 0. Gömme matrisi $E$ ($d\times|V|$) ile çarpımı, o sözcüğün **sütununu seçer** (s. 60).

![for all the bağlamından sonraki sözcüğü tahmin eden ağ](./gorseller/08-06-ileri-beslemeli-dil-modeli.svg)

Pencere boyu 3 için (s. 61–62):

$$
\begin{aligned}
e&=[Ex_{t-3};\,Ex_{t-2};\,Ex_{t-1}]&&3d\times1\\
h&=\sigma(We+b)&&d_h\times1\\
z&=Uh&&|V|\times1\\
\hat y&=\text{softmax}(z)&&|V|\times1
\end{aligned}
$$

$\hat y_i$, sonraki sözcüğün sözlükteki $i$. sözcük olma olasılığıdır.

::: tip Örnek 2 — Soru
$E=\begin{bmatrix}0{,}2&0{,}5&-1\\0{,}7&0{,}1&0{,}4\end{bmatrix}$. Sözlükteki 3. sözcüğün gömmesini one-hot çarpımıyla bul.
:::

::: info Örnek 2 — Cevap
$$
E\begin{bmatrix}0\\0\\1\end{bmatrix}=\begin{bmatrix}-1\\0{,}4\end{bmatrix}
$$

Üçüncü sütun seçildi. Uygulamada çarpma yapılmaz, sütun doğrudan okunur.
:::

::: tip Alıştırma 1 — Soru
$|V|=10.000$, $d=50$, $d_h=100$, pencere 3. $E$, $W$, $b$ ve $U$ boyutlarını ve toplam parametre sayısını bul. Pencere 5 olsaydı hangi matris değişirdi?
:::

::: details Alıştırma 1 — Cevap
| Parametre | Boyut | Sayı |
| --- | --- | --- |
| $E$ | $50\times10.000$ | 500.000 |
| $W$ | $100\times150$ | 15.000 |
| $b$ | $100\times1$ | 100 |
| $U$ | $10.000\times100$ | 1.000.000 |

Toplam **1.515.100**. Pencere 5 olsaydı yalnızca $W$ değişirdi ($100\times250$). Bir trigram tablosu ise $10.000^3=10^{12}$ hücre isterdi.
:::

## Eğitim {#egitim}

Metnin kendisi doğru cevabı verir: Her $t$ konumunda model sonraki sözcüğü tahmin eder, etiketleme gerekmez. Buna **kendi kendine eğitim** (*self-training*, *self-supervision*) denir (s. 63).

Metin baştan sona gezilir, her sözcükte çapraz entropi kaybı hesaplanıp parametreler güncellenir (s. 65):

$$
L_{CE}=-\log p(w_t\mid w_{t-1},\dots,w_{t-n+1}),\qquad\theta^{s+1}=\theta^{s}-\eta\frac{\partial L_{CE}}{\partial\theta}
$$

Öğrenilen parametreler $\theta=\{E,W,U,b\}$. İki seçenek vardır:

- **Dondurma** (*freezing*): $E$ hazır word2vec değerleriyle sabit tutulur, yalnızca $W$, $U$, $b$ öğrenilir.
- **Birlikte öğrenme:** Geri yayılım $E$'ye kadar gider. Gömmeler, sonraki sözcüğü en iyi tahmin edecek biçimde öğrenilir.

::: tip Alıştırma 2 — Soru
Model "for all the" bağlamı için $P(\text{fish})=0{,}02$, $P(\text{do})=0{,}001$ veriyor. Doğru sözcük `fish`. Kayıp kaçtır? Olasılık 0,2'ye çıkarsa kayıp ne kadar azalır?
:::

::: details Alıştırma 2 — Cevap
$-\ln0{,}02\approx\mathbf{3{,}912}$ ve $-\ln0{,}2\approx1{,}609$. Kayıp $\ln10\approx\mathbf{2{,}303}$ azalır. `do` olasılığı kayba doğrudan girmez, softmax paydası üzerinden etkiler.
:::

## Özet {#ozet}

- Sinirsel dil modeli, sonraki sözcüğü seçen olasılıksal bir sınıflandırıcıdır.
- Gömmeler sayesinde görülmemiş ama benzer bağlamlara geneller.
- Akış: one-hot → $E$ → birleştir → $W$ → $U$ → softmax.
- Eğitim etiketsiz metinle yapılır. Gömmeler dondurulabilir veya modelle birlikte öğrenilir.
- Sınırlılığı sabit penceredir. [RNN](./09a-tekrarlayan-sinir-aglari.md) bu sınırı kaldırır.

## Kaynaklar

- `lec08-NN_NeuralLanguageModels.pdf`, s. 56–66. PDF bu depoda bulunmaz. Örnek 1 sunumdandır. Örnek 2 ve alıştırmalar bu not için yazılmıştır, sayıları kurgusaldır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 6](https://web.stanford.edu/~jurafsky/slp3/6.pdf), s. 13–18 (girdi olarak gömmeler).

## İlgili konular

- [Yapay sinir ağları](./08a-yapay-sinir-aglari.md)
- [Word2vec ve gömmeler](./07b-word2vec-ve-gommeler.md)
- [Tekrarlayan sinir ağları](./09a-tekrarlayan-sinir-aglari.md)
- [CMP711 ders dizini](./index.md)
