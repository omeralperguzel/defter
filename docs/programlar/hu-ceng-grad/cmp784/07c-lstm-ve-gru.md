# LSTM ve GRU

Bu sayfa `lec7-recurrent-neural-nets.pdf` sunumunun 126–160. sayfalarını aynı sırayla anlatır. Devamı [Dikkat mekanizmaları](./08a-dikkat-mekanizmalari.md) sayfasındadır.

## Kapılı hücreler {#neden-kapi}

Yalın RNN her adımda durumu baştan yazar. **Kapılı hücre** neyin girip neyin kalacağını öğrenilen 0–1 arası çarpanlarla denetler (s. 126). Ana fikir, bilgiyi çarparak değil **toplayarak** taşıyan ayrı bir **hücre durumudur** $c_t$ (s. 127–132).

## Uzun kısa süreli bellek (LSTM) {#lstm}

**Uzun kısa süreli bellek** (*long short-term memory*, LSTM). $\odot$ eleman bazında çarpımdır, $[x_t;h_{t-1}]$ birleştirmedir (s. 133–139):

$$
\begin{aligned}
f_t&=\sigma(W_f[x_t;h_{t-1}]+b_f) &&\text{unutma kapısı: eskiden ne kalsın?}\\
i_t&=\sigma(W_i[x_t;h_{t-1}]+b_i) &&\text{girdi kapısı: yeniden ne yazılsın?}\\
o_t&=\sigma(W_o[x_t;h_{t-1}]+b_o) &&\text{çıktı kapısı: ne dışarı verilsin?}\\
c_t&=f_t\odot c_{t-1}+i_t\odot\tanh(W[x_t;h_{t-1}])\\
h_t&=o_t\odot\tanh(c_t)
\end{aligned}
$$

![LSTM hücresi: hücre durumu ve üç kapı](./gorseller/07-03-lstm.svg)

1997'deki **özgün** hücrede unutma kapısı **yoktu**: $c_t=c_{t-1}+i_t\odot\tanh(\cdot)$ (s. 133). Hücre hiç boşalamadığı için unutma kapısı sonradan eklendi.

| $i_t$ | $f_t$ | Davranış (s. 138) |
| --- | --- | --- |
| 0 | 1 | Önceki değeri **koru** |
| 1 | 1 | Önceki değere **ekle** |
| 0 | 0 | Değeri **sil** |
| 1 | 0 | Değerin **üzerine yaz** |

::: tip Alıştırma 1 — Soru
Tek birim: $c_{t-1}=2$, $f=0{,}9$, $i=0{,}5$, aday $\tanh(\cdot)=-0{,}8$, $o=0{,}6$. $c_t$ ve $h_t$ nedir?
:::

::: details Alıştırma 1 — Cevap
$c_t=0{,}9\cdot2+0{,}5\cdot(-0{,}8)=\mathbf{1{,}4}$. $h_t=0{,}6\cdot\tanh(1{,}4)=0{,}6\cdot0{,}885=\mathbf{0{,}531}$.
:::

### Kaybolan gradyanı neden azaltır? {#lstm-gradyan}

Hücre yolu boyunca (kapıların $c_{t-1}$'e dolaylı bağlılığı yok sayılırsa) türev yalnızca unutma kapısıdır (s. 159):

$$
\frac{\partial c_t}{\partial c_{t-1}}\approx f_t,\qquad \frac{\partial c_n}{\partial c_k}\approx\prod_{j=k+1}^nf_j
$$

Yalın RNN'deki $f'(\cdot)U$ çarpımı bu yolda yoktur. $f\approx1$ iken gradyan neredeyse değişmeden geçer. ResNet'in [atlama bağlantısıyla](./05b-cnn-mimarileri.md#resnet) aynı fikirdir: **toplamsal yol**.

Patlamayı bütünüyle önlemez, kırpma yine kullanılır.

::: tip Alıştırma 2 — Soru
Unutma kapısının yanlılığı 0 ve 2 iken, kapının geri kalan girdisi 0 sayılırsa 20 adım sonra gradyan çarpanı ne olur?
:::

::: details Alıştırma 2 — Cevap
$b_f=0$: $f=\sigma(0)=0{,}5$, $0{,}5^{20}\approx\mathbf{9{,}5\cdot10^{-7}}$. $b_f=2$: $f=\sigma(2)=0{,}881$, $0{,}881^{20}\approx\mathbf{0{,}079}$. Büyük pozitif yanlılıkla başlatmanın nedeni budur.
:::

## LSTM çeşitleri {#lstm-turleri}

- **Gözetleme** (*peephole*, s. 143): Kapılar hücre durumunu da görür; $f_t$ ve $i_t$ $c_{t-1}$'i, $o_t$ $c_t$'yi.
- **Bağlı kapılar** (s. 144): $f_t=1-i_t$. Yalnızca yeni yazılan kadar unutulur.
- **Tam kapı tekrarı** (s. 144): Kapılar önceki kapı değerlerini de girdi alır.

*LSTM: A Search Space Odyssey* (s. 145–146) 8 türü karşılaştırdı: Hiçbiri standart LSTM'i belirgin biçimde geçmedi. Kapıları bağlamak ve gözetlemeyi atmak başarımı çok bozmadan modeli yalınlaştırır. **En kritik parçalar unutma kapısı ve çıktı aktivasyonudur.**

## Kapılı tekrarlayan birim (GRU) {#gru}

**Kapılı tekrarlayan birim** (*gated recurrent unit*, GRU) LSTM'in yalın hâlidir (s. 148–153): unutma ve girdi kapısı tek **güncelleme** kapısında, hücre ve gizli durum tek durumda birleşir.

$$
\begin{aligned}
r_t&=\sigma(W_r[x_t;h_{t-1}]+b_r) &&\text{sıfırlama kapısı}\\
h'_t&=\tanh(W[x_t;\,r_t\odot h_{t-1}]) &&\text{aday durum}\\
z_t&=\sigma(W_z[x_t;h_{t-1}]+b_z) &&\text{güncelleme kapısı}\\
h_t&=(1-z_t)\odot h_{t-1}+z_t\odot h'_t
\end{aligned}
$$

- $r\approx0$: Geçmiş yok sayılır, aday yalnızca yeni girdiden kurulur. Kısa süreli bağımlılık taşıyan birimlerde sıfırlama kapısı sık etkinleşir.
- $z\approx0$: Eski durum **kopyalanır**, gradyan söner değil akar.

**Kaynaktan fark:** 154. sayfa "$z$ 1'e yakınsa bilgi adımlar boyunca kopyalanır" der. 153. sayfadaki formülde ise kopyalama **$z\approx0$** iken olur. Bazı kaynaklar $h_t=z\odot h_{t-1}+(1-z)\odot h'$ yazar; o gösterimde 154. sayfa doğrudur. Sınavda önce formülü yaz, yorumu ona göre yap.

::: tip Alıştırma 3 — Soru
Girdi 100, gizli durum 256, yanlılıklar dahil. Yalın RNN, GRU ve LSTM'in parametre sayılarını bul.
:::

::: details Alıştırma 3 — Cevap
Bir blok $256\cdot(100+256)+256=91\,392$.

| Model | Blok | Parametre |
| --- | --- | --- |
| Yalın RNN | 1 | **91.392** |
| GRU | 3 | **274.176** |
| LSTM | 4 | **365.568** |
:::

::: tip Alıştırma 4 — Soru
LSTM ile GRU'yu üç yönden karşılaştır.
:::

::: details Alıştırma 4 — Cevap
| | LSTM | GRU |
| --- | --- | --- |
| Durum | $c_t$ ve $h_t$ | Yalnız $h_t$ |
| Kapı | 3 (unutma, girdi, çıktı) | 2 (sıfırlama, güncelleme) |
| Eski ile yeni | $f$ ve $i$ bağımsız: hem koruyup hem ekleyebilir | $1-z$ ve $z$ bağlı |

GRU'nun parametresi daha azdır, bazı görevlerde LSTM'i geçer (s. 148); genel bir kazanan yoktur.
:::

## Evrimsel mimari arama {#mimari-arama}

LSTM'in tasarımı biraz keyfî görünür. Jozefowicz ve diğerleri (2015) evrimsel aramayla daha iyisini aradı (s. 155–158): En iyi 100 mimari tutulur, bazılarına rastgele değişiklik uygulanır (doğrusal olmayan fonksiyonu veya işlemi değiştir, düğüm ekle veya çıkar), GRU ölçüt alınır. Bulunan üç mimari GRU'ya çok benzer ve onu az farkla geçer. Asıl sonuç: **Unutma kapısı büyük pozitif yanlılıkla başlatılan LSTM, hem olağan LSTM'i hem GRU'yu geçti.**

**Değerlendirme** (s. 160): Özenle eğitilen yalın RNN de uzunca bağımlılık öğrenebilir, ama kapılı ve toplamsal hücreler çoğu zaman doğrudan çalışır. Bedeli, hücre başına daha çok parametre ve hesaptır.

## Özet {#ozet}

- LSTM: $c_t=f\odot c_{t-1}+i\odot\tilde c$, $h_t=o\odot\tanh(c_t)$.
- Gradyan hücre yolunda $\prod f_j$ ile çarpılır; $f\approx1$ uzun bellek demektir.
- Unutma kapısının yanlılığını büyük pozitif başlat.
- GRU: iki kapı, tek durum, $h_t=(1-z)\odot h_{t-1}+z\odot h'$.
- Parametre oranı RNN : GRU : LSTM = 1 : 3 : 4.

## Kaynaklar

- `lec7-recurrent-neural-nets.pdf`, s. 126–160. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 10.10](https://www.deeplearningbook.org/contents/rnn.html).
- Klaus Greff ve diğerleri, [*LSTM: A Search Space Odyssey*](https://arxiv.org/abs/1503.04069), 2015.

## İlgili konular

- [RNN eğitimi](./07b-rnn-egitimi.md)
- [Dikkat mekanizmaları](./08a-dikkat-mekanizmalari.md)
- [CMP711: LSTM ve kodlayıcı–kod çözücü](../cmp711/09b-lstm-ve-kodlayici-cozucu.md)
- [CMP784 ders dizini](./index.md)
