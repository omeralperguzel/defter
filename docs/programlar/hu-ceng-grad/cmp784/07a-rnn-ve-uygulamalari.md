# RNN ve uygulamaları

Bu sayfa `lec7-recurrent-neural-nets.pdf` sunumunun 4–72. sayfalarını aynı sırayla anlatır. Devamı [RNN eğitimi](./07b-rnn-egitimi.md) sayfasındadır.

## Dizi modelleme {#dizi-modelleme}

Tümce, tıbbi sinyal, ses dalgası ve video kareleri **dizidir**; sıra anlam taşır (s. 5–8). Basit gösterimler yetmez:

| Gösterim | Sorun |
| --- | --- |
| Sözcük torbası (s. 9–10) | Sırayı atar: "iyi, kötü değil" = "kötü, iyi değil" |
| Konumlu öznitelik vektörü (s. 11–13) | Aynı sözcük başka konumda başka özniteliktir; dil kuralı **her konumda yeniden** öğrenilir |
| Markov modeli (s. 14–15) | Yalnızca son duruma bakar, uzun bağımlılık yok |

Dizi modelinden dört şey beklenir (s. 16): **değişken uzunluk, sırayı koruma, uzun süreli bağımlılık, parametre paylaşımı.**

## Tekrarlayan sinir ağları {#rnn}

**Tekrarlayan sinir ağı** (*recurrent neural network*, RNN) her adımda yeni girdi ile önceki **gizli durumu** birleştirir (s. 18–23):

$$
h_t=\tanh\left(W\begin{pmatrix}x_t\\h_{t-1}\end{pmatrix}\right)=\tanh(W_{xh}x_t+W_{hh}h_{t-1})
$$

**Her adımda aynı fonksiyon ve aynı parametreler** kullanılır. **Açma** (*unrolling*), döngüyü adım sayısı kadar kopyaya çevirir; kopyalar ağırlıkları paylaşır.

![RNN hücresi ve zamanda açılmış hâli](./gorseller/07-01-rnn-acma.svg)

::: tip Alıştırma 1 — Soru
Tek birimli RNN: $W_{xh}=1$, $W_{hh}=0{,}5$, $h_0=0$, yanlılık yok. $x=(1,0,-1)$ için $h_1,h_2,h_3$ nedir? $h_3$ ilk girdiyi "hatırlıyor" mu?
:::

::: details Alıştırma 1 — Cevap
$h_1=\tanh(1)=\mathbf{0{,}762}$, $h_2=\tanh(0{,}381)=\mathbf{0{,}363}$, $h_3=\tanh(0{,}182-1)=\mathbf{-0{,}674}$.

İlk girdi 0 olsaydı $h_3=\tanh(-1)=-0{,}762$ olurdu. Fark vardır ama her adımda küçülür; bu, kaybolan gradyanın ileri geçişteki karşılığıdır.
:::

::: tip Alıştırma 2 — Soru
Girdi boyutu 100, gizli durum 256. Yanlılıkla kaç parametre vardır? Dizi 1000 adım olunca?
:::

::: details Alıştırma 2 — Cevap
$256\cdot100+256\cdot256+256=\mathbf{91\,392}$. Uzunluk 1000 olunca da **aynıdır**; yalnızca hesap ve bellek artar.
:::

## Duygu sınıflandırma {#duygu}

Sözcükler sırayla okunur, yalnızca **son** durum $h_n$ doğrusal sınıflandırıcıya verilir, ara çıktılar yok sayılır (s. 25–30). Uzun yorumda ilk sözcüklerin etkisi azalır; bütün durumların ortalamasını almak veya [dikkat](./08a-dikkat-mekanizmalari.md) kullanmak bunu hafifletir.

## Dil modelleme {#dil-modelleme}

**Dil modeli** geçmiş sözcükleri durumda özetler ve sonraki sözcüğün olasılık dağılımını verir (s. 32–36):

$$
h_n=g(V[x_n;h_{n-1}]+c),\qquad \hat y_n=Wh_n+b,\qquad \hat p_n=\operatorname{softmax}(\hat y_n)
$$

Üretimde $\hat p_n$'den sözcük **örneklenir** ve sonraki girdi olur. Model karakter düzeyinde de eğitilebilir; eğitim ilerledikçe çıktı gürültüden sözcüklere, sonra doğru biçimlenmiş metne döner (s. 37–38). Aynı yöntem Super Mario bölümü gibi metne çevrilebilen her diziyi üretir (s. 40).

## Görüntü altyazısı {#altyazi}

CNN kodlayıcı, RNN kod çözücüdür (s. 41–53):

1. CNN'in son sınıflandırma katmanı atılır, öznitelik vektörü $v$ alınır.
2. $v$, **yalnızca ilk adımda** duruma eklenir: $h_0=\tanh(W_{xh}x_0+W_{hh}h_{-1}+W_{ih}v)$.
3. `<START>` ile başlanır. Örneklenen sözcük sonraki girdi olur.
4. `<END>` örneklenince durulur.

Veri: Microsoft COCO, yaklaşık 120 bin görüntü, görüntü başına 5 tümce (s. 60).

## Işın araması {#isin-aramasi}

Her adımda en olası sözcüğü seçmek (**açgözlü**) en olası **tümceyi** vermeyebilir. Bütün tümceleri denemek ise üsteldir. **Işın araması** (*beam search*) her adımda en iyi $K$ kısmi tümceyi tutar (s. 54–59):

$$
s(w,\hat y^{(k)}_{1:t-1})=\log p(\hat y^{(k)}_{1:t-1}\mid x)+\log p(w\mid\hat y^{(k)}_{1:t-1},x)
$$

Bütün $k$ ve $w$ için puan hesaplanır, en yüksek $K$ tanesi yeni ışın olur. $K=1$ açgözlü aramadır.

::: tip Alıştırma 3 — Soru
İlk sözcük: A 0,6, B 0,4. Ardından A'dan sonra en iyi sözcük 0,4, B'den sonra en iyi sözcük 0,9 olasılıklı. Açgözlü arama ve $K=2$ ışın araması hangi tümceyi bulur?
:::

::: details Alıştırma 3 — Cevap
Açgözlü: A'yı seçer, olasılık $0{,}6\cdot0{,}4=0{,}24$. Işın ($K=2$): B yolunu da tutar, $0{,}4\cdot0{,}9=\mathbf{0{,}36}$ ile **B'li tümceyi** bulur.

Işın araması da en iyiyi **güvence altına almaz**. Uzun tümcelerin log olasılığı daha düşük olduğundan puan çoğu zaman uzunluğa bölünür.
:::

## Diziden diziye modeller {#seq2seq}

Çeviride her İngilizce sözcüğün hizasına bir Fransızca sözcük koymak uygun değildir: uzunluklar farklıdır, sözcükler hizalanmaz, çeviriden önce **tümcenin tamamı** görülmelidir (s. 63–64). **Seq2Seq** (Sutskever ve diğerleri, 2014): Kodlayıcı RNN tümceyi son durumuna sıkıştırır, kod çözücü RNN oradan üretir (s. 65). Zayıf noktası tek vektörlük darboğazdır; [dikkat](./08a-dikkat-mekanizmalari.md) bunu çözer.

| Biçim (s. 66–70) | Örnek |
| --- | --- |
| Bir → bir | Olağan sınıflandırma |
| Bir → çok | Görüntü altyazısı |
| Çok → bir | Duygu sınıflandırma |
| Çok → çok (önce oku, sonra yaz) | Çeviri |
| Çok → çok (eşzamanlı) | Kare başına video sınıflandırma |

## Çok katmanlı ve çift yönlü RNN {#derin-cift-yonlu}

- **Çok katmanlı** (s. 71): Alt katmanın durumları üst katmanın girdisidir. Katmanlar veya zaman arasında atlama bağlantısı eklenebilir.
- **Çift yönlü** (*bidirectional*, s. 72): Biri soldan sağa, biri sağdan sola iki RNN; durumlar birleştirilir. Konuşma tanımada ve çevirinin kodlayıcısında yaygındır.

::: tip Alıştırma 4 — Soru
Çift yönlü RNN neden dil modeli olarak kullanılamaz?
:::

::: details Alıştırma 4 — Cevap
Dil modeli $w_t$'yi yalnızca $w_{<t}$'ye bakarak tahmin eder. Geri yönlü RNN $w_t$'yi ve sonrasını zaten görmüştür, **cevabı sızdırır**. Çift yönlülük, dizinin tamamı hazır olduğunda (etiketleme, kodlama) kullanılır.
:::

## Özet {#ozet}

- RNN: $h_t=\tanh(W_{xh}x_t+W_{hh}h_{t-1})$; parametre uzunluktan bağımsızdır.
- Dil modeli her adımda softmax verir; örneklenen sözcük sonraki girdidir.
- Altyazı: CNN + RNN, görüntü yalnız ilk adımda girer.
- Işın araması $K$ kısmi tümceyi log olasılıkla tutar.
- Seq2Seq tümceyi tek vektöre sıkıştırır.

## Kaynaklar

- `lec7-recurrent-neural-nets.pdf`, s. 4–72. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 10.1–10.5](https://www.deeplearningbook.org/contents/rnn.html).

## İlgili konular

- [RNN eğitimi](./07b-rnn-egitimi.md)
- [Dikkat mekanizmaları](./08a-dikkat-mekanizmalari.md)
- [CMP711: Tekrarlayan sinir ağları](../cmp711/09a-tekrarlayan-sinir-aglari.md)
- [CMP784 ders dizini](./index.md)
