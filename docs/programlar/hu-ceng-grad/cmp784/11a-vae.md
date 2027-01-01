# Değişimsel otokodlayıcı (VAE)

Bu sayfa `lec11-generative-models-part3.pdf` sunumunun 5–68. sayfalarını aynı sırayla anlatır. Devamı [VQ-VAE](./11b-vq-vae.md) sayfasındadır.

## Otokodlayıcılara yeniden bakış {#ae-sorunu}

[Otokodlayıcının](./09a-otokodlayicilar.md#otokodlayici) gizil uzayından rastgele bir nokta seçip çözmek çoğu zaman anlamsız görüntü verir (s. 6–8). Uzayda **boşluklar** vardır, kodlar ayrık noktalara dağılmıştır, sınıflar düzensiz ayrılır. Kayıp yalnızca eğitim örneklerinin kodlarını umursar, **arayı** umursamaz.

Üretim için istenen (s. 9–12): örneklemesi kolay bir $z\sim g(z)$ ve $x=f(z)\sim p(x)$ yapan bir fonksiyon. $f$ karmaşıktır, sinir ağıyla öğrenilir.

## Değişimsel otokodlayıcı {#rastgelelik}

**VAE** (*variational autoencoder*), kodu nokta değil **dağılım** yapar (s. 14–19): kodlayıcı $\mu$ ve $\sigma$ verir, $z\sim\mathcal N(\mu,\sigma^2)$ örneklenir, kod çözücü $z$'yi görüntüye çevirir.

**Bu neden uzayı düzenler?** (s. 20–33) Bir "2" görüntüsü her seferinde çevresinde başka bir noktaya düşer. O nokta bir "3"ün bölgesine rastlarsa kod çözücü "3" üretir ve kayıp büyür. Eğitim sürdükçe benzemeyenler birbirini iter, yakın noktalar benzer görüntüler verir. Uzay **yumuşak** olur.

![VAE ve yeniden parametreleme](./gorseller/11-01-vae.svg)

### VAE'nin kaybı {#kayip}

İki terim vardır (s. 34, 37):

$$
\mathcal L_\text{VAE}=\underbrace{-\mathbb E_{z\sim q_\phi(z\mid x)}[\log p_\theta(x\mid z)]}_{\text{yeniden kurma}}+\underbrace{\text{KL}\big(q_\phi(z\mid x)\,\Vert\,p(z)\big)}_{\text{önsele yakınlık}}
$$

**Neden KL?** Yalnızca yeniden kurma olsaydı ağ $\sigma\to0$ yapıp olağan otokodlayıcıya dönerdi. KL dağılımları $\mathcal N(0,I)$ çevresinde toplar, boşlukları kapatır.

**Kaynaktan fark:** 34. sayfa KL terimini $p(z\mid x)$ ile yazar. Kodlayıcı gerçek sonsalı değil **yaklaşığını** $q_\phi(z\mid x)$ verir; 37. sayfadaki biçim doğrudur.

## VAE'nin matematiği: ELBO {#elbo}

En büyük olabilirlik istenir, ama $p_\theta(x)=\int p_\theta(x\mid z)p(z)\,dz$ **hesaplanamaz** (s. 39–42). Gerçek sonsal $p_\theta(z\mid x)$ de hesaplanamaz. MCMC ile örneklemek yavaştır (s. 36). Bunun yerine $q_\phi(z\mid x)$ öğrenilir (*değişimsel çıkarım*).

Adım adım (s. 43–56):

$$
\begin{aligned}
\log p_\theta(x)&=\mathbb E_{z\sim q_\phi(z\mid x)}[\log p_\theta(x)] &&p(x),\,z\text{'ye bağlı değil}\\
&=\mathbb E_z\Big[\log\frac{p_\theta(x\mid z)p(z)}{p_\theta(z\mid x)}\Big] &&\text{Bayes}\\
&=\mathbb E_z\Big[\log\frac{p_\theta(x\mid z)p(z)}{p_\theta(z\mid x)}\frac{q_\phi(z\mid x)}{q_\phi(z\mid x)}\Big] &&\text{1 ile çarp}\\
&=\underbrace{\mathbb E_z[\log p_\theta(x\mid z)]-\text{KL}(q_\phi(z\mid x)\Vert p(z))}_{\text{ELBO}}+\underbrace{\text{KL}(q_\phi(z\mid x)\Vert p_\theta(z\mid x))}_{\ge0}
\end{aligned}
$$

Son terim hesaplanamaz ama **negatif olamaz**. Öyleyse

$$
\log p_\theta(x)\ge\text{ELBO}(x;\theta,\phi)
$$

**ELBO** (*evidence lower bound*) en büyük yapılır. Aradaki boşluk $\text{KL}(q_\phi\Vert p_\theta(z\mid x))$'tir; $q$ gerçek sonsala eşitse boşluk kapanır.

| Terim | Ne ister? |
| --- | --- |
| $\mathbb E_z[\log p_\theta(x\mid z)]$ | Girdiyi iyi kur |
| $-\text{KL}(q_\phi\Vert p(z))$ | Kodları önsele yakın tut |

**Kapalı biçim:** $q=\mathcal N(\mu,\operatorname{diag}\sigma^2)$ ve $p(z)=\mathcal N(0,I)$ ise

$$
\text{KL}=\frac12\sum_{j}\big(\mu_j^2+\sigma_j^2-1-\log\sigma_j^2\big)
$$

::: tip Alıştırma 1 — Soru
Tek boyutta $\mu=1$, $\sigma=0{,}5$. KL kaçtır? Ne zaman sıfır olur?
:::

::: details Alıştırma 1 — Cevap
$\frac12(1+0{,}25-1-\ln0{,}25)=\frac12(0{,}25+1{,}386)\approx\mathbf{0{,}818}$ nat. $\mu=0$, $\sigma=1$ iken sıfırdır.
:::

::: tip Alıştırma 2 — Soru
Yeniden kurma terimi neden çoğu uygulamada kareli hatadır?
:::

::: details Alıştırma 2 — Cevap
$p_\theta(x\mid z)=\mathcal N(x;\hat x(z),s^2I)$ seçilirse $-\log p_\theta(x\mid z)=\frac1{2s^2}\lVert x-\hat x\rVert^2+\text{sabit}$ olur. $s^2$, yeniden kurma ile KL arasındaki ağırlığı belirler. İkili veride Bernoulli seçilir, çapraz entropi çıkar.
:::

## Yeniden parametreleme {#yeniden-parametreleme}

**Sorun:** Örnekleme işleminden geriye gradyan geçmez (s. 57). **Çözüm:** Rastgeleliği parametrelerden ayır (*reparameterization trick*, s. 58–60):

$$
z=\mu_\phi(x)+\sigma_\phi(x)\odot\epsilon,\qquad\epsilon\sim\mathcal N(0,I)
$$

$\epsilon$ artık dışarıdan gelen bir girdidir. $\frac{\partial z}{\partial\mu}=1$, $\frac{\partial z}{\partial\sigma}=\epsilon$ olduğundan gradyan kodlayıcıya ulaşır. Dağılım değişmez.

::: tip Alıştırma 3 — Soru
$\mu=0{,}5$, $\log\sigma^2=-1{,}386$, $\epsilon=-1{,}2$. $z$ nedir? $\frac{\partial L}{\partial z}=2$ ise $\mu$ ve $\sigma$'nın gradyanları nedir? Ağ neden $\sigma$ yerine $\log\sigma^2$ verir?
:::

::: details Alıştırma 3 — Cevap
$\sigma=e^{-0{,}693}=0{,}5$, $z=0{,}5-0{,}6=\mathbf{-0{,}1}$. $\frac{\partial L}{\partial\mu}=\mathbf2$, $\frac{\partial L}{\partial\sigma}=2\cdot(-1{,}2)=\mathbf{-2{,}4}$ (KL katkısı hariç). $\log\sigma^2$ her gerçel değeri alabilir, $\sigma$ kendiliğinden **pozitif** kalır.
:::

## Eğitim, üretim ve gizil uzay {#egitim-uretim}

| | Eğitim | Üretim |
| --- | --- | --- |
| Kodlayıcı | Kullanılır | **Kullanılmaz** |
| $z$ | $q_\phi(z\mid x)$'ten | $\mathcal N(0,I)$'dan |

VAE çıktısı olağan otokodlayıcıdan biraz daha **bulanıktır** (s. 61), gizil uzayı ise daha ayrık ve $(0,0)$ çevresinde yaklaşık 1 yayılımlıdır (s. 62).

::: tip Alıştırma 4 — Soru
VAE görüntüleri neden bulanıktır? KL'nin ağırlığı ($\beta$) çok artırılırsa ne olur?
:::

::: details Alıştırma 4 — Cevap
Gauss olabilirlik kareli hatadır ve $z$ gürültülüdür; aynı $z$'ye birden çok görüntü karşılık gelir. Kod çözücü onların **ortalamasını** verir.

$\beta$ çok büyükse $q_\phi(z\mid x)\approx p(z)$ olur, $z$ girdi hakkında bilgi taşımaz (**sonsal çökmesi**, *posterior collapse*). Ilımlı $\beta>1$ ise daha çözük gösterim verir ($\beta$-VAE).
:::

## İyi gösterim nedir? {#iyi-gosterim}

Kesin tanımı yoktur, vekil ölçütler kullanılır (s. 63–68):

- **Yorumlanabilirlik** ve seyreklik
- **Sonraki görevde işe yarama:** az etiketle iyi sonuç
- **Hiyerarşi ve bileşimsellik**
- **Anlamsal kümelenme:** aynı sınıf bir arada; basit sınıflandırıcı yeter
- **Doğrusal ara değer:** iki kod arasındaki doğru üzerinde anlamlı görüntüler

## Özet {#ozet}

- Otokodlayıcının gizil uzayı boşlukludur; VAE kodu dağılıma çevirir.
- $\log p(x)=\text{ELBO}+\text{KL}(q\Vert p(z\mid x))\ge\text{ELBO}$.
- ELBO = yeniden kurma − önsele KL.
- $z=\mu+\sigma\odot\epsilon$ gradyanı geçirir.
- Artı: kararlı eğitim, kodlayıcı, olabilirlik alt sınırı. Eksi: bulanık örnek.

## Kaynaklar

- `lec11-generative-models-part3.pdf`, s. 5–68. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır. KL'nin kapalı biçimi makaleden alınmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 19](https://www.deeplearningbook.org/contents/inference.html) ve [Bölüm 20.10.3](https://www.deeplearningbook.org/contents/generative_models.html).
- Diederik Kingma ve Max Welling, [*Auto-Encoding Variational Bayes*](https://arxiv.org/abs/1312.6114), 2014.

## İlgili konular

- [VQ-VAE](./11b-vq-vae.md)
- [Üretici modeller ve otokodlayıcılar](./09a-otokodlayicilar.md)
- [Olasılık ve bilgi kuramı](./00b-olasilik-ve-bilgi-kurami.md)
- [CMP784 ders dizini](./index.md)
