# RNN eğitimi

Bu sayfa `lec7-recurrent-neural-nets.pdf` sunumunun 73–125. sayfalarını aynı sırayla anlatır. Devamı [LSTM ve GRU](./07c-lstm-ve-gru.md) sayfasındadır.

## RNN nasıl eğitilir? Zincir kuralı {#zincir}

Bir katman $y=f(x;W)$ için yukarıdan $\frac{\partial C}{\partial y}$ gelir (s. 74–78):

$$
\frac{\partial C}{\partial W}=\frac{\partial C}{\partial y}\frac{\partial y}{\partial W},\qquad
\frac{\partial C}{\partial x}=\frac{\partial C}{\partial y}\frac{\partial y}{\partial x}
$$

Bir değer birden çok yere giderse gelen gradyanlar **toplanır** (*gradient accumulation*, s. 79–81). RNN'de $W$ her adımda kullanıldığı için bu kural belirleyicidir.

## Zamanda geri yayılım (BPTT) {#bptt}

Bu bölümün gösterimi: durum $s_t=f(Wx_t+Us_{t-1})$, çıktı $y_t$ ($V$ ile), adım kaybı $J_t$ (s. 82–88). Toplam kayıp $J(\Theta)=\sum_tJ_t(\Theta)$.

Türev adım adım (s. 89–103):

$$
\frac{\partial J}{\partial W}=\sum_t\frac{\partial J_t}{\partial W},\qquad
\frac{\partial J_t}{\partial W}=\sum_{k=0}^{t}\frac{\partial J_t}{\partial y_t}\frac{\partial y_t}{\partial s_t}\frac{\partial s_t}{\partial s_k}\frac{\partial s_k}{\partial W}
$$

**İkinci toplam neden var?** $s_2$ hesaplanırken $s_1$ sabit değildir; o da $W$'ye bağlıdır. $W$'nin **her geçmiş adımdaki** katkısı ayrı eklenir. Buna **zamanda geri yayılım** (*backpropagation through time*, BPTT) denir.

Uzun dizide bütün geçmişe gitmek pahalıdır. **Kesilmiş BPTT** gradyanı son $k$ adımda durdurur; durumu ileri taşımayı sürdürür.

::: tip Alıştırma 1 — Soru
Doğrusal, tek birimli RNN: $s_t=ws_{t-1}+x_t$, $s_0=0$, $x=(1,1,1)$, $w=2$. Kayıp $J=s_3$. $\frac{\partial J}{\partial w}$'yi BPTT ile hesapla.
:::

::: details Alıştırma 1 — Cevap
$s_1=1$, $s_2=3$, $s_3=7$.

$\frac{\partial J}{\partial w}=\sum_{k=1}^3\frac{\partial s_3}{\partial s_k}s_{k-1}$, $\frac{\partial s_3}{\partial s_k}=w^{3-k}$:

$k=3$: $1\cdot3$; $k=2$: $2\cdot1$; $k=1$: $4\cdot0$. Toplam $\mathbf5$.

Denetim: $s_3=w^2+w+1$, türevi $2w+1=5$. ✓
:::

## RNN eğitmek neden zordur? Kaybolan ve patlayan gradyan {#kaybolan-gradyan}

$\frac{\partial s_n}{\partial s_0}$, adım sayısı kadar Jacobi matrisinin çarpımıdır (s. 105–108, 112):

$$
\frac{\partial s_n}{\partial s_k}=\prod_{j=k+1}^{n}\frac{\partial s_j}{\partial s_{j-1}},\qquad
\frac{\partial s_j}{\partial s_{j-1}}=\operatorname{diag}\big[f'(\cdot)\big]\,U
$$

- Jacobi'nin tekil değerleri **< 1** → gradyan **kaybolur** (*vanishing*).
- Tekil değerler **> 1** → gradyan **patlar** (*exploding*). (Patlama için gerekli, tek başına yeterli olmayan koşuldur.)

tanh'ın türevi en çok 1, sigmoidinki en çok 0,25'tir; bu, kaybolmayı kolaylaştırır.

**Kaynaktan fark:** 108. sayfa türevi $W^\top\operatorname{diag}[f'(W_{s_{j-1}}+Ux_j)]$ biçiminde yazar. Sunumun kendi gösteriminde durumdan duruma geçen ağırlık **$U$**, girdi ağırlığı $W$'dir; çarpıma $U$ girer. Devrik olup olmaması yalnızca türev düzeninin (satır veya sütun) seçimidir.

![Adım sayısına göre gradyan çarpanı](./gorseller/07-02-gradyan-carpani.svg)

::: tip Alıştırma 2 — Soru
Adım başına çarpan 0,9 ve 1,1 iken 50 adım sonra gradyan ne olur?
:::

::: details Alıştırma 2 — Cevap
$0{,}9^{50}\approx\mathbf{0{,}005}$, $1{,}1^{50}\approx\mathbf{117}$. 1'e çok yakın iki değer bile 50 adımda 20 binden çok kat ayrılır.
:::

**Sonucu** (s. 109, 111): Uzak adımların katkısı küçüldüğü için parametreler **kısa süreli** bağımlılıklara yönelir; sonraki sözcük tahmini yalnızca son birkaç sözcüğe dayanır.

**İkilem** (Bengio ve diğerleri 1994, s. 110, 112): Bilgiyi gürültüye karşı **sağlam** saklamak için dinamiğin büzücü olması gerekir, büzücü dinamikte ise gradyan kaybolur. Tek tanh birimi ilk girdinin işaretini $T$ adım saklamayı, $T$ büyüdükçe öğrenemez.

::: tip Alıştırma 3 — Soru
Kaybolan gradyan RNN'de, aynı derinlikteki ileri beslemeli ağdakinden neden daha ağırdır?
:::

::: details Alıştırma 3 — Cevap
İleri beslemeli ağda her katmanın matrisi farklıdır; büyük ve küçük çarpanlar birbirini dengeleyebilir, başlatma ona göre ayarlanabilir. RNN'de **aynı** $U$ yinelenir; çarpım $U^n$ gibi davranır ve özdeğerler üstel olarak büyür veya söner.
:::

## Eğitim püf noktaları {#puf-noktalari}

### Mini yığın {#mini-yigin}

Diziler farklı uzunluktadır, kısa olanlar **doldurulur** (*padding*). Benzer uzunluktakileri aynı yığına koymak dolguyu azaltır, hızı artırır. Ancak sıralama yığınların rastgeleliğini bozar ve başarımı etkileyebilir (s. 114–116). Dolgu konumları kayba katılmaz (**maske**).

### Gradyan kırpma {#kirpma}

**Patlayan** gradyana karşı norm sınırlanır (s. 117):

$$
\lVert\hat g\rVert\ge\tau\;\Rightarrow\;\hat g\leftarrow\frac{\tau}{\lVert\hat g\rVert}\hat g
$$

Yön korunur, yalnızca adım boyu kısalır. Kayıp yüzeyindeki dik "uçurumlarda" parametrelerin uzağa fırlamasını önler. **Kaybolan** gradyana çare değildir.

::: tip Alıştırma 4 — Soru
$g=(6,8)$, $\tau=5$. Normla kırp. Eleman bazında $[-5,5]$'e kırpmaktan farkı nedir?
:::

::: details Alıştırma 4 — Cevap
$\lVert g\rVert=10$, $\hat g=0{,}5g=\mathbf{(3,4)}$; yön aynı. Eleman bazında $(5,5)$ çıkar, **yön değişir**.
:::

### Düzenlileştirme {#rnn-duzenlilestirme}

- **Seyreltme:** Tekrarlayan bağlantıya her adımda **ayrı** maske uygulanırsa sonunda bütün birimler sıfırlanır, bellek silinir. Çözüm 1: Yalnızca tekrarlamayan bağlantılara uygula (Zaremba, s. 119). Çözüm 2, daha iyisi: Bütün adımlarda **aynı maskeyi** kullan (*variational dropout*, Gal, s. 120).
- **Norm dengeleyici** (s. 121): Ardışık durumların norm farkı cezalandırılır: $\beta\frac1T\sum_t(\lVert h_t\rVert-\lVert h_{t-1}\rVert)^2$.
- **Katman normalleştirme** (s. 122): İstatistik her adımda ayrı hesaplanır, durum dinamiğini dengeler. Bkz. [normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md#ln-gn-rms).

113\. sayfadaki listede ayrıca sızdıran tümleme, momentum ve özenli başlatma vardır.

### Zamanlanmış örnekleme {#zamanlanmis-ornekleme}

Eğitimde modele önceki **doğru** sözcük verilir (*teacher forcing*). Sınamada ise kendi tahmini girer; hiç görmediği hatalı geçmişlerle karşılaşır ve hatalar birikir. **Zamanlanmış örnekleme** (*scheduled sampling*), eğitim ilerledikçe doğru sözcüğün yerine modelin tahminini artan olasılıkla koyar (s. 123–125).

## Özet {#ozet}

- BPTT: $W$'nin her geçmiş adımdaki katkısı toplanır.
- $\frac{\partial s_n}{\partial s_k}$ bir Jacobi çarpımıdır; <1 söner, >1 patlar.
- Patlamaya karşı **norm kırpma**, sönmeye karşı **kapılı hücre**, özenli başlatma.
- Seyreltmede bütün adımlarda aynı maske.
- Zamanlanmış örnekleme, eğitim ile üretim arasındaki farkı azaltır.

## Kaynaklar

- `lec7-recurrent-neural-nets.pdf`, s. 73–125. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 10.2, 10.7 ve 10.11](https://www.deeplearningbook.org/contents/rnn.html).
- Razvan Pascanu ve diğerleri, [*On the difficulty of training recurrent neural networks*](https://arxiv.org/abs/1211.5063), 2013.

## İlgili konular

- [LSTM ve GRU](./07c-lstm-ve-gru.md)
- [Otomatik türev ve geri yayılım](./03b-otomatik-turev-ve-geri-yayilim.md)
- [CMP711: Tekrarlayan sinir ağları](../cmp711/09a-tekrarlayan-sinir-aglari.md)
- [CMP784 ders dizini](./index.md)
