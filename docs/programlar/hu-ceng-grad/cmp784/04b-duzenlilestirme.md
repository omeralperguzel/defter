# Düzenlileştirme

Bu sayfa `lec4-training-deep-nets.pdf` sunumunun 55–78. sayfalarını aynı sırayla anlatır. Devamı [Eniyileme](./04c-eniyileme.md) sayfasındadır.

**Düzenlileştirme** (*regularization*), eğitim hatasını değil **genelleme** hatasını düşürmeyi amaçlayan her değişikliktir.

## Genellemeyi iyileştirmek {#dort-yol}

1. **Daha çok veri topla.** Hesap gücü yetiyorsa neredeyse hep en iyi seçenektir.
2. **Doğru kapasiteyi seç.** Gerçek düzenlilikleri öğrenecek kadar büyük, rastlantısal olanları öğrenemeyecek kadar küçük olsun.
3. **Çok modelin ortalamasını al.** Modeller farklı biçimde olabilir veya verinin farklı alt kümelerinde eğitilebilir (**torbalama**, *bagging*).
4. **Bayesçi yaklaşım.** Tek mimari, birçok ağırlık vektörü; tahminlerin ortalaması alınır (s. 56).

Kapasite dört yoldan sınırlanır: mimari, erken durdurma, ağırlık cezası ve gürültü. Çoğunlukla birkaçı birlikte kullanılır (s. 57).

## Ağırlık cezası: L2 ve L1 {#agirlik-cezasi}

Ağda parametre sayısı çoğu zaman örnek sayısından fazladır, bu yüzden ceza önemlidir (s. 58).

**L2** (s. 59): $\frac\lambda2\lVert\theta\rVert_2^2$ eklenir. Güncelleme:

$$
\theta\leftarrow\theta-\eta(\nabla L+\lambda\theta)=(1-\lambda\eta)\,\theta-\eta\nabla L
$$

Ağırlık her adımda sabit bir **oranla** küçülür. Bu yüzden **ağırlık sönümü** (*weight decay*) de denir.

**L1** (s. 60): $\frac\lambda2\lVert\theta\rVert_1$ eklenir, türevi işaret fonksiyonudur:

$$
\theta\leftarrow\theta-\tfrac{\lambda\eta}2\operatorname{sign}(\theta)-\eta\nabla L
$$

Ağırlık her adımda sabit bir **miktar** küçülür ve sıfıra ulaşabilir. Sonuç **seyrek** ağırlıklardır. $\lambda$ büyüdükçe daha çok ağırlık sıfırlanır.

::: tip Alıştırma 1 — Soru
Veri gradyanı 0 olsun. $\lambda\eta=0{,}1$. $\theta=(2;\,0{,}04)$ için bir L2 adımı ve bir L1 adımı uygula. Küçük ağırlığa ne olur?
:::

::: details Alıştırma 1 — Cevap
- L2: $0{,}9\cdot\theta=\mathbf{(1{,}8;\,0{,}036)}$. İkisi de %10 küçülür, hiçbiri sıfır olmaz.
- L1: her birinden $0{,}05$ düşer: $(1{,}95;\,-0{,}01)$. İkinci ağırlık işaret değiştirir; uygulamada sıfırda durdurulur: $\mathbf{(1{,}95;\,0)}$.

L2 büyük ağırlığı, L1 küçük ağırlığı daha çok etkiler.
:::

## Veri artırma {#veri-artirma}

**Veri artırma** (*data augmentation*), etiketi değiştirmeyen dönüşümlerle yapay örnek üretir: yatay çevirme, rastgele kırpma, karşıtlık ve renk değişimi (s. 61). Ağa "bu değişikliklere **değişmez** ol" demenin yoludur.

| Yöntem (s. 62) | Girdi | Etiket |
| --- | --- | --- |
| RandAugment | 14 fotometrik ve geometrik dönüşümün rastgele bileşimi | Aynı |
| Mixup | $\tilde x=\lambda x_i+(1-\lambda)x_j$ | $\tilde y=\lambda y_i+(1-\lambda)y_j$ |
| CutMix | Bir görüntüden kesilen dikdörtgen ötekine yapıştırılır | Alan oranında karışır |

::: tip Alıştırma 2 — Soru
$224\times224$ kedi görüntüsüne $112\times112$ köpek parçası CutMix ile yapıştırılıyor. Etiket ne olur? Rakam tanımada yatay çevirme neden sakıncalıdır?
:::

::: details Alıştırma 2 — Cevap
Parçanın alan oranı $\frac{112^2}{224^2}=0{,}25$. Etiket **%75 kedi, %25 köpek** olur.

Rakamda çevirme **etiketi bozar**: çevrilmiş 2 artık 2 değildir, 6 ile 9 döndürmede karışır. Artırma ancak etiketi koruyan dönüşümlerle yapılır.
:::

## Gürültü {#gurultu}

Girdiye varyansı $\sigma^2$ olan Gauss gürültüsü eklensin ve çıktı doğrusal olsun. Gürültü ağırlıkla çarpılıp çıktıya $w_i^2\sigma_i^2$ varyansıyla geçer ve beklenen kare hataya eklenir (s. 63):

$$
\mathbb E\big[(y^{\text{gürültülü}}-t)^2\big]=(y-t)^2+\sum_iw_i^2\sigma_i^2
$$

Hatayı küçültmek kareli ağırlıkları da küçültmeyi gerektirir. Bu, **L2 cezasının** yerini tutar. Doğrusal olmayan ağlarda eşdeğerlik tam değil, yaklaşıktır.

## Çok görevli öğrenme {#cok-gorevli}

Aynı girdiyi paylaşan görevler ortak bir ara gösterimi $h^{(\text{paylaşılan})}$ birlikte öğrenir. Parametreler ikiye ayrılır: bütün görevlerin paylaştığı **genel** olanlar ve **göreve özgü** olanlar. Genel parametreler bütün görevlerin örnekleriyle eğitildiği için daha iyi geneller (s. 64). Koşul, görevlerin gerçekten ilişkili olmasıdır.

## Erken durdurma {#erken-durdurma}

Küçük ağırlıklarla başlanır, doğrulama hatası artmaya başlayınca durulur ve en iyi doğrulama anındaki ağırlıklar kullanılır. Adım sayısı da bir **üst parametredir**; erken durdurma onu tek eğitimde seçer (s. 65). Ağırlıklar başlangıçtan fazla uzaklaşamadığı için etkisi L2'ye benzer.

## Model toplulukları {#topluluk}

Birkaç model ayrı eğitilir, sınamada oylanır veya ortalaması alınır. Modeller **aynı hataları yapmadığı** için işe yarar; sunum yaklaşık %2 kazanç verir (s. 66).

Ucuz bir sürümü, tek modelin farklı anlarının ortalamasıdır. Eğitim boyunca **hareketli ortalama** ağırlık vektörü tutulur ve sınamada o kullanılır (s. 67):

$$
\theta_\text{test}\leftarrow0{,}995\,\theta_\text{test}+0{,}005\,\theta
$$

::: tip Alıştırma 3 — Soru
$k$ modelin her birinin hatası sıfır ortalamalı, varyansı $v$, ikili kovaryansı $c$ olsun. Ortalamanın beklenen kare hatası nedir? Ne zaman kazanç olmaz?
:::

::: details Alıştırma 3 — Cevap
$$
\mathbb E\Big[\Big(\tfrac1k\sum_i\epsilon_i\Big)^2\Big]=\frac vk+\frac{k-1}k\,c
$$

- Hatalar ilintisizse ($c=0$) hata $\mathbf{v/k}$'ye iner.
- Hatalar tam ilintiliyse ($c=v$) hata $v$ kalır, **kazanç olmaz**.

Kazanç model sayısından çok modellerin farklılığından gelir (*Deep Learning*, 7.11).
:::

## Seyreltme {#seyreltme}

**Seyreltme** (*dropout*) her ileri geçişte nöronları rastgele sıfırlar (s. 68). Her mini yığında yeni bir maske çekilir.

![Seyreltmede eğitim sırasında bazı nöronların kapatılması](./gorseller/04-03-seyreltme.svg)

**Neden işe yarar?** İki yorum vardır:

- **Yedekli gösterim** (s. 70): Ağ "kulağı var" özniteliğine tek başına güvenemez, "kuyruğu var" ve "tüylü" de öğrenilmelidir. Nöronların birbirine aşırı uyumu (*co-adaptation*) kırılır.
- **Topluluk** (s. 71): Her maske ayrı bir ağdır. Seyreltme, parametrelerini **paylaşan** çok sayıda ağı eğitir; her biri yaklaşık bir örnek görür. $n$ birimle $2^n$ maske vardır.

### Sınama zamanı {#seyreltme-sinama}

İdealde bütün maskelerin ortalaması alınır. Bunun Monte Carlo yolu, farklı maskelerle çok sayıda geçiş yapıp ortalamaktır (s. 72). Ucuz yolu ise **tek geçiştir**: bütün nöronlar açık bırakılır ve çıktı ölçeklenir (s. 73–76).

::: tip Örnek 1 — Soru
Doğrusal nöron: $a=w_0x+w_1y$. Her girdi 0,5 olasılıkla düşürülüyor. Eğitimdeki beklenen değer ile sınamadaki değeri karşılaştır (s. 75).
:::

::: info Örnek 1 — Cevap
$$
\mathbb E[a]=\tfrac14\big(0+w_1y+w_0x+(w_0x+w_1y)\big)=\tfrac12(w_0x+w_1y)
$$

Sınamada bütün girdiler açıkken $a$ **iki kat** büyük olur. Ağ bu ölçeğe alışık değildir, çıktı **0,5 ile çarpılır**.
:::

Genel kural: **Sınamadaki çıktı, eğitimdeki beklenen çıktıya eşit olmalıdır.** $p$ **açık kalma** olasılığı olsun:

| | Eğitim | Sınama |
| --- | --- | --- |
| Yalın seyreltme (s. 77) | Maskele | $p$ ile çarp |
| **Ters seyreltme** (*inverted dropout*, s. 78) | Maskele ve $p$'ye **böl** | Değişiklik yok |

Ters seyreltme yaygındır, çünkü sınama kodu hiç değişmez.

::: tip Alıştırma 4 — Soru
Aktivasyonlar $(1;2;3;4)$, açık kalma olasılığı $p=0{,}8$, maske $(1;0;1;1)$. Ters seyreltmede eğitim çıktısı nedir? Düşürme oranı 0,8 sanılıp $p=0{,}2$'ye bölünürse ne olur?
:::

::: details Alıştırma 4 — Cevap
$(1;0;3;4)/0{,}8=\mathbf{(1{,}25;\,0;\,3{,}75;\,5)}$. Beklenen değer her birim için $0{,}8\cdot\frac{x}{0{,}8}=x$ olur.

$0{,}2$'ye bölünürse eğitimdeki beklenen değer $4x$ olur, sınamada $x$ gelir ve ölçek tutmaz. Kitaplıklarda parametrenin **düşürme** mi **açık kalma** olasılığı mı olduğuna bakılmalıdır.
:::

::: tip Alıştırma 5 — Soru
Seyreltme ile torbalama arasındaki iki fark nedir?
:::

::: details Alıştırma 5 — Cevap
1. Torbalamada modeller **bağımsızdır**, seyreltmede parametreleri **paylaşırlar**.
2. Torbalamada her model kendi kümesinde yakınsayana kadar eğitilir. Seyreltmede alt ağların çoğu hiç eğitilmez, eğitilenler de yalnızca bir adım görür (*Deep Learning*, 7.12).
:::

## Özet {#ozet}

- L2 oranla küçültür, L1 sabit miktar düşürüp sıfırlar.
- Veri artırma etiketi koruyan dönüşümlerle yapılır. Mixup ve CutMix etiketi de karıştırır.
- Girdi gürültüsü doğrusal modelde L2'ye denktir.
- Topluluk, hatalar ilintisiz olduğu ölçüde kazandırır.
- Seyreltme, parametre paylaşan ağların topluluğudur. Ters seyreltme eğitimde $p$'ye böler, sınamaya dokunmaz.

## Kaynaklar

- `lec4-training-deep-nets.pdf`, s. 55–78. PDF bu depoda bulunmaz. Örnek 1 sunumdandır. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 7](https://www.deeplearningbook.org/contents/regularization.html).
- Nitish Srivastava ve diğerleri, [*Dropout: A Simple Way to Prevent Neural Networks from Overfitting*](https://jmlr.org/papers/v15/srivastava14a.html), JMLR, 2014.

## İlgili konular

- [Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md)
- [Aktivasyon, başlatma ve normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md)
- [Eniyileme](./04c-eniyileme.md)
- [CMP784 ders dizini](./index.md)
