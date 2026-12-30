# Transformer mimarisi

Bu sayfa `lec10-Transformers_LLMs.pdf` sunumunun 1–24. sayfalarını aynı sırayla anlatır. Devamı [Büyük dil modelleri](./10b-buyuk-dil-modelleri.md) sayfasındadır.

## Transformer nedir? {#transformer}

**Transformer**, büyük dil modellerinin standart mimarisidir. Temelinde, RNN'lerdeki [dikkat](./09b-lstm-ve-kodlayici-cozucu.md#dikkat) düşüncesinden gelişen **öz-dikkat** (*self-attention*) vardır. Büyük metinlerden dil ve dünya bilgisi öğrenmeye **ön eğitim** (*pretraining*) denir (s. 3).

| | LSTM | Transformer |
| --- | --- | --- |
| Uzak bilgi | Kapılarla taşınır | Doğrudan erişilir |
| Yapı | Tekrarlayan bağlantı | Tekrarlama yok |
| Eğitim | Adımlar sıralı | Paralelleştirilebilir |

Kaynak: s. 4. Transformer blokları $n$ girdi vektörünü aynı uzunlukta $n$ çıktı vektörüne eşler. Her katman, sözcüğün gösterimini komşularının bilgisiyle zenginleştirir. Sonuç **bağlamsal gösterimdir** (*contextualized representation*): sözcüğün o bağlamdaki anlamı (s. 5).

## Öz-dikkat {#oz-dikkat}

- **Nedensel** (*causal*, geriye bakan): Yalnızca önceki öğeler ve kendisi görülür. Dil modellerinde kullanılır.
- **Çift yönlü** (*bidirectional*): Sonraki öğeler de görülür. [BERT](./11-cift-yonlu-kodlayicilar-ve-bert.md) böyledir.

![Nedensel ve çift yönlü öz-dikkatte üçüncü çıktının gördüğü girdiler](./gorseller/10-01-oz-dikkat-turleri.svg)

Her çıktı ötekilerden bağımsız hesaplanır, bu yüzden işlem kolayca paralelleşir (s. 6).

### Yalın biçim {#yalin-oz-dikkat}

Bir öğe, dizideki diğer öğelerle karşılaştırılır (s. 7–8):

$$
\begin{aligned}
\text{score}(x_i,x_j)&=x_i\cdot x_j, \\[4pt]
\alpha_{ij}&=\text{softmax}(\text{score}(x_i,x_j))\ \ \forall j\le i, \\[4pt]
 a_i&=\sum_{j\le i}\alpha_{ij}x_j
\end{aligned}
$$

### Sorgu, anahtar ve değer {#qkv}

Her girdi üç ayrı rol oynar (s. 9):

| Rol | Görev | İzdüşüm |
| --- | --- | --- |
| **Sorgu** (*query*) | Dikkatin şimdiki odağı | $q_i=x_iW^Q$ |
| **Anahtar** (*key*) | Odakla karşılaştırılan öğe | $k_i=x_iW^K$ |
| **Değer** (*value*) | Çıktıya katılan içerik | $v_i=x_iW^V$ |

$$
\begin{aligned}
\text{score}(x_i,x_j)&=\frac{q_i\cdot k_j}{\sqrt{d_k}}, \\[4pt]
\alpha_{ij}&=\text{softmax}(\text{score}(x_i,x_j)), \\[4pt]
 a_i&=\sum_{j\le i}\alpha_{ij}v_j
\end{aligned}
$$

$x_i$: $1\times d$; $W^Q,W^K$: $d\times d_k$; $W^V$: $d\times d$ (veya $d\times d_v$). Nokta çarpımı çok büyüyebildiği için $\sqrt{d_k}$'ye bölünür (s. 10).

![Üçüncü öğenin çıktısı için beş adım](./gorseller/10-02-oz-dikkat-hesabi.svg)

::: warning Kaynak düzeltmesi
Sunumun 11. sayfasındaki şekilde 3. adım "Divide score by $d_k$" diye yazılmıştır. Aynı sayfadaki formül doğrudur: Bölen $\sqrt{d_k}$'dir.
:::

::: tip Örnek 1 — Soru
$x_1=[1,0]$, $x_2=[0,1]$, $x_3=[1,1]$; $W^Q=W^K=W^V=I$, $d_k=2$. Nedensel öz-dikkatte $a_1$, $a_2$, $a_3$ değerlerini bul.
:::

::: info Örnek 1 — Cevap
| $i$ | Skorlar $/\sqrt2$ | $\alpha$ | $a_i$ |
| --- | --- | --- | --- |
| 1 | 0,707 | 1 | $[1;\,0]$ |
| 2 | 0; 0,707 | 0,330; 0,670 | $[0{,}330;\,0{,}670]$ |
| 3 | 0,707; 0,707; 1,414 | 0,248; 0,248; 0,503 | $[0{,}752;\,0{,}752]$ |

$a_3$ için: $0{,}248[1,0]$ ${}+0{,}248[0,1]$ ${}+0{,}503[1,1]$ $\approx[0{,}752;\,0{,}752]$. İlk öğe yalnızca kendini gördüğü için değişmez.
:::

::: tip Alıştırma 1 — Soru
Aynı girdilerle **çift yönlü** öz-dikkatte $a_1$ kaçtır?
:::

::: details Alıştırma 1 — Cevap
Skorlar $x_1\cdot x_j$: 1; 0; 1. $\sqrt2$'ye bölünce 0,707; 0; 0,707. Ağırlıklar 0,401; 0,198; 0,401.

$a_1$ $=0{,}401[1,0]$ ${}+0{,}198[0,1]$ ${}+0{,}401[1,1]$ $\approx[\mathbf{0{,}802};\,\mathbf{0{,}599}]$. Sağdaki $x_2$ ve $x_3$ artık $a_1$'i etkiler.
:::

### Matris biçimi {#matris-bicimi}

$N$ belirteçlik dizi $X\in\mathbb R^{N\times d}$ tek seferde işlenir (s. 12):

$$
\begin{gathered}
Q=XW^Q,\quad K=XW^K,\quad V=XW^V \\[4pt]
\text{SelfAttention}(Q,K,V)=\text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
\end{gathered}
$$

$QK^\top$, $N\times N$ boyutundadır. Bu formül tek başına bütün çiftleri kullanır. Nedensel modelde softmax'tan önce üst üçgen (gelecek) $-\infty$ yapılarak **maskelenir**.

::: tip Alıştırma 2 — Soru
$N=4$ için nedensel maskede kaç hücre $-\infty$ olur? Bağlam 2048'den 4096'ya çıkarsa $QK^\top$ kaç kat büyür?
:::

::: details Alıştırma 2 — Cevap
Üst üçgen: $4\cdot3/2=\mathbf6$ hücre. Matris $N^2$ ile büyüdüğü için **4 kat**.
:::

### Çok başlı dikkat {#cok-basli}

Tek dikkat, sözcükler arasındaki bütün ilişki türlerini yakalayamaz. **Çok başlı dikkatte** (*multihead attention*) paralel çalışan $h$ başın her birinin kendi $W^Q_i,W^K_i,W^V_i$ matrisleri vardır (s. 13):

$$
\begin{aligned}
\text{head}_i&=\text{SelfAttention}(XW^Q_i,XW^K_i,XW^V_i), \\[4pt]
\text{MultiHead}(X)&=(\text{head}_1\oplus\dots\oplus\text{head}_h)W^O
\end{aligned}
$$

![Dört başın çıktılarının birleştirilip d boyutuna izdüşürülmesi](./gorseller/10-03-cok-basli-dikkat.svg)

$\oplus$ uç uca eklemedir. $W^O\in\mathbb R^{hd_v\times d}$, çıktıyı yeniden $N\times d$ yapar, böylece katmanlar üst üste konabilir (s. 14–15).

::: tip Alıştırma 3 — Soru
İlk Transformer'da $d=512$, $h=8$, $d_k=d_v=64$. Çok başlı dikkat katmanının parametre sayısı kaçtır? (Yanlılık yok.)
:::

::: details Alıştırma 3 — Cevap
Baş başına $3\cdot512\cdot64=98.304$, 8 baş için 786.432. $W^O$: $512\cdot512=262.144$. Toplam $\mathbf{1.048.576}$.

$h\cdot d_k=d$ olduğundan toplam, $d_k=512$ olan tek başlı katmanla aynıdır.
:::

## Transformer bloğu {#transformer-blogu}

![Bir Transformer bloğunun iç yapısı ve blokların yığını](./gorseller/10-04-transformer-blogu.svg)

Bloğun bileşenleri (s. 16):

- **Çok başlı öz-dikkat:** Konumlar arasında bilgi taşır.
- **İleri beslemeli ağ:** Her konuma ayrı uygulanan 2 katmanlı ağ.
- **Artık bağlantı** (*residual connection*): Alt katmanın bilgisini ara katmanı atlayarak yukarı taşır.
- **Katman normu** (*layer norm*): Değerleri gradyanla eğitime uygun aralıkta tutar.

$$
O=\text{LayerNorm}(X+\text{SelfAttention}(X)),\qquad H=\text{LayerNorm}(O+\text{FFN}(O))
$$

Kaynak: s. 17. Sunumdaki bu düzene *post-norm* denir. Güncel modellerde normu her alt katmandan **önce** uygulayan *pre-norm* düzeni yaygındır.

Girdi ve çıktı $N\times d$ olduğu için bloklar yığılabilir: T5 ve GPT-3-small'da 12, büyük GPT-3'te 96 katman (s. 18).

## Girdi: belirteç ve konum gömmeleri {#konum-gommeleri}

Gömme matrisi $E$, $|V|\times d$ boyutundadır. One-hot matrisle ($N\times|V|$) çarpım, dizideki belirteçlerin **satırlarını** seçer (s. 19).

Öz-dikkat sırayı kendiliğinden bilmez. **Konum gömmesi** (*positional embedding*) her konum için ayrı bir vektördür. Rastgele başlatılır, eğitimle öğrenilir ve belirteç gömmesine **eklenir** (s. 20–21):

$$
X_i=E[w_i]+P_i\qquad(1\times d)
$$

::: tip Alıştırma 4 — Soru
Konum gömmesi olmayan **çift yönlü** bir Transformer'da "köpek adamı ısırdı" ile "adamı köpek ısırdı" için `köpek` çıktısı farklı olur mu?
:::

::: details Alıştırma 4 — Cevap
**Olmaz.** Ağırlıklı toplam, öğelerin sırasından bağımsızdır: Her sözcük aynı sözcüklerle aynı ağırlıklarla birleşir. Yalnızca çıktıların sırası değişir. Konum gömmesi bu simetriyi bozar.
:::

## Dil modelleme başı {#dil-modelleme-basi}

**Dil modelleme başı** (*language modeling head*), son blokta $N$. belirtecin çıktısı $h^L_N$'yi alır ve $N+1$. sözcüğü tahmin eder (s. 22–23):

$$
u=h^L_NE^\top,\qquad y=\text{softmax}(u)
$$

$u$ ($1\times|V|$) **logit** vektörüdür. $E^\top$, gömmenin tersini yaptığı için **geri gömme** (*unembedding*) katmanı adını alır. Aynı $E$'nin iki yerde kullanılmasına **ağırlık paylaşımı** (*weight tying*) denir.

Bütünü **yalnız çözücülü** (*decoder-only*) modeldir: İlk blok $X$'i, sonraki bloklar bir alttakinin $H$ çıktısını alır (s. 24).

::: tip Alıştırma 5 — Soru
$h=[2;\,1]$ ve $E$ satırları: kedi $[1;0]$, köpek $[1;1]$, masa $[-1;1]$. Sonraki sözcük olasılıklarını bul.
:::

::: details Alıştırma 5 — Cevap
Logitler: 2; 3; −1. Üstel: 7,389; 20,086; 0,368. Toplam 27,843.

Olasılıklar: kedi 0,265; **köpek 0,721**; masa 0,013.
:::

## Özet {#ozet}

- Öz-dikkat: $\text{softmax}(QK^\top/\sqrt{d_k})V$. Nedensel modelde gelecek maskelenir.
- Çok başlı dikkat, farklı ilişki türlerini paralel öğrenir.
- Blok = dikkat + ileri beslemeli ağ, her birinde artık bağlantı ve katman normu.
- Sıra bilgisi konum gömmelerinden gelir.
- Dil modelleme başı, son vektörü $E^\top$ ve softmax ile sözcük olasılığına çevirir.

## Kaynaklar

- `lec10-Transformers_LLMs.pdf`, s. 1–24 ve 40. PDF bu depoda bulunmaz. Örnek 1 ve alıştırmalar bu not için yazılmıştır. Alıştırma 3'ün boyutları sunumdandır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 7](https://web.stanford.edu/~jurafsky/slp3/7.pdf), s. 3–20.

## İlgili konular

- [LSTM, kodlayıcı-çözücü ve dikkat](./09b-lstm-ve-kodlayici-cozucu.md)
- [Büyük dil modelleri](./10b-buyuk-dil-modelleri.md)
- [CMP711 ders dizini](./index.md)
