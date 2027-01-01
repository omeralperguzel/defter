# Nesne tespiti

Bu sayfa `lec5-convnets.pdf` sunumunun 148–218. sayfalarını aynı sırayla anlatır. Öncesi [Anlamsal bölütleme](./05d-anlamsal-bolutleme.md), devamı [CNN görselleştirme ve anlama](./06a-cnn-gorsellestirme.md) sayfasındadır.

## Nesne tespiti nedir? {#tespit-nedir}

**Nesne tespiti** (*object detection*) hem sınıfı hem sınırlayıcı kutuyu bulur. Ölçü COCO veri kümesidir, 80 sınıf (s. 149–151).

**IoU** (*intersection over union*): $\frac{\text{kesişim alanı}}{\text{birleşim alanı}}$. Tahmin, IoU eşiği aşınca doğru sayılır. **AP** kesinlik–duyarlılık eğrisinin altındaki alandır; COCO'da sınıflar ve 0,5–0,95 arası IoU eşikleri üzerinden ortalanır (s. 152).

::: tip Alıştırma 1 — Soru
Kutular köşeleriyle $(0,0,4,4)$ ve $(2,2,6,6)$. IoU nedir? 0,5 eşiğinde eşleşir mi?
:::

::: details Alıştırma 1 — Cevap
Kesişim $2\cdot2=4$, birleşim $16+16-4=28$. IoU $=\frac4{28}\approx\mathbf{0{,}14}$, **eşleşmez**.
:::

| Yaklaşım (s. 153) | Nasıl? | Örnek |
| --- | --- | --- |
| **İki aşamalı** | Önce aday bölge, sonra sınıflandırma ve kutu düzeltme | R-CNN ailesi |
| **Tek aşamalı** | Bütün konumlar doğrudan sınıflandırılır | YOLO, SSD |

## R-CNN ailesi {#r-cnn}

Ortak çerçeve (s. 165): Görüntü başına hesap $f_I=f(I)$ bir kez, bölge başına hesap her aday $r_i$ için yapılır. Gelişmenin özü, **yükü bölgeden görüntüye kaydırmaktır.**

| Model | Aday bölge | Bölge özniteliği | Darboğaz |
| --- | --- | --- | --- |
| **R-CNN** (s. 162–164) | Selective Search | Bölge kesilip yeniden boyutlanır, **her biri** CNN'den geçer; SVM | Görüntü başına ~2000 CNN geçişi |
| **Fast R-CNN** (s. 166–173) | Selective Search | CNN **bir kez** çalışır, RoIPool haritadan keser; MLP | Aday bölge yöntemi yavaş ve duyarlılığı düşük |
| **Faster R-CNN** (s. 174–175) | **RPN** (ağın içinde) | RoIPool | RoIPool'un yuvarlaması |
| **Mask R-CNN** (s. 176–190) | RPN | **RoIAlign** | – |

![R-CNN ailesinde hesabın görüntü ve bölge bölümleri](./gorseller/05-05-r-cnn.svg)

COCO AP değerleri (s. 154–161): DPM 5, Fast R-CNN (AlexNet) 15, Fast (VGG-16) 19, Faster (VGG-16) 29, Faster (ResNet-50) 36, Faster (ResNet-101-FPN) 39, Mask R-CNN 46. Artış hem gövdeden hem tespit yönteminden gelir.

**RoIPool** (s. 170–172): Değişken boydaki bölgeyi sabit ızgaraya (örneğin $7\times7$) çevirir. Her gözde en büyük değer alınır. Böylece her bölge aynı MLP'ye girebilir.

**RPN** (*region proposal network*, s. 175): Öznitelik haritasında kayan pencere. Her konumda, farklı boy ve oranlardaki $k$ **çapa** (*anchor*) kutusu için "nesne mi?" sınıflandırması ve kutu düzeltmesi yapar. Görüntü hesabını paylaştığı için neredeyse bedavadır ve **öğrenilir**.

## Mask R-CNN ve örnek bölütleme {#mask-r-cnn}

**Örnek bölütleme** (*instance segmentation*, s. 182) her nesnenin ayrı maskesini ister. Mask R-CNN, sınıf ve kutu başlıklarının yanına bölge başına çalışan küçük bir **FCN maske başlığı** ekler (s. 184–185).

**Neden RoIAlign?** RoIPool bölge sınırlarını harita hücrelerine **yuvarlar**, piksel hizası bozulur (s. 181). Sınıflandırma bundan az etkilenir, maske çok etkilenir. **RoIAlign** yuvarlamaz; düzenli noktalarda **çift doğrusal ara değer** hesaplar ve ortalar (s. 178–179). Ölçülen $\text{AP}_{75}$ 26,4'ten 31,8'e çıkar, göreli artış yaklaşık %20 (s. 180).

::: tip Alıştırma 2 — Soru
Haritanın adımı 16. Bölgenin sol kenarı 100. pikselde. RoIPool kaç piksellik hata yapar? RoIAlign?
:::

::: details Alıştırma 2 — Cevap
$100/16=6{,}25$, 6'ya yuvarlanır. Hata $0{,}25\cdot16=\mathbf4$ **piksel**. RoIAlign 6,25 konumunda ara değer hesaplar, yuvarlama hatası **yoktur**.
:::

**Çıkarım sırası** (s. 190): gövde → RPN → adayları puanla → kutuları düzelt → **NMS** (*non-maximum suppression*, çakışan kutulardan en yüksek puanlıyı tut) → en iyi $K$ (örneğin 100) kutuda maske başlığı. Maske en sonda hesaplanır: hem daha az kutu vardır hem kutular düzeltilmiştir. $28\times28$ yumuşak maske kutu boyuna büyütülüp 0,5'te eşiklenir (s. 191).

**İnsan duruşu** (s. 186–187): Aynı çerçeveye $28\times28\times17$ anahtar nokta başlığı eklenir. Her nokta için **tek** konum beklendiğinden softmax uzam üzerinde alınır.

## Evrişimli ağların öteki kullanımları {#oteki-gorevler}

CNN gövdesi aynı kalır ($224\times224\times3\to7\times7\times512$), göreve göre **son bölüm** değişir (s. 207–217):

| Görev | Son bölüm |
| --- | --- |
| Sınıflandırma | FC → 1000 olasılık |
| Bölütleme | Devrik evrişim → $224\times224\times20$ |
| Konumlama | FC → sınıf olasılıkları + 4 kutu sayısı |
| Görüntü altyazısı | [RNN](./07a-rnn-ve-uygulamalari.md) → sözcük dizisi |
| Pekiştirmeli öğrenme (Atari) | FC → 8 eylem olasılığı |
| [Otokodlayıcı](./09a-otokodlayicilar.md) | Devrik evrişim → özgün görüntü |
| [VAE](./11a-vae.md) | Yeniden parametreleme + devrik evrişim |

Metinde 1 boyutlu evrişim kullanılır (s. 218): **bağlam penceresi** sözcük etiketlemede, **tümce modelleme** (evrişimle n-gram, zaman üzerinden havuzlama) tümce sınıflandırmada.

## Özet {#ozet}

- IoU kutu örtüşmesini, AP kesinlik ile duyarlılığı birlikte ölçer.
- R-CNN: bölge başına CNN. Fast: tek CNN + RoIPool. Faster: + RPN. Mask: + RoIAlign ve maske başlığı.
- Gelişmenin özü, hesabı bölgeden görüntüye kaydırmaktır.
- RoIAlign yuvarlamayı kaldırır, piksel hizasını korur.
- Gövde aynı kalır, göreve göre son bölüm değişir.

## Kaynaklar

- `lec5-convnets.pdf`, s. 148–218. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır. Goodfellow kitabı bu tespit ağlarını içermez.
- Shaoqing Ren ve diğerleri, [*Faster R-CNN*](https://arxiv.org/abs/1506.01497), 2015. Kaiming He ve diğerleri, [*Mask R-CNN*](https://arxiv.org/abs/1703.06870), 2017.

## İlgili konular

- [Anlamsal bölütleme](./05d-anlamsal-bolutleme.md)
- [CNN mimarileri](./05b-cnn-mimarileri.md)
- [CMP784 ders dizini](./index.md)
