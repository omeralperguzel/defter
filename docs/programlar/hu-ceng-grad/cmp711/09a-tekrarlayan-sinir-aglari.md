# Tekrarlayan sinir ağları

Bu sayfa `lec09-RNNs_LSTMs.pdf` sunumunun 1–27. sayfalarını aynı sırayla anlatır. Devamı [LSTM, kodlayıcı-çözücü ve dikkat](./09b-lstm-ve-kodlayici-cozucu.md) sayfasındadır.

Dil zaman içinde akan bir dizidir. HMM etiketleyici sözcükleri sırayla işler. [İleri beslemeli dil modeli](./08b-ileri-beslemeli-sinirsel-dil-modeli.md) ise zamanı sabit boylu, kayan bir pencereyle taklit eder (s. 3).

## Yalın RNN {#rnn}

**Tekrarlayan sinir ağı** (*recurrent neural network*, RNN), bağlantılarında **döngü** olan ağdır: Bir birimin girdisi, kendi önceki çıktısına bağlıdır (s. 4). Önceki gizli katman $h_{t-1}$ bir **bellek** gibi çalışır ve ilke olarak dizinin başına kadar uzanır (s. 5).

$$
h_t=g(Uh_{t-1}+Wx_t),\qquad y_t=f(Vh_t)
$$

![RNN'in döngülü ve zamanda açılmış gösterimi](./gorseller/09-01-rnn-acilimi.svg)

$U$, $V$, $W$ **bütün adımlarda ortaktır**, yalnızca $h$ ve $y$ her adımda yeniden hesaplanır (s. 6–8).

```text
ileriRNN(x):
  h[0] = 0
  i = 1 … uzunluk(x):
    h[i] = g(U h[i−1] + W x[i])
    y[i] = f(V h[i])
  y döndür
```

::: tip Alıştırma 1 — Soru
Tek gizli birimli bir RNN'de $U=0{,}5$, $W=1$, $V=2$, $g=\text{ReLU}$, $f(z)=z$, $h_0=0$. $x=(1,0,2)$ dizisi için $h$ ve $y$ değerlerini bul. $x_1$'in $h_3$'e katkısı nedir?
:::

::: details Alıştırma 1 — Cevap
| $t$ | $x_t$ | $h_t$ | $y_t$ |
| --- | --- | --- | --- |
| 1 | 1 | $0{,}5\cdot0+1=1$ | 2 |
| 2 | 0 | $0{,}5\cdot1+0=0{,}5$ | 1 |
| 3 | 2 | $0{,}5\cdot0{,}5+2=2{,}25$ | 4,5 |

$x_1$'in katkısı $U^2W=0{,}25$'tir: Her adımda yarıya iner.
:::

**Eğitim:** Ağ, girdinin uzunluğu kadar **açılır** (*unrolling*) ve olağan bir ileri beslemeli çizge gibi geri yayılımla eğitilir (s. 9). Buna **zamanda geri yayılım** (*backpropagation through time*, BPTT) denir (s. 54).

## Dil modeli olarak RNN {#rnn-dil-modeli}

Dil modeli, dizinin olasılığını zincir kuralıyla hesaplar: $P(w_{1:n})=\prod_{i=1}^{n}P(w_i\mid w_{<i})$ (s. 11).

| Model | Bağlam |
| --- | --- |
| N-gram | $n-1$ sözcük |
| İleri beslemeli | Pencere boyu |
| RNN | İlke olarak bütün önceki sözcükler |

Kaynak: s. 12.

**İleri çıkarım** (s. 13–14):

$$
e_t=Ex_t,\qquad h_t=g(Uh_{t-1}+We_t),\qquad\hat y_t=\text{softmax}(Vh_t)
$$

| Matris | $E$ | $W$ | $U$ | $V$ |
| --- | --- | --- | --- | --- |
| Boyut | $d\times\lvert V\rvert$ | $d_h\times d$ | $d_h\times d_h$ | $\lvert V\rvert\times d_h$ |

$\hat y_t[k]$, sonraki sözcüğün $k$ olma olasılığıdır: $P(w_{t+1}=k\mid w_1,\dots,w_t)=\hat y_t[k]$ (s. 15).

::: warning Dizin notu
Sunumun 15. sayfasında dizi olasılığı $\prod_i y_i[w_i]$ yazılmıştır. Aynı sayfadaki $\hat y_t[k]=P(w_{t+1}=k\mid\dots)$ tanımıyla tutarlı biçim $\prod_i\hat y_{i-1}[w_i]$ olur. Burada $\hat y_0$, `<s>` okunduktan sonraki dağılımdır.
:::

::: tip Alıştırma 2 — Soru
$|V|=10.000$, $d=d_h=200$ için RNN dil modelinin parametre sayısını bul. $V=E^\top$ paylaşılırsa ne kadar azalır?
:::

::: details Alıştırma 2 — Cevap
$E$: 2.000.000; $W$: 40.000; $U$: 40.000; $V$: 2.000.000. Toplam **4.080.000**.

**Ağırlık paylaşımıyla** (*weight tying*, kitap Bölüm 14.2.3) $V$ ayrıca öğrenilmez: **2.080.000**.
:::

### Eğitim {#egitim}

Metin kendi gözetimini sağlar (*self-supervision*). $t$ anındaki kayıp, doğru sonraki sözcüğün negatif log olasılığıdır (s. 16):

$$
L_{CE}(\hat y_t,y_t)=-\log\hat y_t[w_{t+1}]
$$

Dizinin kaybı adımların ortalamasıdır. **Öğretmen zorlaması** (*teacher forcing*): Model yanlış tahmin etse de sonraki adımda kendi tahmini değil, **doğru sözcük** verilir (s. 17).

::: tip Örnek 1 — Soru
"So long and thanks" eğitim cümlesinde model `long`, `and`, `thanks` sözcüklerine sırayla 0,5; 0,2; 0,1 olasılık verdi. İkinci adımda en olası tahmini `ago` idi. Kaybı hesapla. Üçüncü adımın girdisi nedir?
:::

::: info Örnek 1 — Cevap
$$
L=-\tfrac13(\ln0{,}5+\ln0{,}2+\ln0{,}1)=\tfrac13(0{,}693+1{,}609+2{,}303)\approx\mathbf{1{,}535}
$$

Üçüncü adımın girdisi `ago` değil, doğru sözcük **`and`**'dir (öğretmen zorlaması). Bu kayıp $e^{1{,}535}\approx4{,}64$ [perplexity](./03a-n-gram-dil-modelleri.md) değerine karşılık gelir.
:::

## RNN ile diğer görevler {#diger-gorevler}

![Dizi etiketleme, dizi sınıflandırma, dil modelleme ve kodlayıcı-çözücü mimarileri](./gorseller/09-02-rnn-gorev-mimarileri.svg)

**Dizi etiketleme** (*sequence labeling*): Her öğeye bir etiket verilir, sözcük türü etiketleme gibi. Girdi hazır gömmelerdir, her adımda etiketler üzerinde softmax vardır (s. 19).

**Dizi sınıflandırma:** Son gizli durum $h_n$ bütün metnin özetidir ve bir ileri beslemeli ağa verilir. Ara adımların kaybı yoktur, hata sondan bütün RNN'e yayılır. Seçenek olarak bütün durumların ortalaması alınır: $h_{mean}=\frac1n\sum_ih_i$ (s. 20–21).

**Metin üretimi:** **Özbağlanımlı üretim** (*autoregressive generation*), örneklenen sözcüğü sonraki adımın girdisi yapar. `<s>` yerine göreve uygun bir bağlam verilirse çeviri (kaynak cümle) veya özetleme (uzun metin) yapılır (s. 22–23).

::: tip Alıştırma 3 — Soru
Her görev için uygun mimariyi seç: (a) Yorum olumlu mu? (b) Metindeki kişi adlarını işaretle (c) Cümlenin devamını yaz (d) Türkçeden İngilizceye çevir
:::

::: details Alıştırma 3 — Cevap
(a) Dizi sınıflandırma (b) Dizi etiketleme (c) Dil modelleme (d) Kodlayıcı-çözücü: girdi ile çıktı uzunluğu farklı olabilir.
:::

## Yığılmış ve çift yönlü RNN {#yigilmis-ve-cift-yonlu}

![Üç katmanlı yığılmış RNN ve iki yönü birleştiren çift yönlü RNN](./gorseller/09-03-yiginli-ve-cift-yonlu-rnn.svg)

**Yığılmış RNN** (*stacked*): Bir katmanın çıktı dizisi sonrakinin girdisidir. Genellikle tek katmandan başarılıdır ama eğitim maliyeti hızla artar (s. 25).

**Çift yönlü RNN** (*bidirectional*): Biri baştan sona, öteki sondan başa çalışan iki bağımsız RNN'dir. Çıktıları birleştirilir ve her konum hem sol hem sağ bağlamı görür (s. 26):

$$
h_t=[\overrightarrow{h_t};\,\overleftarrow{h_t}]
$$

Dizi sınıflandırmada iki yönün **son** durumları birleştirilir: $\overrightarrow{h_n}$ ve $\overleftarrow{h_1}$ (s. 27).

::: tip Alıştırma 4 — Soru
Çift yönlü RNN neden sözcük türü etiketlemede kullanılabilir ama soldan sağa metin üreten bir dil modelinde kullanılamaz?
:::

::: details Alıştırma 4 — Cevap
Etiketlemede bütün cümle baştan bellidir, sağ bağlam belirsizliği çözmeye yardım eder. Dil modelinde ise tahmin edilecek sözcük sağ taraftadır: Geri yönlü RNN cevabı önceden görürdü. Üretimde de sağ bağlam henüz yoktur.
:::

## Özet {#ozet}

- RNN gizli durumu adımdan adıma taşır: $h_t=g(Uh_{t-1}+Wx_t)$. Ağırlıklar adımlar arasında ortaktır.
- Dil modeli olarak sabit pencere sınırı yoktur. Öğretmen zorlamasıyla eğitilir.
- Aynı yapı etiketleme, sınıflandırma ve üretimde kullanılır, yalnızca çıktının alındığı yer değişir.
- Yığma derinlik, çift yönlülük sağ bağlam kazandırır.

## Kaynaklar

- `lec09-RNNs_LSTMs.pdf`, s. 1–27, 39 ve 54–55. PDF bu depoda bulunmaz. Örnek 1 ve alıştırmalar bu not için yazılmıştır, sayıları kurgusaldır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 14](https://web.stanford.edu/~jurafsky/slp3/14.pdf), s. 1–13.

## İlgili konular

- [LSTM, kodlayıcı-çözücü ve dikkat](./09b-lstm-ve-kodlayici-cozucu.md)
- [İleri beslemeli sinirsel dil modeli](./08b-ileri-beslemeli-sinirsel-dil-modeli.md)
- [CMP711 ders dizini](./index.md)
