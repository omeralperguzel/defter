# Dikkat mekanizmaları

Bu sayfa `lec8-attention-transformers.pdf` sunumunun 4–77. sayfalarını aynı sırayla anlatır. Devamı [Transformer ve doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md) sayfasındadır.

## Dikkat modelleri {#neden}

Yalın derin ağ sabit boyutlu girdiden sabit boyutlu çıktı üretir; görüntü sınıflandırmada iyidir. Çeviride girdi ve çıktı **farklı uzunlukta dizilerdir**, konumlar arasında açık bir eşleşme yoktur (s. 14–15).

Yalın Seq2Seq bütün tümceyi tek vektöre $v$ sıkıştırır: $p(y_1,\dots,y_{T'}\mid x)=\prod_tp(y_t\mid v,y_{<t})$. İki sorunu vardır (s. 16–17):

1. **Darboğaz:** 50 sözcük tek vektöre sığmaz, çok büyük model ister.
2. **Uzun bağımlılık:** Gradyan 50 adım geri gitmelidir.

## İçerik temelli yumuşak dikkat {#yumusak-dikkat}

Kod çözücü her adımda kodlayıcının **bütün** durumlarının ağırlıklı ortalamasını alır (Bahdanau ve diğerleri, s. 18–20):

$$
e_{ij}=a(s_{i-1},h_j)=v_a^\top\tanh(W_as_{i-1}+U_ah_j),\qquad
\alpha_{ij}=\frac{\exp(e_{ij})}{\sum_{k=1}^{T_x}\exp(e_{ik})},\qquad
c_i=\sum_{j=1}^{T_x}\alpha_{ij}h_j
$$

$s_{i-1}$ kod çözücünün önceki durumu, $h_j$ kodlayıcının $j$. durumu, $c_i$ **bağlam vektörüdür** (*context vector*).

- Darboğaz kalkar: $c_i$ her adımda yeniden hesaplanır.
- Hesap çizgesinde **kısa yollar** oluşur, gradyan doğrudan $h_j$'ye akar.
- Kodlayıcı çift yönlü olunca $h_j$ iki yandaki bağlamı da taşır.

![Dikkatli kodlayıcı–kod çözücü](./gorseller/08-01-dikkat.svg)

Maliyet $O(T_x\,T_y)$'dir, ama matris işlemleriyle koşut yapılır (s. 21).

**Ağırlık haritası** (s. 22–26): İngilizce–Fransızca örneğinde köşegen, sözcüklerin aynı sırada karşılık bulduğunu gösterir. "European Economic Area" → "zone économique européenne" bölümünde **sıra tersine döner** ve dikkat bunu kendiliğinden öğrenir. Uzun tümcelerde başarım düşmez (s. 27).

::: tip Alıştırma 1 — Soru
Puanlar $e=(2,1,0)$, kodlayıcı durumları $h_1=(1,0)$, $h_2=(0,1)$, $h_3=(1,1)$. Bağlam vektörü nedir?
:::

::: details Alıştırma 1 — Cevap
$e^2+e^1+e^0=7{,}389+2{,}718+1=11{,}107$. $\alpha=(0{,}665;\,0{,}245;\,0{,}090)$.

$c=(0{,}665+0{,}090;\;0{,}245+0{,}090)=\mathbf{(0{,}755;\,0{,}335)}$.
:::

**Eksikleri** (s. 29): Konuşma veya el yazısı tanıma gibi **tekdüze hizalı** görevlerde yeterince güçlü bir önyargı taşımaz; 1000'den uzun dizilerde zorlanır.

## Konum temelli dikkat {#konum-temelli}

Ağırlık içeriğe değil, **önceki ağırlıkların yerine** göre hesaplanır (s. 30). Graves'in el yazısı üretiminde ağırlık $K$ Gauss'un karışımıdır (s. 31–32):

$$
\phi(t,u)=\sum_{k=1}^{K}\alpha_t^k\exp\big(-\beta_t^k(\kappa_t^k-u)^2\big),\qquad \kappa_t^k=\kappa_{t-1}^k+\exp(\hat\kappa_t^k)
$$

$\exp$ hep pozitif olduğu için merkez **yalnızca ileri** gider. Tekdüze hizalamada iyidir, ama kaymayı tahmin etmek zordur (s. 33). İçerik ve konum temelli dikkat birleştirilebilir (s. 34).

## Puan fonksiyonları {#puan-fonksiyonlari}

$q$ sorgu, $k$ anahtardır (s. 35):

| Ad | $a(q,k)$ | Özellik |
| --- | --- | --- |
| MLP / toplamsal | $w_2^\top\tanh(W_1[q;k])$ | Esnek, çok veride iyi |
| Çift doğrusal | $q^\top Wk$ | Boyutlar farklı olabilir |
| Nokta çarpımı | $q^\top k$ | **Parametresiz**, boyutlar eşit olmalı |
| Ölçekli nokta çarpımı | $\frac{q^\top k}{\sqrt{\lvert k\rvert}}$ | Boyut büyüyünce puanların şişmesini önler |

::: tip Alıştırma 2 — Soru
$q$ ve $k$'nin elemanları bağımsız, ortalaması 0, varyansı 1 ise $q^\top k$'nin varyansı nedir? Ölçekleme neden gerekir?
:::

::: details Alıştırma 2 — Cevap
$\operatorname{Var}(q^\top k)=\sum_{i=1}^{d}\operatorname{Var}(q_ik_i)=\mathbf d$. Standart sapma $\sqrt d$ ile büyür. Büyük puanlar softmax'ı tek konuma **doyurur** ve gradyan neredeyse sıfır olur. $\sqrt d$'ye bölmek varyansı 1'e getirir.
:::

## CTC {#ctc}

**CTC** (*connectionist temporal classification*), yumuşak dikkatten eskidir ve hâlâ kullanılır (s. 36–39). Çıktıya **boşluk** (–) belirteci eklenir, girdi uzunluğundaki **bütün** hizalamaların olasılığı toplanır:

$$
p(l\mid x)=\sum_{\pi\in\mathcal B^{-1}(l)}p(\pi\mid x)=\sum_{\pi\in\mathcal B^{-1}(l)}\prod_{t}y^t_{\pi_t}
$$

$\mathcal B$ önce **art arda yinelenenleri** birleştirir, sonra boşlukları siler: $\mathcal B(aa\text{–}ab)=aab$. Toplam, ileri–geri algoritmasıyla (dinamik programlama) hesaplanır. Hizalama tekdüze olmalıdır; $y_i$'ler hizalama ve $x$ verilince koşullu bağımsız sayılır.

::: tip Alıştırma 3 — Soru
$T=3$, simgeler $\{a,\text{–}\}$, her adımda $p(a)=0{,}6$, $p(\text{–})=0{,}4$. $p(\text{"a"}\mid x)$ nedir?
:::

::: details Alıştırma 3 — Cevap
8 yoldan "a" vermeyen ikisi çıkarılır: $\text{–––}$ (boş, $0{,}064$) ve $a\text{–}a$ ("aa", $0{,}6\cdot0{,}4\cdot0{,}6=0{,}144$).

$p=1-0{,}064-0{,}144=\mathbf{0{,}792}$.
:::

## Görsel dikkat: yumuşak ve sert {#yumusak-sert}

İnsan gözü sahnenin tamamını değil seçtiği bölümlerini yüksek çözünürlükte işler. **RAM** (*recurrent attention model*) her adımda bakılacak tek yamayı seçer (s. 41–44).

| | Yumuşak | Sert |
| --- | --- | --- |
| Ne yapar? | Bütün konumlara ağırlık verir | Tek konum **seçer** |
| Doğası | Belirlenimci | Rastgele örnekleme |
| Gradyan | Tam, geri yayılım | Kestirim (pekiştirmeli öğrenme) |
| Maliyet | $O(\text{girdi boyu})$ | $O(1)$ |
| Eğitim | Kolay | Zor, yüksek varyans |

CTC, gradyanı tam hesaplanabilen sert dikkat sayılabilir (s. 42).

## Dikkat ve bellek {#bellek}

Yinelenen durum uzun süre bilgi saklayamaz: sağlam saklama büzücü dinamik ister, bu da gradyanı söndürür (s. 46–48, bkz. [RNN eğitimi](./07b-rnn-egitimi.md#kaybolan-gradyan)). **Dış bellekteki** bilgi ise okunana dek bozulmadan durur (s. 50). Dikkat, bu belleği okuma işlemidir. **Bellek ağları** (*memory networks*) ve sinirsel Turing makinesi (NTM) bu fikri kullanır (s. 51).

## Show, Attend and Tell {#show-attend-tell}

*Show, Attend and Tell* (s. 52–70): CNN'in son vektörü yerine **alt** bir evrişim katmanının $L$ konumundaki vektörler $a_1,\dots,a_L$ kullanılır; böylece her vektör görüntünün bir bölgesine karşılık gelir. LSTM her sözcükte yeniden ağırlık hesaplar:

$$
e_{ti}=f_\text{att}(a_i,h_{t-1}),\qquad\alpha_t=\operatorname{softmax}(e_t)
$$

- **Yumuşak:** $\hat z_t=\sum_i\alpha_{ti}a_i$. Uçtan uca türevlenebilir; beklenen bağlam vektörüdür.
- **Sert:** $s_t\sim\operatorname{Multinoulli}(\alpha_t)$, $\hat z_t=a_{s_t}$. Marjinal log olabilirliğin **alt sınırı** eniyilenir:

$$
L_s=\sum_sp(s\mid a)\log p(y\mid s,a)\le\log\sum_sp(s\mid a)p(y\mid s,a)=\log p(y\mid a)
$$

Eşitsizlik Jensen'dendir. Kestiricinin varyansı taban çizgisi ve entropi terimiyle düşürülür. Sunuma göre yumuşak dikkat yaklaşık 2, sert dikkat 4 BLEU kazandırır (s. 70). Ağırlık haritası modelin nerede yanıldığını da gösterir (s. 69).

::: tip Alıştırma 4 — Soru
Bağlam vektörü neden son tam bağlı katmandan değil de alt evrişim katmanından alınır?
:::

::: details Alıştırma 4 — Cevap
Tam bağlı katman uzam bilgisini yok eder; seçilecek **konum** kalmaz. Evrişim haritasında her konum görüntünün belirli bir bölgesini temsil eder, dikkat hangi bölgeye bakacağını seçebilir.
:::

## Kapılı tekrarlayan birimden dikkate {#kapidan-dikkate}

GRU güncellemesi $h_t=u_t\odot h_{t-1}+(1-u_t)\odot\tilde h_t$ açılırsa durum, geçmiş adayların **ağırlıklı toplamıdır** (s. 73–75):

$$
h_t=\sum_{i=1}^{t}\Big(\prod_{j=i+1}^{t}u_j\Big)(1-u_i)\odot\tilde h_i
$$

Ağırlıklar birbirine bağımlıdır. Dört adımda özgürleştirilir:

1. Ağırlıkları bağımsız kıl: $h_t=\sum_i\alpha_i\tilde h_i$, $\alpha_i\propto\exp(\text{ATT}(\tilde h_i,x_t))$.
2. Adayları özgür kıl: $\tilde h_i$ yerine yalnızca girdiye bağlı $f(x_i)$. Artık **tekrarlama yok**.
3. Anahtar ile değeri ayır: $h_t=\sum_i\alpha_iV(f(x_i))$, $\alpha_i\propto\exp(\text{ATT}(K(f(x_i)),Q(x_t)))$.
4. Birden çok **baş** kullan.

Ulaşılan nokta Transformer'dır.

### Genelleştirilmiş nokta çarpımı dikkati {#genel-dikkat}

Satırları sorgu, anahtar ve değer olan $Q,K,V$ matrisleriyle (s. 76–77):

$$
A(Q,K,V)=\operatorname{softmax}(QK^\top)V
$$

Softmax **satır satır** alınır: her sorgunun ağırlıkları toplamı 1'dir.

::: tip Alıştırma 5 — Soru
$q=(1,0)$; $K=\{(1,0),(0,1),(1,1)\}$; $V=\{(1,0),(0,2),(2,2)\}$. Ölçekli nokta çarpımı dikkatinin çıktısı nedir?
:::

::: details Alıştırma 5 — Cevap
Puanlar $(1,0,1)/\sqrt2=(0{,}707;\,0;\,0{,}707)$. Ağırlıklar $(0{,}401;\,0{,}198;\,0{,}401)$.

Çıktı: $0{,}401(1,0)+0{,}198(0,2)+0{,}401(2,2)=\mathbf{(1{,}203;\,1{,}198)}$.
:::

## Özet {#ozet}

- Dikkat: puan → softmax → ağırlıklı toplam. Darboğazı kaldırır, gradyana kısa yol açar.
- İçerik temelli genel amaçlıdır; konum temelli ve CTC tekdüze hizalamada güçlüdür.
- Yumuşak: türevlenebilir, $O(n)$. Sert: örnekleme, yüksek varyans, alt sınır eniyilemesi.
- Puanı $\sqrt d$'ye bölmek softmax'ın doymasını önler.
- Kapılı birimin açılmış hâli zaten ağırlıklı toplamdır; dikkat ağırlıkları özgürleştirir.

## Kaynaklar

- `lec8-attention-transformers.pdf`, s. 4–77. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 10.12](https://www.deeplearningbook.org/contents/rnn.html) ve [Bölüm 12.4.5](https://www.deeplearningbook.org/contents/applications.html).
- Dzmitry Bahdanau ve diğerleri, [*Neural Machine Translation by Jointly Learning to Align and Translate*](https://arxiv.org/abs/1409.0473), 2015.
- Kelvin Xu ve diğerleri, [*Show, Attend and Tell*](https://arxiv.org/abs/1502.03044), 2015.

## İlgili konular

- [Transformer ve doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md)
- [LSTM ve GRU](./07c-lstm-ve-gru.md)
- [CMP711: LSTM ve kodlayıcı–kod çözücü](../cmp711/09b-lstm-ve-kodlayici-cozucu.md)
- [CMP784 ders dizini](./index.md)
