# CMP784 formül özeti

Dersin ana formülleri, boyut hesapları ve karşılaştırmaları. Her satır, türetimin ve örneğin bulunduğu sayfaya bağlanır. Aynı harf farklı konularda farklı anlama gelebilir; simgeler konu sayfalarındaki gibidir.

## Matematik ve makine öğrenmesi {#temeller}

| Konu | Formül | Not |
| --- | --- | --- |
| [Özdeğer ayrışımı](./00a-dogrusal-cebir.md#ozdeger) | $A=V\operatorname{diag}(\lambda)V^{-1}$ | Simetrikse $A=Q\Lambda Q^\top$ |
| [SVD](./00a-dogrusal-cebir.md#svd) | $A=UDV^\top$ | Her gerçel matriste vardır |
| [Bayes](./00b-olasilik-ve-bilgi-kurami.md#bayes) | $P(x\mid y)=\frac{P(x)P(y\mid x)}{P(y)}$ | |
| [Entropi](./00b-olasilik-ve-bilgi-kurami.md#bilgi-kurami) | $H(P)=-\mathbb E_P[\log P(x)]$ | |
| [KL](./00b-olasilik-ve-bilgi-kurami.md#bilgi-kurami) | $\text{KL}(P\Vert Q)=\mathbb E_P\big[\log\frac{P(x)}{Q(x)}\big]\ge0$ | Simetrik değildir |
| [Çapraz entropi](./00b-olasilik-ve-bilgi-kurami.md#bilgi-kurami) | $H(P,Q)=H(P)+\text{KL}(P\Vert Q)$ | $Q$'ya göre küçültmek KL'yi küçültmektir |
| [MLE](./00e-olabilirlik-ve-bayesci-ogrenme.md#mle) | $\arg\max_\theta\sum_i\log p(x^{(i)};\theta)$ | Gauss hatayla MSE'ye eşdeğer |
| [MAP](./00e-olabilirlik-ve-bayesci-ogrenme.md#map) | $\arg\max_\theta\log p(x\mid\theta)+\log p(\theta)$ | Gauss önsel → L2 cezası |
| [Yanlılık-varyans](./00d-ogrenme-kapasite-ve-kestirim.md#yanlilik-varyans) | $\text{MSE}=\text{Bias}^2+\text{Var}$ | Kapasite artınca yanlılık düşer, varyans artar |
| [En küçük kareler](./02b-regresyon-genelleme-ve-mle.md#kapali-cozum) | $w=(X^\top X)^{-1}X^\top y$ | $X^\top X$ tersinirse |
| [Newton adımı](./00c-sayisal-hesaplama.md#newton) | $\theta-H^{-1}\nabla J$ | $H$'de $n^2$ öğe |

## Kayıp, türev ve geri yayılım {#kayip-ve-turev}

| Konu | Formül | Not |
| --- | --- | --- |
| [SVM kaybı](./02a-ogrenme-ve-dogrusal-siniflandirma.md#kayip) | $\sum_{j\ne y}\max(0,s_j-s_y+1)$ | Marj sağlanınca 0 |
| [Softmax + çapraz entropi](./03a-algilayici-ve-mlp.md#kayip) | $-\log\frac{e^{s_y}}{\sum_je^{s_j}}$ | $\frac{\partial L}{\partial s}=p-\text{one-hot}(y)$ |
| [Sigmoid türevi](./03a-algilayici-ve-mlp.md#aktivasyonlar) | $\sigma(1-\sigma)$ | En çok 0,25 |
| [Merkezi fark](./03b-otomatik-turev-ve-geri-yayilim.md#sayisal) | $\frac{f(x+h)-f(x-h)}{2h}$ | Hata $O(h^2)$, gradyan denetimi için |
| [Geri kip](./03b-otomatik-turev-ve-geri-yayilim.md#geri-kip) | $\bar v_i=\sum_j\bar v_j\frac{\partial v_j}{\partial v_i}$ | Dallar toplanır. Çok girdi, tek çıktıda ucuz |
| [Doğrusal katman](./03b-otomatik-turev-ve-geri-yayilim.md#vektor-bicimi) | $\frac{\partial L}{\partial W}=\frac{\partial L}{\partial z}x^\top,\ \frac{\partial L}{\partial x}=W^\top\frac{\partial L}{\partial z}$ | $z=Wx+b$ |
| [Negatif örnekleme](./03c-word2vec.md#negatif-ornekleme) | $-\log\sigma(c\cdot w)-\sum_i\log\sigma(-w_i\cdot w)$ | Sözlük boyu softmax yerine $k$ negatif |

## Derin ağ eğitimi {#egitim}

| Konu | Formül | Not |
| --- | --- | --- |
| [Xavier ve He](./04a-aktivasyon-baslatma-ve-normallestirme.md#xavier-he) | $\operatorname{Var}(w)=\frac1{n_\text{in}}$ ve $\frac2{n_\text{in}}$ | Sırasıyla tanh ve ReLU |
| [Yığın normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md#yigin-normallestirme) | $y=\gamma\frac{x-\mu_B}{\sqrt{\sigma_B^2+\epsilon}}+\beta$ | Sınamada hareketli ortalama |
| [L2 cezası](./04b-duzenlilestirme.md#agirlik-cezasi) | $\theta\leftarrow(1-\lambda\eta)\theta-\eta\nabla L$ | Oranla küçültür. L1 seyrek yapar |
| [Topluluk](./04b-duzenlilestirme.md#topluluk) | $\frac vk+\frac{k-1}kc$ | İlintisiz hatada $v/k$ |
| [Seyreltme](./04b-duzenlilestirme.md#seyreltme) | Sınamada tutma olasılığıyla çarp | Ya da eğitimde ona böl |
| [Momentum](./04c-eniyileme.md#momentum) | $v\leftarrow\rho v+g,\ x\leftarrow x-\alpha v$ | Sabit gradyanda $\frac1{1-\rho}$ kat |
| [Nesterov](./04c-eniyileme.md#nesterov) | $v\leftarrow\rho v-\alpha\nabla f(x+\rho v),\ x\leftarrow x+v$ | Gradyan ileride alınır |
| [RMSProp](./04c-eniyileme.md#rmsprop) | $G\leftarrow\beta G+(1-\beta)g^2$ | AdaGrad'da toplam, adım söner |
| [Adam](./04c-eniyileme.md#adam) | $x\leftarrow x-\alpha\frac{m/(1-\beta_1^t)}{\sqrt{v/(1-\beta_2^t)}+\epsilon}$ | Momentum + RMSProp + yanlılık düzeltmesi |
| [AdamW](./04c-eniyileme.md#adamw) | Sönüm ağırlığa doğrudan uygulanır | Uyarlamalı ölçeğe girmez |

**Normalleştirme hangi eksende?** $(N,C,H,W)$ için [ortalama alınan eksenler](./04a-aktivasyon-baslatma-ve-normallestirme.md#ln-gn-rms):

| Yöntem | Ortalama | Yığına bağlı mı? |
| --- | --- | --- |
| BN | $N,H,W$ | Evet |
| LN | $C,H,W$ | Hayır |
| IN | $H,W$ | Hayır |
| GN | Kanal grubu, $H,W$ | Hayır |

**Eğriye bak, karar ver:** [Eğitim ve doğrulama eğrileri](./04d-egitimi-izleme-ve-ust-parametreler.md#egriler).

| Belirti | Yorum | İlk deneme |
| --- | --- | --- |
| İki hata da yüksek | Eksik uyum | Daha büyük model, daha uzun eğitim |
| Eğitim düşük, doğrulama yüksek | Aşırı uyum | Daha çok veri, düzenlileştirme |
| Kayıp patlıyor | Öğrenme oranı yüksek | Oranı küçült, gradyanı kırp |

## Evrişim ve boyut hesabı {#evrisim}

| Konu | Formül | Not |
| --- | --- | --- |
| [Çıktı boyutu](./05a-evrisim-katmani.md#boyut) | $\big\lfloor\frac{H+2P-K}S\big\rfloor+1$ | $S=1$ için boyutu koruyan dolgu $P=\frac{K-1}2$ |
| [Parametre](./05a-evrisim-katmani.md#boyut) | $(K^2C_\text{in}+1)C_\text{out}$ | Görüntü boyutuna bağlı değil |
| [FLOP, gruplu](./05b-cnn-mimarileri.md#gruplu) | $\frac{C_\text{in}C_\text{out}K^2HW}G$ | $HW$ çıktı boyutu. Derinlik yönlüde $G=C_\text{in}$ |
| [Algı alanı](./05a-evrisim-katmani.md#algi-alani) | $R_\ell=R_{\ell-1}+(K_\ell-1)\prod_{i<\ell}S_i$ | Adım 1 ise $1+L(K-1)$ |
| [Genişletilmiş evrişim](./09b-ozbaglanimli-modeller.md#wavenet) | $R=1+(K-1)\sum_\ell d_\ell$ | $d$ ikiye katlanınca üstel büyür |
| [Devrik evrişim](./05d-anlamsal-bolutleme.md#devrik-evrisim) | $(H-1)S-2P+K$ | Boyutu büyütür, ters işlem değildir |
| [Artık blok](./05b-cnn-mimarileri.md#resnet) | $x+F(x)$ | Türev $I+\partial F/\partial x$ |

| Mimari | Getirdiği fikir |
| --- | --- |
| [AlexNet](./05b-cnn-mimarileri.md#alexnet) | ReLU, seyreltme, GPU ile büyük ölçek |
| [VGG](./05b-cnn-mimarileri.md#vgg) | Yalnız $3\times3$: üç katman $7\times7$'ye denk alan, daha az parametre |
| [GoogLeNet](./05b-cnn-mimarileri.md#googlenet) | Koşut süzgeçler, $1\times1$ darboğaz, yardımcı çıktı |
| [ResNet](./05b-cnn-mimarileri.md#resnet) | Artık bağlantıyla çok derin eğitim |
| [FCN ve U-Net](./05d-anlamsal-bolutleme.md#bolutleme) | Piksel başına tahmin, kodlayıcıdan atlama bağlantısı |
| [R-CNN → Fast → Faster → Mask](./05e-nesne-tespiti.md#r-cnn) | Her bölgede CNN → ortak harita → öğrenilen öneri (RPN) → maske dalı |

## Görselleştirme ve çekişmeli örnekler {#gorsellestirme}

| Konu | Formül | Not |
| --- | --- | --- |
| [Belirginlik](./06a-cnn-gorsellestirme.md#belirginlik) | $\max_\text{kanal}\lvert\partial S_c/\partial I\rvert$ | Softmax öncesi puan |
| [CAM](./06a-cnn-gorsellestirme.md#cam) | $M^c=\sum_kw_{k,c}f_k$ | Yalnız GAP + FC yapısında |
| [Grad-CAM](./06a-cnn-gorsellestirme.md#cam) | $\operatorname{ReLU}\big(\sum_k\alpha_kA_k\big),\ \alpha_k=\text{GAP}(\partial S_c/\partial A_k)$ | Her mimaride |
| [Gradyan çıkışı](./06a-cnn-gorsellestirme.md#gradyan-cikisi) | $\arg\max_If(I)+R(I)$ | Ağırlık sabit, görüntü güncellenir |
| [FGSM](./06b-cekismeli-ornekler.md#fgsm) | $x+\epsilon\operatorname{sign}(\nabla_xJ)$ | Doğrusal etki $\epsilon\lVert w\rVert_1$ |

## Dizi modelleri ve dikkat {#dizi}

| Konu | Formül | Not |
| --- | --- | --- |
| [RNN](./07a-rnn-ve-uygulamalari.md#rnn) | $h_t=\tanh(W_{xh}x_t+W_{hh}h_{t-1})$ | Parametreler paylaşılır |
| [Kaybolan gradyan](./07b-rnn-egitimi.md#kaybolan-gradyan) | $\prod_j\operatorname{diag}[f']\,U$ | Tekil değer $<1$ kaybolur, $>1$ patlayabilir |
| [Kırpma](./07b-rnn-egitimi.md#kirpma) | $g\leftarrow\tau\,g/\lVert g\rVert$ | Yalnız patlamaya çare |
| [LSTM](./07c-lstm-ve-gru.md#lstm) | $c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t,\ h_t=o_t\odot\tanh(c_t)$ | Gradyan $\prod f_j$: toplamsal yol |
| [GRU](./07c-lstm-ve-gru.md#gru) | $h_t=(1-z_t)\odot h_{t-1}+z_t\odot h'_t$ | İki kapı, ayrı hücre yok |
| [Toplamsal dikkat](./08a-dikkat-mekanizmalari.md#yumusak-dikkat) | $e_{ij}=v^\top\tanh(Ws_{i-1}+Uh_j),\ c_i=\sum_j\alpha_{ij}h_j$ | Darboğazı kaldırır |
| [CTC](./08a-dikkat-mekanizmalari.md#ctc) | $p(l\mid x)=\sum_{\pi\in\mathcal B^{-1}(l)}\prod_ty^t_{\pi_t}$ | Önce birleştir, sonra boşluğu sil |
| [Öz-dikkat](./08b-transformer-ve-dogrusal-dikkat.md#cok-basli) | $\operatorname{softmax}\big(QK^\top/\sqrt{d_k}\big)V$ | Maliyet $O(T^2d)$ |
| [Doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md#dogrusal-dikkat) | $S_t=S_{t-1}+v_tk_t^\top,\ o_t=S_tq_t$ | $T$'ye göre doğrusal, durum $d\times d$ |
| [ViT belirteç sayısı](./08c-goru-transformerlari.md#vit) | $HW/P^2$ | $224$, $P=16$ → 196 |
| [Swin](./08c-goru-transformerlari.md#swin) | $M^2HW$ | Tam dikkat $H^2W^2$ |

| | Uzak bağ | Koşut eğitim | Ön kabul |
| --- | --- | --- | --- |
| CNN | Katman sayısıyla büyür | Evet | Yerellik, öteleme |
| RNN | Adım adım, zayıflar | Hayır | Sıra |
| Transformer | Tek adımda | Evet | Az; konum ayrıca verilir |

## Üretici modeller {#uretici}

| Konu | Formül | Not |
| --- | --- | --- |
| [Özbağlanım](./09b-ozbaglanimli-modeller.md#pixelcnn) | $p(x)=\prod_ip(x_i\mid x_{<i})$ | Tam olabilirlik, sıralı örnekleme |
| [GAN](./10a-gan-temelleri.md#oyun) | $\min_G\max_D\mathbb E[\log D(x)]+\mathbb E[\log(1-D(G(z)))]$ | Uygulamada $G$, $-\log D(G(z))$ küçültür |
| [En iyi ayırıcı](./10a-gan-temelleri.md#denge) | $D^*=\frac{p_\text{veri}}{p_\text{veri}+p_g}$ | Değer $-\log4+2\,\text{JS}$; dengede $D^*=\frac12$ |
| [WGAN-GP](./10a-gan-temelleri.md#wgan) | $\mathbb E[D(\tilde x)]-\mathbb E[D(x)]+\lambda\mathbb E[(\lVert\nabla D(\hat x)\rVert-1)^2]$ | Ayırıcı 1-Lipschitz |
| [FID](./10a-gan-temelleri.md#degerlendirme) | $\lVert m-m_w\rVert^2+\operatorname{Tr}(C+C_w-2(CC_w)^{1/2})$ | Düşük iyi. IS yüksek iyi |
| [Pix2Pix](./10b-gan-uygulamalari.md#pix2pix) | $\mathcal L_{cGAN}+\lambda\lVert y-G(x)\rVert_1$ | Eşli veri |
| [CycleGAN](./10b-gan-uygulamalari.md#cyclegan) | $\lVert F(G(x))-x\rVert_1+\lVert G(F(y))-y\rVert_1$ | Eşsiz veri |
| [ELBO](./11a-vae.md#elbo) | $\mathbb E_q[\log p(x\mid z)]-\text{KL}(q(z\mid x)\Vert p(z))$ | $\log p(x)$'in alt sınırı |
| [Gauss KL](./11a-vae.md#elbo) | $\frac12\sum_j(\mu_j^2+\sigma_j^2-1-\log\sigma_j^2)$ | Önsel $\mathcal N(0,I)$ |
| [Yeniden parametreleme](./11a-vae.md#yeniden-parametreleme) | $z=\mu+\sigma\odot\epsilon$ | Gradyan $\mu$ ve $\sigma$'ya akar |
| [VQ-VAE](./11b-vq-vae.md#egitim) | $\lVert x-D(e)\rVert^2+\lVert\text{sg}[E]-e\rVert^2+\beta\lVert\text{sg}[e]-E\rVert^2$ | Düz geçişli gradyan |
| [Difüzyon, ileri](./11c-difuzyon-modelleri.md#ileri) | $x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\,\epsilon$ | $\alpha_t=1-\beta_t,\ \bar\alpha_t=\prod_s\alpha_s$ |
| [DDPM kaybı](./11c-difuzyon-modelleri.md#ddpm) | $\lVert\epsilon-\epsilon_\theta(x_t,t)\rVert^2$ | |
| [DDPM adımı](./11c-difuzyon-modelleri.md#ddpm) | $\mu_\theta=\frac1{\sqrt{\alpha_t}}\big(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta\big)$ | Üstüne $\sigma_tz$ gürültüsü |
| [DDIM](./11c-difuzyon-modelleri.md#ddim) | $x_{t-1}=\sqrt{\bar\alpha_{t-1}}\hat x_0+\sqrt{1-\bar\alpha_{t-1}}\,\epsilon_\theta$ | $\sigma_t=0$, adım atlanabilir |
| [Sınıflandırıcısız yönlendirme](./11c-difuzyon-modelleri.md#yonlendirme) | $(1+w)\epsilon_\theta(x_t,c)-w\,\epsilon_\theta(x_t,\varnothing)$ | Uyum artar, çeşitlilik azalır |

Modellerin yan yana karşılaştırması: [Üretici modeller](./11c-difuzyon-modelleri.md#karsilastirma).

## Öz-denetimli öğrenme {#oz-denetim}

| Konu | Formül | Not |
| --- | --- | --- |
| [InfoNCE](./12b-karsitsal-ogrenme-mae-ve-clip.md#infonce) | $-\log\frac{e^{s^+}}{e^{s^+}+\sum_{j=1}^{N-1}e^{s_j^-}}$ | $I\ge\log N-L$ |
| [SimCLR](./12b-karsitsal-ogrenme-mae-ve-clip.md#simclr) | $-\log\frac{e^{s_{ij}/\tau}}{\sum_{k\ne i}e^{s_{ik}/\tau}}$ | Negatifler aynı yığından |
| [MoCo](./12b-karsitsal-ogrenme-mae-ve-clip.md#moco) | $\theta_k\leftarrow m\theta_k+(1-m)\theta_q$ | Kuyruk, $m=0{,}999$ |
| [MAE](./12b-karsitsal-ogrenme-mae-ve-clip.md#mae) | Maskeli yamalarda piksel MSE'si | %75 maske, kodlayıcı yalnız görünenleri işler |
| [CLIP](./12b-karsitsal-ogrenme-mae-ve-clip.md#clip) | İki yönlü çapraz entropi | $N\times N$ görüntü–metin benzerliği, köşegen pozitif |

## Makaleler {#makaleler}

| Makale | Tek cümlede | Ders bağı |
| --- | --- | --- |
| [Landscapes along Valleys](./makaleler/01-landscapes-along-valleys.md) | Gradyan farkının ortalamasını gradyana ekle; $\alpha<0$ vadi boyunca daha düz nokta arar | Momentum, Hesse |
| [ShiftwiseConv](./makaleler/02-shiftwiseconv.md) | Büyük çekirdek = $3\times3$ öznitelik + kaydırmayla çok yollu uzak birleştirme | VGG, algı alanı |
| [DiffCAM](./makaleler/03-diffcam.md) | Önemi gradyandan değil, başvuru örneklerinden farktan çıkar | CAM, Grad-CAM |
| [Partial Ring Scan](./makaleler/04-partial-ring-scan.md) | Görüntüyü satırla değil halkayla tara; dönüş halkayı değiştirmez | RNN, doğrusal dikkat |
| [Affine-Scaled Attention](./makaleler/05-affine-scaled-attention.md) | $\alpha(X)\operatorname{softmax}(\cdot)+\beta(X)$ ile birim toplamı gevşet | Öz-dikkat |
| [NFIG](./makaleler/06-nfig.md) | Özbağlanım sırası olarak düşükten yükseğe frekansı kullan | PixelCNN, VQ-VAE |
| [DPAR](./makaleler/07-dpar.md) | Düşük entropili belirteçleri değişken yamalarda birleştir | Entropi, dikkat maliyeti |
| [GAT](./makaleler/08-gat.md) | Transformer GAN'ı gürültü düzeyli ara gözetim ve $\eta\propto1/C$ ile ölçekle | GAN, gizil difüzyon |
| [Sparse Guidance](./makaleler/09-sparse-guidance.md) | Zayıf dalı koşulsuz değil, daha seyrek çalıştır | Sınıflandırıcısız yönlendirme |

## Kaynaklar

- Formüllerin kaynak sayfaları, bağlanan konu sayfalarında verilmiştir.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016.

## İlgili konular

- [CMP784 ders dizini](./index.md)
