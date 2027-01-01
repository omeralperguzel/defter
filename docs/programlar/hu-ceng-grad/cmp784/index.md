# CMP784 — Derin Öğrenme

Hacettepe Bilgisayar Mühendisliği

## Not durumu

Notlar var. 12 sunumun tamamı ve derste sunulan 9 makale işlendi. DiffCAM sayfası yalnızca makalenin özetine dayanır, tam metni bekliyor.

## Nereden başlamalı? {#nereden-baslamali}

- **Konuyu ilk kez çalışıyorsan** [Konular](#konular) tablosunu sırayla izle. Eksik kalan matematik veya makine öğrenmesi bilgisi için [Temeller](#temeller) bölümüne dön.
- **Tekrar yapıyorsan** konu sayfalarının sonundaki özetleri oku, ardından kapalı cevaplı alıştırmaları çöz.
- **Sınavdan hemen önce** [formül özetine](./formul-ozeti.md) bak. Ana formülleri, boyut hesaplarını, karşılaştırma tablolarını ve her makalenin tek cümlelik özetini içerir.
- **Makaleler için** önce [Makaleler](#makaleler) tablosundaki ilgili konuyu, sonra makale sayfasını oku. Her sayfanın sonunda olası sınav soruları vardır.

## Temeller {#temeller}

*Deep Learning* kitabının I. kısmının özeti: matematik temelleri ve makine öğrenmesi. Konulara doğrudan başlayıp gerektikçe buraya dönebilirsin.

| Konu | Neler anlatılıyor? | Kitap |
| --- | --- | --- |
| **[Doğrusal cebir](./00a-dogrusal-cebir.md)** | Matris çarpımı, normlar, izdüşüm, özdeğer ayrışımı, SVD, sözde ters ve PCA | Bölüm 2 |
| **[Olasılık ve bilgi kuramı](./00b-olasilik-ve-bilgi-kurami.md)** | Dağılımlar, koşullu olasılık, Bayes kuralı, entropi, çapraz entropi ve KL ıraksaması | Bölüm 3 |
| **[Sayısal hesaplama](./00c-sayisal-hesaplama.md)** | Taşma, koşul sayısı, Jacobi ve Hesse matrisleri, gradyan inişi, Newton yöntemi ve KKT | Bölüm 4 |
| **[Öğrenme, kapasite ve kestirim](./00d-ogrenme-kapasite-ve-kestirim.md)** | Görev, başarım ve deneyim, aşırı ve eksik uyum, doğrulama, yanlılık ve varyans | 5.1–5.4 |
| **[Olabilirlik ve Bayesçi öğrenme](./00e-olabilirlik-ve-bayesci-ogrenme.md)** | En büyük olabilirlik, kayıp fonksiyonlarının kaynağı, Bayesçi tahmin ve MAP | 5.5–5.6 |
| **[Öğrenme algoritmaları ve derin öğrenmeye geçiş](./00f-ogrenme-algoritmalari-ve-derin-ogrenmeye-gecis.md)** | SVM ve çekirdek, k-NN, k-ortalama, SGD, boyut laneti, manifold ve bütün 5. bölümün özet tablosu | 5.7–5.11 |

## Konular {#konular}

Konular 12 sunuma ve sunumlardaki başlıklara göre bölünmüştür. Sayfa adının altında slaytlardaki İngilizce karşılığı yer alır. Parantez içindeki sayılar sunumun PDF sayfalarıdır. Kitap sütunu *Deep Learning* kitabındaki en yakın bölümü gösterir. “Okuma listesi”, konunun 2016 tarihli kitapta bulunmadığını ve dersin önerdiği yayınlara dayandığını belirtir.

### 1. Derin öğrenmeye giriş {#sunum-01}

*Introduction to Deep Learning*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Derin öğrenmeye giriş](./01-derin-ogrenmeye-giris.md)**<br>*Introduction to Deep Learning*<br>(s. 32–150) | [Derin öğrenme nedir?](./01-derin-ogrenmeye-giris.md#nedir) · [Kısa tarihçe](./01-derin-ogrenmeye-giris.md#tarihce) · [Neden şimdi?](./01-derin-ogrenmeye-giris.md#neden-simdi) · [Öyleyse derin öğrenme nedir? Üç ana fikir](./01-derin-ogrenmeye-giris.md#uc-ana-fikir) · [Temel modeller çağı](./01-derin-ogrenmeye-giris.md#temel-modeller) · [Derin öğrenmenin yararları ve sorunları](./01-derin-ogrenmeye-giris.md#kazanclar-ve-sorunlar) | Bölüm 1 |

### 2. Makine öğrenmesine genel bakış {#sunum-02}

*Machine Learning Overview*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Öğrenme ve doğrusal sınıflandırma](./02a-ogrenme-ve-dogrusal-siniflandirma.md)**<br>*What is Learning? · Linear Classification*<br>(s. 6–115) | [Öğrenme nedir?](./02a-ogrenme-ve-dogrusal-siniflandirma.md#ogrenme) · [Öğrenme problemlerinin türleri](./02a-ogrenme-ve-dogrusal-siniflandirma.md#turler) · [Görüntü sınıflandırma](./02a-ogrenme-ve-dogrusal-siniflandirma.md#goruntu-siniflandirma) · [En yakın komşu sınıflandırıcısı](./02a-ogrenme-ve-dogrusal-siniflandirma.md#knn) · [Öğrenme problemi](./02a-ogrenme-ve-dogrusal-siniflandirma.md#ogrenme-problemi) · [Doğrusal sınıflandırıcı](./02a-ogrenme-ve-dogrusal-siniflandirma.md#dogrusal) · [Kayıp fonksiyonu](./02a-ogrenme-ve-dogrusal-siniflandirma.md#kayip) · [Ağırlık düzenlileştirme](./02a-ogrenme-ve-dogrusal-siniflandirma.md#duzenlilestirme) | Bölüm 5 |
| **[Regresyon, genelleme ve MLE](./02b-regresyon-genelleme-ve-mle.md)**<br>*Linear Regression · Generalization · Maximum Likelihood Estimation*<br>(s. 116–172) | [Doğrusal regresyon](./02b-regresyon-genelleme-ve-mle.md#dogrusal-regresyon) · [Hata türleri](./02b-regresyon-genelleme-ve-mle.md#hata-bilesenleri) · [Doğrusal regresyonun ötesi](./02b-regresyon-genelleme-ve-mle.md#dogrusalin-otesi) · [Eksik uyum ve aşırı uyum](./02b-regresyon-genelleme-ve-mle.md#uyum) · [Aşırı uyumdan kaçınmak: çapraz doğrulama](./02b-regresyon-genelleme-ve-mle.md#capraz-dogrulama) · [Toplamsal modeller](./02b-regresyon-genelleme-ve-mle.md#toplamsal) · [Ne zaman ne yapmalı?](./02b-regresyon-genelleme-ve-mle.md#ng-recetesi) · [Regresyona istatistiksel bakış](./02b-regresyon-genelleme-ve-mle.md#istatistiksel-bakis) | Bölüm 5 |

### 3. Çok katmanlı algılayıcılar {#sunum-03}

*Multi-layer Perceptrons*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Algılayıcı ve çok katmanlı ağlar](./03a-algilayici-ve-mlp.md)**<br>*The Perceptron · Multi-Layer Perceptron*<br>(s. 5–62) | [Algılayıcı](./03a-algilayici-ve-mlp.md#algilayici) · [Çok katmanlı algılayıcı](./03a-algilayici-ve-mlp.md#mlp) · [Evrensel yaklaşım teoremi](./03a-algilayici-ve-mlp.md#evrensel-yaklasim) · [Sinir ağlarını uygulamak: kaybı ölçmek](./03a-algilayici-ve-mlp.md#kayip) · [Sinir ağlarını eğitmek](./03a-algilayici-ve-mlp.md#egitim) · [Sinir ağı yeniden: modüllerin bileşkesi](./03a-algilayici-ve-mlp.md#moduller) | Bölüm 6 |
| **[Otomatik türev ve geri yayılım](./03b-otomatik-turev-ve-geri-yayilim.md)**<br>*Automatic Differentiation · Backpropagation*<br>(s. 64–139) | [Gradyanı hesaplamak](./03b-otomatik-turev-ve-geri-yayilim.md#uc-yol) · [Hesaplama çizgesi](./03b-otomatik-turev-ve-geri-yayilim.md#hesaplama-cizgesi) · [Uygulamada geri yayılım](./03b-otomatik-turev-ve-geri-yayilim.md#vektor-bicimi) · [Geri yayılım: sık sorulanlar](./03b-otomatik-turev-ve-geri-yayilim.md#sik-sorulanlar) | 6.5 |
| **[Word2vec](./03c-word2vec.md)**<br>*Shallow yet very powerful: word2vec*<br>(s. 141–165) | [Simgeden dağıtık gösterime](./03c-word2vec.md#one-hot) · [Birlikte geçme matrisi](./03c-word2vec.md#birlikte-gecme) · [Tahmin temelli modeller](./03c-word2vec.md#tahmin) · [Negatif örnekleme](./03c-word2vec.md#negatif-ornekleme) · [Gömmeler neyi yakalar?](./03c-word2vec.md#anlam) | 12.4 |

### 4. Derin sinir ağlarını eğitmek {#sunum-04}

*Training Deep Neural Networks*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Aktivasyon, başlatma ve normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md)**<br>*Activation Functions · Weight Initialization · Normalization*<br>(s. 10–54) | [Aktivasyon fonksiyonları](./04a-aktivasyon-baslatma-ve-normallestirme.md#aktivasyon) · [Veri ön işleme](./04a-aktivasyon-baslatma-ve-normallestirme.md#on-isleme) · [Ağırlık başlatma](./04a-aktivasyon-baslatma-ve-normallestirme.md#baslatma) · [Yığın normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md#yigin-normallestirme) · [Öteki normalleştirme yöntemleri](./04a-aktivasyon-baslatma-ve-normallestirme.md#ln-gn-rms) | 6.3, 8.4, 8.7 |
| **[Düzenlileştirme](./04b-duzenlilestirme.md)**<br>*Improving Generalization*<br>(s. 55–78) | [Genellemeyi iyileştirmek](./04b-duzenlilestirme.md#dort-yol) · [Ağırlık cezası: L2 ve L1](./04b-duzenlilestirme.md#agirlik-cezasi) · [Veri artırma](./04b-duzenlilestirme.md#veri-artirma) · [Gürültü](./04b-duzenlilestirme.md#gurultu) · [Çok görevli öğrenme](./04b-duzenlilestirme.md#cok-gorevli) · [Erken durdurma](./04b-duzenlilestirme.md#erken-durdurma) · [Model toplulukları](./04b-duzenlilestirme.md#topluluk) · [Seyreltme](./04b-duzenlilestirme.md#seyreltme) | Bölüm 7 |
| **[Eniyileme](./04c-eniyileme.md)**<br>*Optimization*<br>(s. 79–142) | [Eniyileme ve kayıp yüzeyi](./04c-eniyileme.md#kayip-yuzeyi) · [Yığın, stokastik ve mini yığın gradyan inişi](./04c-eniyileme.md#gd-turleri) · [Momentum](./04c-eniyileme.md#momentum) · [Uyarlamalı öğrenme oranları](./04c-eniyileme.md#uyarlamali) · [Öğrenme oranını azaltmak](./04c-eniyileme.md#ogrenme-orani) · [İkinci dereceden eniyileme](./04c-eniyileme.md#ikinci-derece) | Bölüm 8 |
| **[Eğitimi izleme ve üst parametreler](./04d-egitimi-izleme-ve-ust-parametreler.md)**<br>*Babysitting the Learning Process · Hyperparameter Selection*<br>(s. 143–178) | [Öğrenme sürecini izlemek](./04d-egitimi-izleme-ve-ust-parametreler.md#bekcilik) · [Üst parametre seçimi](./04d-egitimi-izleme-ve-ust-parametreler.md#arama) · [Kayıp eğrilerini izlemek](./04d-egitimi-izleme-ve-ust-parametreler.md#egriler) · [Çift iniş](./04d-egitimi-izleme-ve-ust-parametreler.md#cift-inis) · [Görselleştirme](./04d-egitimi-izleme-ve-ust-parametreler.md#gorsellestirme) | Bölüm 11 |

### 5. Evrişimli sinir ağları {#sunum-05}

*Convolutional Neural Networks*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Evrişim katmanı](./05a-evrisim-katmani.md)**<br>*Convolution Layer · Design Guidelines*<br>(s. 5–57) | [Evrişimli ağların kısa tarihi](./05a-evrisim-katmani.md#koken) · [Evrişim katmanı](./05a-evrisim-katmani.md#evrisim) · [Evrişimli ağı kurmak](./05a-evrisim-katmani.md#dizmek) · [Tasarım ilkeleri](./05a-evrisim-katmani.md#tasarim-ilkeleri) | Bölüm 9 |
| **[CNN mimarileri](./05b-cnn-mimarileri.md)**<br>*CNN Architectures*<br>(s. 58–120) | [AlexNet (2012)](./05b-cnn-mimarileri.md#alexnet) · [ZFNet (2013)](./05b-cnn-mimarileri.md#zfnet) · [VGG (2014)](./05b-cnn-mimarileri.md#vgg) · [GoogLeNet (2014)](./05b-cnn-mimarileri.md#googlenet) · [ResNet (2015)](./05b-cnn-mimarileri.md#resnet) · [Karmaşıklığı karşılaştırmak](./05b-cnn-mimarileri.md#karmasiklik) · [Gruplu ve ayrılabilir evrişim](./05b-cnn-mimarileri.md#gruplu) · [ResNet'i iyileştirmek](./05b-cnn-mimarileri.md#resnet-sonrasi) · [Verimli ağlar](./05b-cnn-mimarileri.md#kucuk-aglar) | Bölüm 9 |
| **[Aktarımla öğrenme](./05c-aktarimla-ogrenme.md)**<br>*Transfer Learning*<br>(s. 121–131) | [Öznitelikler başka göreve geneller mi?](./05c-aktarimla-ogrenme.md#genelleme) · [CNN aktivasyonları derin özniteliktir](./05c-aktarimla-ogrenme.md#derin-oznitelik) · [CNN ile aktarımla öğrenme](./05c-aktarimla-ogrenme.md#aktarim) · [Öznitelikler ne kadar aktarılabilir?](./05c-aktarimla-ogrenme.md#aktarilabilirlik) | 15.2 |
| **[Anlamsal bölütleme](./05d-anlamsal-bolutleme.md)**<br>*Semantic Segmentation*<br>(s. 132–147) | [Anlamsal bölütleme](./05d-anlamsal-bolutleme.md#bolutleme) · [Tam evrişimli ağ](./05d-anlamsal-bolutleme.md#fcn) · [Çözünürlüğü geri kazanmak: devrik evrişim](./05d-anlamsal-bolutleme.md#devrik-evrisim) · [U biçimli mimariler](./05d-anlamsal-bolutleme.md#u-net) | 9.6 |
| **[Nesne tespiti](./05e-nesne-tespiti.md)**<br>*Object Detection*<br>(s. 148–218) | [Nesne tespiti nedir?](./05e-nesne-tespiti.md#tespit-nedir) · [R-CNN ailesi](./05e-nesne-tespiti.md#r-cnn) · [Mask R-CNN ve örnek bölütleme](./05e-nesne-tespiti.md#mask-r-cnn) · [Evrişimli ağların öteki kullanımları](./05e-nesne-tespiti.md#oteki-gorevler) | Okuma listesi |

### 6. CNN’leri anlama ve görselleştirme {#sunum-06}

*Understanding and Visualizing CNNs*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[CNN’leri anlama ve görselleştirme](./06a-cnn-gorsellestirme.md)**<br>*Visualizing Neuron and Class Activations · Pre-images*<br>(s. 5–139) | [Aktarım, değişmezlik ve eşdeğişirlik](./06a-cnn-gorsellestirme.md#gosterim) · [Yorumlanabilirlik](./06a-cnn-gorsellestirme.md#yorumlanabilirlik) · [Nöron aktivasyonlarını görselleştirmek](./06a-cnn-gorsellestirme.md#dogrudan-bakmak) · [Sınıf aktivasyonlarını görselleştirmek](./06a-cnn-gorsellestirme.md#onem) · [Gradyan çıkışı](./06a-cnn-gorsellestirme.md#gradyan-cikisi) · [Ön görüntüler](./06a-cnn-gorsellestirme.md#on-goruntu) · [Sinirsel sanat: stil aktarımı](./06a-cnn-gorsellestirme.md#stil) | Okuma listesi |
| **[Çekişmeli örnekler](./06b-cekismeli-ornekler.md)**<br>*Adversarial Examples · Adversarial Training*<br>(s. 140–180) | [Derin ağları kandırmak ve çekişmeli örnekler](./06b-cekismeli-ornekler.md#kandirmak) · [Çekişmeli örnekler neden vardır?](./06b-cekismeli-ornekler.md#neden) · [Hızlı gradyan işareti yöntemi (FGSM)](./06b-cekismeli-ornekler.md#fgsm) · [Gerçek dünyada saldırılar](./06b-cekismeli-ornekler.md#gercek-dunya) · [Başarısız savunmalar](./06b-cekismeli-ornekler.md#savunma) · [Çekişmeli eğitim](./06b-cekismeli-ornekler.md#cekismeli-egitim) | 7.13 |

### 7. Tekrarlayan sinir ağları {#sunum-07}

*Recurrent Neural Networks*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[RNN ve uygulamaları](./07a-rnn-ve-uygulamalari.md)**<br>*Sequence Modeling · Recurrent Neural Networks*<br>(s. 4–72) | [Dizi modelleme](./07a-rnn-ve-uygulamalari.md#dizi-modelleme) · [Tekrarlayan sinir ağları](./07a-rnn-ve-uygulamalari.md#rnn) · [Duygu sınıflandırma](./07a-rnn-ve-uygulamalari.md#duygu) · [Dil modelleme](./07a-rnn-ve-uygulamalari.md#dil-modelleme) · [Görüntü altyazısı](./07a-rnn-ve-uygulamalari.md#altyazi) · [Işın araması](./07a-rnn-ve-uygulamalari.md#isin-aramasi) · [Diziden diziye modeller](./07a-rnn-ve-uygulamalari.md#seq2seq) · [Çok katmanlı ve çift yönlü RNN](./07a-rnn-ve-uygulamalari.md#derin-cift-yonlu) | 10.1–10.5 |
| **[RNN eğitimi](./07b-rnn-egitimi.md)**<br>*How to Train RNNs*<br>(s. 73–125) | [RNN nasıl eğitilir? Zincir kuralı](./07b-rnn-egitimi.md#zincir) · [Zamanda geri yayılım (BPTT)](./07b-rnn-egitimi.md#bptt) · [RNN eğitmek neden zordur? Kaybolan ve patlayan gradyan](./07b-rnn-egitimi.md#kaybolan-gradyan) · [Eğitim püf noktaları](./07b-rnn-egitimi.md#puf-noktalari) | 10.2, 10.7, 10.11 |
| **[LSTM ve GRU](./07c-lstm-ve-gru.md)**<br>*LSTM · GRU*<br>(s. 126–160) | [Kapılı hücreler](./07c-lstm-ve-gru.md#neden-kapi) · [Uzun kısa süreli bellek (LSTM)](./07c-lstm-ve-gru.md#lstm) · [LSTM çeşitleri](./07c-lstm-ve-gru.md#lstm-turleri) · [Kapılı tekrarlayan birim (GRU)](./07c-lstm-ve-gru.md#gru) · [Evrimsel mimari arama](./07c-lstm-ve-gru.md#mimari-arama) | 10.10 |

### 8. Dikkat, Transformer ve bellek {#sunum-08}

*Attention, Transformers and Memory*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Dikkat mekanizmaları](./08a-dikkat-mekanizmalari.md)**<br>*Attention Models*<br>(s. 4–77) | [Dikkat modelleri](./08a-dikkat-mekanizmalari.md#neden) · [İçerik temelli yumuşak dikkat](./08a-dikkat-mekanizmalari.md#yumusak-dikkat) · [Konum temelli dikkat](./08a-dikkat-mekanizmalari.md#konum-temelli) · [Puan fonksiyonları](./08a-dikkat-mekanizmalari.md#puan-fonksiyonlari) · [CTC](./08a-dikkat-mekanizmalari.md#ctc) · [Görsel dikkat: yumuşak ve sert](./08a-dikkat-mekanizmalari.md#yumusak-sert) · [Dikkat ve bellek](./08a-dikkat-mekanizmalari.md#bellek) · [Show, Attend and Tell](./08a-dikkat-mekanizmalari.md#show-attend-tell) · [Kapılı tekrarlayan birimden dikkate](./08a-dikkat-mekanizmalari.md#kapidan-dikkate) | 10.12, 12.4 |
| **[Transformer ve doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md)**<br>*Transformers · Linear Attention*<br>(s. 78–110) | [Transformer](./08b-transformer-ve-dogrusal-dikkat.md#transformer) · [Girdi gömmesi](./08b-transformer-ve-dogrusal-dikkat.md#girdi) · [Transformer bloğu](./08b-transformer-ve-dogrusal-dikkat.md#blok) · [Kodlayıcı ve kod çözücü](./08b-transformer-ve-dogrusal-dikkat.md#kodlayici-kod-cozucu) · [Transformer'ın maliyeti](./08b-transformer-ve-dogrusal-dikkat.md#maliyet) · [Doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md#dogrusal-dikkat) | Okuma listesi |
| **[Görü Transformer’ları](./08c-goru-transformerlari.md)**<br>*Vision Transformers*<br>(s. 111–178) | [Görüde dikkat: dört fikir](./08c-goru-transformerlari.md#dort-fikir) · [Görü Transformer'ı (ViT)](./08c-goru-transformerlari.md#vit) · [Swin Transformer](./08c-goru-transformerlari.md#swin) · [Belirteç kavramı](./08c-goru-transformerlari.md#belirtec) · [Transformer'larda ön eğitim](./08c-goru-transformerlari.md#on-egitim) | Okuma listesi |

### 9. Derin üretici modeller 1 {#sunum-09}

*Deep Generative Models 1*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Üretici modeller ve otokodlayıcılar](./09a-otokodlayicilar.md)**<br>*Generative Modeling · Sparse Coding · Autoencoders*<br>(s. 4–100) | [Gözetimli ve gözetimsiz öğrenme](./09a-otokodlayicilar.md#gozetimsiz) · [Ayırt edici ve üretici modeller](./09a-otokodlayicilar.md#uretici-ayirt-edici) · [Üretici modelleme](./09a-otokodlayicilar.md#uretici-modelleme) · [Neden gözetimsiz öğrenme?](./09a-otokodlayicilar.md#gizli-etkenler) · [Seyrek kodlama](./09a-otokodlayicilar.md#seyrek-kodlama) · [Otokodlayıcı](./09a-otokodlayicilar.md#otokodlayici) · [Gürültü gideren otokodlayıcı](./09a-otokodlayicilar.md#gurultu-gideren) · [Öngörücü seyrek ayrıştırma](./09a-otokodlayicilar.md#psd) · [Yığılmış otokodlayıcı](./09a-otokodlayicilar.md#yigilmis) · [Derin otokodlayıcı ve anlamsal karma](./09a-otokodlayicilar.md#derin-otokodlayici) | Bölüm 13, 14 |
| **[Özbağlanımlı modeller](./09b-ozbaglanimli-modeller.md)**<br>*Autoregressive Models*<br>(s. 101–174) | [Özbağlanımlı üretici modeller](./09b-ozbaglanimli-modeller.md#ana-fikir) · [PixelCNN](./09b-ozbaglanimli-modeller.md#pixelcnn) · [PixelRNN](./09b-ozbaglanimli-modeller.md#pixelrnn) · [Ses üretimi: WaveNet](./09b-ozbaglanimli-modeller.md#wavenet) · [Video ve seyrek Transformer](./09b-ozbaglanimli-modeller.md#video-seyrek) · [Artıları ve eksileri](./09b-ozbaglanimli-modeller.md#arti-eksi) | 20.10 |

### 10. Derin üretici modeller 2 {#sunum-10}

*Deep Generative Models 2*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[GAN temelleri](./10a-gan-temelleri.md)**<br>*Generative Adversarial Networks*<br>(s. 4–57) | [Olabilirliksiz üretici modeller](./10a-gan-temelleri.md#olabilirliksiz) · [Üretici çekişmeli ağlar (GAN)](./10a-gan-temelleri.md#oyun) · [DCGAN](./10a-gan-temelleri.md#dcgan) · [Mod çökmesi](./10a-gan-temelleri.md#mod-cokmesi) · [GAN'ları değerlendirmek](./10a-gan-temelleri.md#degerlendirme) · [GAN çeşitleri](./10a-gan-temelleri.md#turler) | 20.10.4 |
| **[GAN uygulamaları](./10b-gan-uygulamalari.md)**<br>*Applications of GANs*<br>(s. 58–153) | [GAN uygulamalarından örnekler](./10b-gan-uygulamalari.md#ilk-uygulamalar) · [Pix2Pix](./10b-gan-uygulamalari.md#pix2pix) · [CycleGAN](./10b-gan-uygulamalari.md#cyclegan) · [Anlamsal görüntü sentezi](./10b-gan-uygulamalari.md#anlamsal-sentez) · [GAN tersleme](./10b-gan-uygulamalari.md#gan-tersleme) · [Metinle görüntü düzenleme](./10b-gan-uygulamalari.md#metinle-duzenleme) | Okuma listesi |

### 11. Derin üretici modeller 3 {#sunum-11}

*Deep Generative Models 3*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Değişimsel otokodlayıcı (VAE)](./11a-vae.md)**<br>*Variational Autoencoders*<br>(s. 5–68) | [Otokodlayıcılara yeniden bakış](./11a-vae.md#ae-sorunu) · [Değişimsel otokodlayıcı](./11a-vae.md#rastgelelik) · [VAE'nin matematiği: ELBO](./11a-vae.md#elbo) · [Yeniden parametreleme](./11a-vae.md#yeniden-parametreleme) · [Eğitim, üretim ve gizil uzay](./11a-vae.md#egitim-uretim) · [İyi gösterim nedir?](./11a-vae.md#iyi-gosterim) | 20.10.3 |
| **[VQ-VAE](./11b-vq-vae.md)**<br>*VQ-VAE*<br>(s. 69–94) | [Neden ayrık gösterim?](./11b-vq-vae.md#neden-ayrik) · [VQ-VAE ve vektör nicemleme](./11b-vq-vae.md#nicemleme) · [Eğitim: birinci aşama](./11b-vq-vae.md#egitim) · [Önsel öğrenmek: ikinci aşama](./11b-vq-vae.md#onsel) · [Ayrık simgelerin yararı](./11b-vq-vae.md#simgeler) | Okuma listesi |
| **[Difüzyon modelleri](./11c-difuzyon-modelleri.md)**<br>*Denoising Diffusion Models*<br>(s. 95–164) | [Difüzyon modelleri](./11c-difuzyon-modelleri.md#sezgi) · [İleri süreç](./11c-difuzyon-modelleri.md#ileri) · [Geri süreç ve alt sınır](./11c-difuzyon-modelleri.md#geri) · [DDPM](./11c-difuzyon-modelleri.md#ddpm) · [DDIM](./11c-difuzyon-modelleri.md#ddim) · [Yönlendirme](./11c-difuzyon-modelleri.md#yonlendirme) · [Gizil difüzyon](./11c-difuzyon-modelleri.md#gizil-difuzyon) · [Üretici modeller yan yana](./11c-difuzyon-modelleri.md#karsilastirma) | Okuma listesi |

### 12. Öz denetimli öğrenme {#sunum-12}

*Self-supervised Learning*

| Sayfa | Sunumdaki başlıklar | Kitap |
| --- | --- | --- |
| **[Öz-denetimli öğrenme](./12a-oz-denetimli-ogrenme.md)**<br>*Self-supervised Learning in NLP and Vision*<br>(s. 4–73) | [Öz denetimli öğrenme nedir?](./12a-oz-denetimli-ogrenme.md#etiketsiz) · [NLP'de öz denetimli öğrenme](./12a-oz-denetimli-ogrenme.md#dil) · [Görüde öz denetimli öğrenme](./12a-oz-denetimli-ogrenme.md#goru) | Bölüm 15 |
| **[Karşıtsal öğrenme, MAE ve CLIP](./12b-karsitsal-ogrenme-mae-ve-clip.md)**<br>*Contrastive Learning · Multimodal Self-supervised Learning*<br>(s. 74–126) | [Karşıtsal öğrenme](./12b-karsitsal-ogrenme-mae-ve-clip.md#karsitsal) · [SimCLR](./12b-karsitsal-ogrenme-mae-ve-clip.md#simclr) · [MoCo](./12b-karsitsal-ogrenme-mae-ve-clip.md#moco) · [Karşıtsal öngörülü kodlama (CPC)](./12b-karsitsal-ogrenme-mae-ve-clip.md#cpc) · [Maskeli otokodlayıcı (MAE)](./12b-karsitsal-ogrenme-mae-ve-clip.md#mae) · [Çok kipli öz denetimli öğrenme](./12b-karsitsal-ogrenme-mae-ve-clip.md#cok-kipli) | Okuma listesi |

## Makaleler {#makaleler}

Derste öğrencilerin sunduğu makaleler. Sınavda motivasyonları, ana fikirleri ve ders konularıyla ilişkileri sorulur.

| Makale | Ana fikir | Yayın | İlgili konu |
| --- | --- | --- | --- |
| **[Vadiler boyunca daha iyi en küçükler](./makaleler/01-landscapes-along-valleys.md)**<br>*Exploring Landscapes for Better Minima along Valleys* | Gradyanın değişimini de izleyerek kayıp vadisi boyunca daha düz bir en küçük arar | NeurIPS 2025 | [Eniyileme](./04c-eniyileme.md) |
| **[ShiftwiseConv](./makaleler/02-shiftwiseconv.md)**<br>*ShiftwiseConv: Small Convolutional Kernel with Large Kernel Effect* | Büyük çekirdeğin etkisini 3×3 evrişim ve kaydırmayla elde eder | CVPR 2025 | [CNN mimarileri](./05b-cnn-mimarileri.md) |
| **[DiffCAM](./makaleler/03-diffcam.md)**<br>*DiffCAM: Data-Driven Saliency Maps by Capturing Feature Differences* | Öznitelik önemini gradyandan değil, başvuru örneklerinden farktan çıkarır (sayfa yalnızca özete dayanır) | CVPR 2025 | [CNN’leri anlama ve görselleştirme](./06a-cnn-gorsellestirme.md) |
| **[Partial Ring Scan](./makaleler/04-partial-ring-scan.md)**<br>*Partial Ring Scan: Revisiting Scan Order in Vision State Space Models* | Görüntüyü satır satır değil, dönüşe dayanıklı halkalar hâlinde tarar | ICML 2026 | [Transformer ve doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md) |
| **[Affine-Scaled Attention](./makaleler/05-affine-scaled-attention.md)**<br>*Affine-Scaled Attention: Towards Flexible and Stable Transformer Attention* | Dikkat ağırlıklarının toplamını 1’e sabitleyen kısıtı gevşetir | ICML 2026 | [Transformer ve doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md) |
| **[NFIG](./makaleler/06-nfig.md)**<br>*NFIG: Multi-Scale Autoregressive Image Generation via Frequency Ordering* | Görüntüyü düşük frekanstan yükseğe doğru üretir | NeurIPS 2025 | [Özbağlanımlı modeller](./09b-ozbaglanimli-modeller.md) |
| **[DPAR](./makaleler/07-dpar.md)**<br>*DPAR: Dynamic Patchification for Efficient Autoregressive Visual Generation* | Kolay tahmin edilen belirteçleri birleştirip diziyi kısaltır | CVPR 2026 | [Özbağlanımlı modeller](./09b-ozbaglanimli-modeller.md) |
| **[GAT](./makaleler/08-gat.md)**<br>*Scalable GANs with Transformers* | Transformer tabanlı GAN’ı kararlı biçimde büyütür | ICML 2026 | [GAN temelleri](./10a-gan-temelleri.md) |
| **[Sparse Guidance](./makaleler/09-sparse-guidance.md)**<br>*Guiding Token-Sparse Diffusion Models* | Yönlendirmede koşulsuz dal yerine daha seyrek çalışan dalı kullanır | CVPR 2026 | [Difüzyon modelleri](./11c-difuzyon-modelleri.md) |

Sunum dosyaları bu depoda tutulmaz.

## Kaynak kitap ve ders sayfası

- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016.
- Erkut Erdem, [CMP784 Fall 2026 sunumları ve okuma listesi](https://web.cs.hacettepe.edu.tr/~erkut/cmp784.f26/lectures.html).
