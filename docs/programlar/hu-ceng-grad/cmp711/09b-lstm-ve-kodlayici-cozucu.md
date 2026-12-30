# LSTM, kodlayıcı-çözücü ve dikkat

Bu sayfa `lec09-RNNs_LSTMs.pdf` sunumunun 28–55. sayfalarını aynı sırayla anlatır. Öncesi [Tekrarlayan sinir ağları](./09a-tekrarlayan-sinir-aglari.md) sayfasındadır.

## RNN'in eksikleri {#rnn-eksikleri}

RNN ilke olarak bütün geçmişe erişir, ama gizli durumdaki bilgi çoğunlukla **yereldir**.

::: tip Örnek 1 — Soru
"The **flights** the **airline** *was* canceling *were* full." cümlesinde `was` ve `were` tahminlerinden hangisi RNN için zordur, neden (s. 29)?
:::

::: info Örnek 1 — Cevap
- `was`: Kolay. Tekil `airline` hemen yanındadır.
- `were`: **Zor.** Çoğul `flights` uzaktadır, üstelik arada daha yakın ve tekil bir ad (`airline`) vardır. Ağ, `flights` bilgisini aradaki sözcükleri işlerken korumalıdır.
:::

İki neden (s. 30):

1. Gizli katman **iki işi birden** yapar: şimdiki karara bilgi verir ve geleceğe bilgi taşır.
2. **Kaybolan gradyan** (*vanishing gradients*): Zamanda geri yayılımda gradyan dizi boyunca tekrar tekrar çarpılır ve sıfıra yaklaşır.

::: tip Alıştırma 1 — Soru
Her adımda gradyan 0,5 ile çarpılıyorsa 20 adım geriye ne kadarı ulaşır? Çarpan 0,9 ve 100 adım ise?
:::

::: details Alıştırma 1 — Cevap
$0{,}5^{20}\approx9{,}5\cdot10^{-7}$ ve $0{,}9^{100}\approx2{,}7\cdot10^{-5}$. İki durumda da uzaktaki sözcük öğrenmeyi neredeyse hiç etkilemez.
:::

## LSTM {#lstm}

**Uzun kısa süreli bellek** (*long short-term memory*, LSTM), bağlam yönetimini ikiye ayırır: **gerekmeyeni silmek** ve **ileride gerekecek olanı eklemek**. Gizli katmana ek olarak ayrı bir **bağlam** (*context*) katmanı $c_t$ taşır ve akışı **kapılarla** (*gate*) denetler (s. 31).

**Kapıların ortak yapısı** (s. 32): ileri beslemeli katman → sigmoid → kapılanan katmanla öğe öğe çarpma ($\odot$). Sigmoid 0'a yakınsa bilgi silinir, 1'e yakınsa geçer. Kapı bir **maske** gibi çalışır.

![LSTM biriminde unut, ekle ve çıkış kapıları](./gorseller/09-04-lstm-birimi.svg)

| Kapı | Denklemler | Görev |
| --- | --- | --- |
| Unut (*forget*, s. 33) | $f_t=\sigma(U_fh_{t-1}+W_fx_t)$, $\;k_t=c_{t-1}\odot f_t$ | Eski bağlamdan gerekmeyeni siler |
| Aday bilgi (s. 34) | $g_t=\tanh(U_gh_{t-1}+W_gx_t)$ | Eklenebilecek bilgiyi hesaplar |
| Ekle (*add*, s. 34) | $i_t=\sigma(U_ih_{t-1}+W_ix_t)$, $\;j_t=g_t\odot i_t$ | Adaydan ekleneni seçer |
| Yeni bağlam | $c_t=j_t+k_t$ | |
| Çıkış (*output*, s. 35) | $o_t=\sigma(U_oh_{t-1}+W_ox_t)$, $\;h_t=o_t\odot\tanh(c_t)$ | Şimdi gerekeni gizli duruma verir |

Birimin girdileri $x_t$, $h_{t-1}$, $c_{t-1}$; çıktıları $h_t$ ve $c_t$'dir (s. 36–37). $c_t$ toplamayla güncellendiği için gradyan uzun mesafelerde daha iyi korunur.

::: tip Örnek 2 — Soru
Tek boyutlu bir LSTM'de $c_{t-1}=2$, $h_{t-1}=0$, $x_t=1$. $W_f=0$, $W_g=1$, $W_i=2$, $W_o=1$. $c_t$ ve $h_t$ değerlerini hesapla.
:::

::: info Örnek 2 — Cevap
1. **Unut:** $f=\sigma(0)=0{,}5$, $k=2\cdot0{,}5=1$
2. **Aday:** $g=\tanh(1)=0{,}762$
3. **Ekle:** $i=\sigma(2)=0{,}881$, $j=0{,}762\cdot0{,}881=0{,}671$
4. **Bağlam:** $c_t=1+0{,}671=\mathbf{1{,}671}$
5. **Çıkış:** $o=\sigma(1)=0{,}731$, $h_t=0{,}731\cdot\tanh(1{,}671)\approx\mathbf{0{,}681}$

Eski bağlamın yarısı silindi, yeni bilginin %88'i eklendi.
:::

::: tip Alıştırma 2 — Soru
Kapılar yalnızca 0 veya 1 olabilsin. (a) Eski bağlamı aynen taşımak (b) Bağlamı tümüyle yenisiyle değiştirmek (c) Bağlamı koruyup şimdilik dışarı vermemek için $f$, $i$, $o$ ne olmalı?
:::

::: details Alıştırma 2 — Cevap
| | $f$ | $i$ | $o$ |
| --- | --- | --- | --- |
| (a) | 1 | 0 | herhangi |
| (b) | 0 | 1 | herhangi |
| (c) | 1 | 0 | 0 |

Örnek 1'de ağ `flights` çoğulluğunu saklarken (c)'ye benzer davranmalıdır.
:::

::: tip Alıştırma 3 — Soru
$d=d_h=100$ için yalın RNN'in ($U$, $W$) ve LSTM'in parametre sayılarını karşılaştır. Yanlılıklar yok.
:::

::: details Alıştırma 3 — Cevap
RNN: $100^2+100^2=20.000$. LSTM'de dört ayrı $U,W$ çifti vardır (f, g, i, o): $4\cdot20.000=\mathbf{80.000}$.
:::

## Kodlayıcı-çözücü modeli {#kodlayici-cozucu}

**Kodlayıcı-çözücü** (*encoder-decoder*) modeli, girdiyi **farklı uzunlukta** olabilen bir çıktıya çevirir. En bilinen kullanımı makine çevirisidir (s. 39–40). Üç bileşeni vardır (s. 41):

1. **Kodlayıcı:** $x_{1:n}$ girdisinden bağlamsal gösterimler $h_{1:n}$ üretir. Yaygın seçim yığılmış çift yönlü LSTM'dir (s. 44).
2. **Bağlam vektörü** $c$: Girdinin özünü taşır. En yalın hâlde $c=h^e_n$.
3. **Çözücü:** $c$'den başlayıp çıktıyı özbağlanımlı olarak üretir.

RNN, LSTM ve Transformer her iki tarafta da kullanılabilir.

**Çözücünün denklemleri** (s. 43, 46):

$$
c=h^e_n,\qquad h^d_0=c,\qquad h^d_t=g(\hat y_{t-1},h^d_{t-1},c),\qquad\hat y_t=\text{softmax}(f(h^d_t))
$$

Yalın biçimde $c$ yalnızca ilk çözücü durumunu başlatır (s. 45). Yukarıdaki biçimde her adıma ayrıca verilir, böylece bağlamın etkisi zamanla sönmez.

::: tip Örnek 3 — Soru
"the green witch arrived" İspanyolcaya "llegó la bruja verde" diye çevrilecek. Çözücünün adım adım girdi ve çıktıları nedir (s. 42)?
:::

::: info Örnek 3 — Cevap
| Adım | Girdi | Çıktı |
| --- | --- | --- |
| 1 | `<s>` (ayırıcı) | llegó |
| 2 | llegó | la |
| 3 | la | bruja |
| 4 | bruja | verde |
| 5 | verde | `</s>` |

Kaynağı okurken üretilen çıktılar yok sayılır. İlk çıktı `llegó` (arrived), kaynağın **son** sözcüğüne karşılık gelir: Sözcük sırası birebir eşleşmez.
:::

**Eğitim** (s. 47): Çözücüye kendi çıktısı değil doğru sözcük verilir (**öğretmen zorlaması**). Cümle kaybı, sözcük kayıplarının ortalamasıdır.

## Dikkat {#dikkat}

$c$ yalnızca son durum olursa bütün cümle tek vektöre sıkışır: **darboğaz** (*bottleneck*). **Dikkat** (*attention*), çözücünün kodlayıcının **bütün** durumlarına bakmasını sağlar (s. 49). Bağlam artık durağan değildir, her çıktı adımı için yeniden hesaplanır (s. 50).

Üç adım (s. 51):

$$
\text{score}(h^d_{i-1},h^e_j)=h^d_{i-1}\cdot h^e_j
$$

$$
\alpha_{ij}=\frac{\exp(\text{score}(h^d_{i-1},h^e_j))}{\sum_k\exp(\text{score}(h^d_{i-1},h^e_k))},\qquad c_i=\sum_j\alpha_{ij}h^e_j
$$

1. **Skor:** Önceki çözücü durumu her kodlayıcı durumuna ne kadar benziyor?
2. **Ağırlık:** Softmax ile toplamı 1 yapılır.
3. **Bağlam:** Kodlayıcı durumlarının ağırlıklı ortalaması.

![Kodlayıcı durumlarının ağırlıklı toplamından bağlam vektörü](./gorseller/09-05-dikkat-mekanizmasi.svg)

::: tip Alıştırma 4 — Soru
$h^d_{i-1}=[1;0]$; $h^e_1=[1;1]$, $h^e_2=[2;0]$, $h^e_3=[0;3]$. Dikkat ağırlıklarını ve $c_i$'yi hesapla.
:::

::: details Alıştırma 4 — Cevap
**Skorlar:** 1; 2; 0. **Üstel:** 2,718; 7,389; 1. Toplam 11,107.

**Ağırlıklar:** $\alpha=(0{,}245;\,0{,}665;\,0{,}090)$

$$
c_i=0{,}245\begin{bmatrix}1\\1\end{bmatrix}+0{,}665\begin{bmatrix}2\\0\end{bmatrix}+0{,}090\begin{bmatrix}0\\3\end{bmatrix}\approx\begin{bmatrix}\mathbf{1{,}575}\\\mathbf{0{,}515}\end{bmatrix}
$$

$h^e_3$ en uzun vektördür ama çözücü durumuna dik olduğu için en az ağırlığı alır.
:::

## Özet {#ozet}

- Yalın RNN uzun dizilerde kaybolan gradyan yüzünden başarısız olur.
- LSTM ayrı bir bağlam katmanı ve üç kapı kullanır: unut, ekle, çıkış.
- Kodlayıcı-çözücü, farklı uzunluktaki dizileri eşler.
- Dikkat, tek vektörlük darboğazı kaldırır: skor → softmax → ağırlıklı ortalama.
- [Transformer](./10a-transformer-mimarisi.md) aynı düşünceyi dizinin kendi içine uygular.

## Kaynaklar

- `lec09-RNNs_LSTMs.pdf`, s. 28–55. PDF bu depoda bulunmaz. Örnek 1 ve 3 sunumdandır. Örnek 2 ve alıştırmalar bu not için yazılmıştır, sayıları kurgusaldır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026: [Bölüm 14](https://web.stanford.edu/~jurafsky/slp3/14.pdf), s. 13–25; makine çevirisi için [Bölüm 13](https://web.stanford.edu/~jurafsky/slp3/13.pdf), s. 6–11.

## İlgili konular

- [Tekrarlayan sinir ağları](./09a-tekrarlayan-sinir-aglari.md)
- [Transformer mimarisi](./10a-transformer-mimarisi.md)
- [CMP711 ders dizini](./index.md)
