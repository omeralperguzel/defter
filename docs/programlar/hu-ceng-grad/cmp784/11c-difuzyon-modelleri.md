# Difüzyon modelleri

Bu sayfa `lec11-generative-models-part3.pdf` sunumunun 95–164. sayfalarını aynı sırayla anlatır. Devamı [Öz denetimli öğrenme](./12a-oz-denetimli-ogrenme.md) sayfasındadır.

## Difüzyon modelleri {#sezgi}

Suya damlayan boya yayılır ve yapı yok olur. Büyük ölçekte geri çevrilemez görünen bu süreç **çok küçük adımlarda** geri çevrilebilir: ileri adım küçük bir Gauss ise geri adım da yaklaşık Gauss'tur (s. 96–98). **Difüzyon modeli** görüntüyü adım adım gürültüye çevirir ve tersini öğrenir. Üretim, gürültüden başlayıp her adımda biraz temizlemektir (s. 99–109).

## İleri süreç {#ileri}

Sabittir, öğrenilmez (s. 110–113):

$$
q(x_t\mid x_{t-1})=\mathcal N\big(x_t;\sqrt{1-\beta_t}\,x_{t-1},\,\beta_tI\big),\qquad 0<\beta_t<1
$$

$\sqrt{1-\beta_t}$ çarpanı ortalamayı sıfıra çeker, varyansı 1'de tutar. $\alpha_t=1-\beta_t$, $\bar\alpha_t=\prod_{s\le t}\alpha_s$ ile istenen adıma **tek sıçrayışta** gidilir:

$$
x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\epsilon,\qquad\epsilon\sim\mathcal N(0,I)
$$

$\bar\alpha_T\approx0$ olduğunda $x_T\approx\mathcal N(0,I)$'dır.

**Kaynaktan fark:** 113. sayfa gürültü çizelgesini $\beta_t<\beta_{t-1}$ diye verir. $t$ ileri yönde arttığında DDPM'de $\beta_t$ **büyür** ($10^{-4}$'ten $0{,}02$'ye). Slaytın anlattığı azalma, üretim (geri) yönünde geçerlidir.

![Difüzyonun ileri ve geri süreci](./gorseller/11-03-difuzyon.svg)

::: tip Alıştırma 1 — Soru
Tek piksel $x_0=1$, $\bar\alpha_t=0{,}64$, $\epsilon=-0{,}5$. $x_t$ nedir? $x_t$ ve $\epsilon$ bilinince $x_0$'ı geri bul.
:::

::: details Alıştırma 1 — Cevap
$x_t=0{,}8\cdot1+0{,}6\cdot(-0{,}5)=\mathbf{0{,}5}$. Tersine: $x_0=\frac{x_t-\sqrt{1-\bar\alpha_t}\,\epsilon}{\sqrt{\bar\alpha_t}}=\frac{0{,}5+0{,}3}{0{,}8}=\mathbf1$. Gürültüyü tahmin etmek, $x_0$'ı tahmin etmekle **eşdeğerdir**.
:::

## Geri süreç ve alt sınır {#geri}

Geri adım öğrenilir (s. 114–118):

$$
p_\theta(x_{t-1}\mid x_t)=\mathcal N\big(x_{t-1};\mu_\theta(x_t,t),\Sigma_\theta(x_t,t)\big)
$$

Kayıp VAE'deki gibi olabilirliğin alt sınırıdır ve adımlara ayrılır:

$$
\mathbb E_q\Big[\underbrace{\text{KL}(q(x_T\mid x_0)\Vert p(x_T))}_{L_T}+\sum_{t>1}\underbrace{\text{KL}(q(x_{t-1}\mid x_t,x_0)\Vert p_\theta(x_{t-1}\mid x_t))}_{L_{t-1}}\underbrace{-\log p_\theta(x_0\mid x_1)}_{L_0}\Big]
$$

- $L_T$'de öğrenilen parametre yoktur.
- $q(x_{t-1}\mid x_t,x_0)$ **kapalı biçimde** Gauss'tur. İki Gauss'un KL'si de kapalıdır; $L_{t-1}$ ortalamalar arasındaki kareli farka iner.

**VAE ile ilişkisi** (s. 117): Difüzyon, hiyerarşik VAE'dir. Farkları: kodlayıcı **sabittir**, bütün gizil değişkenler girdiyle **aynı boyuttadır**, tek kod çözücü ağırlıkları bütün adımlarda paylaşılır ($t$ koşul olarak verilir).

Ağ görüntüden görüntüyedir, genellikle [U-Net](./05d-anlamsal-bolutleme.md#u-net) (s. 119). Gürültülü erken üretim adımları genel yapıyı, son adımlar ince ayrıntıyı belirler.

## DDPM {#ddpm}

$x_{t-1}$ ile $x_t$ neredeyse aynıdır; bütün görüntüyü tahmin etmek gereksizdir. **DDPM**, eklenen **gürültüyü** tahmin eder (s. 122–126):

$$
\mu_\theta(x_t,t)=\frac1{\sqrt{\alpha_t}}\Big(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\,\epsilon_\theta(x_t,t)\Big)
$$

$$
L_\text{basit}=\mathbb E_{t,x_0,\epsilon}\Big[\big\lVert\epsilon-\epsilon_\theta\big(\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\,\epsilon,\;t\big)\big\rVert^2\Big]
$$

| Eğitim | Örnekleme |
| --- | --- |
| 1. $x_0$ seç, $t\sim U\{1..T\}$, $\epsilon\sim\mathcal N(0,I)$ | 1. $x_T\sim\mathcal N(0,I)$ |
| 2. $x_t$'yi tek sıçrayışta kur | 2. $t=T,\dots,1$: $z\sim\mathcal N(0,I)$ ($t=1$ ise 0) |
| 3. $\lVert\epsilon-\epsilon_\theta(x_t,t)\rVert^2$ için gradyan adımı | 3. $x_{t-1}=\mu_\theta(x_t,t)+\sigma_tz$ |

Eğitim **gürültü giderme puan eşlemesine**, örnekleme **Langevin dinamiğine** benzer: $\epsilon_\theta(x_t,t)\approx-\sqrt{1-\bar\alpha_t}\,\nabla_{x_t}\log q(x_t)$. Eğitim koşut ve kararlıdır, örnekleme $T\approx1000$ ardışık ağ geçişi ister, **yavaştır**.

::: tip Alıştırma 2 — Soru
Eğitimde neden $x_0$'dan $x_t$'ye $t$ adım atılmaz? Örneklemede neden tek sıçrayış yapılamaz?
:::

::: details Alıştırma 2 — Cevap
İleri süreçte Gauss'ların bileşkesi yine Gauss'tur, $x_t$ kapalı biçimde yazılır.

Geri yönde $q(x_{t-1}\mid x_t)$ yalnızca **küçük** adımda yaklaşık Gauss'tur. $q(x_0\mid x_t)$ çok tepelidir; tek adımda tahmin olası bütün görüntülerin **bulanık ortalamasını** verir.
:::

## DDIM {#ddim}

**Fikir** (s. 130–137): $x_t$'den önce temiz görüntünün **taslağını** çıkar, sonra daha az gürültülü düzeye geri götür:

$$
\hat x_0=\frac{x_t-\sqrt{1-\bar\alpha_t}\,\epsilon_\theta}{\sqrt{\bar\alpha_t}},\qquad
x_{t-1}=\sqrt{\bar\alpha_{t-1}}\,\hat x_0+\sqrt{1-\bar\alpha_{t-1}-\sigma_t^2}\;\epsilon_\theta+\sigma_t\epsilon
$$

- Süreç **Markov değildir** ama marjinaller $q(x_t\mid x_0)$ aynı kalır. Bu yüzden eğitim kaybı DDPM ile **aynıdır**: eğitilmiş model olduğu gibi kullanılır.
- $\sigma_t=0$ seçilirse örnekleme **belirlenimcidir**: aynı $x_T$ hep aynı görüntüyü verir, gizil kod gibi ara değerlenebilir.
- Adımlar **atlanabilir**: 1000 yerine 10–50 adım.

(Sunumun 132–133. sayfalarında $\alpha_t$, yukarıdaki $\bar\alpha_t$'nin yerine kullanılır.)

::: tip Alıştırma 3 — Soru
$x_t=0{,}5$, $\bar\alpha_t=0{,}64$, $\epsilon_\theta=-0{,}4$. $\sigma=0$ ile $\bar\alpha_s=0{,}81$ düzeyine in.
:::

::: details Alıştırma 3 — Cevap
$\hat x_0=\frac{0{,}5+0{,}6\cdot0{,}4}{0{,}8}=0{,}925$.

$x_s=0{,}9\cdot0{,}925+\sqrt{0{,}19}\cdot(-0{,}4)=0{,}8325-0{,}1744=\mathbf{0{,}658}$.
:::

## Yönlendirme {#yonlendirme}

Koşullu üretimde koşula uyumu güçlendirmek istenir.

### Sınıflandırıcı yönlendirmesi {#siniflandirici-yonlendirmesi}

**Sınıflandırıcı yönlendirmesi** (*classifier guidance*): Puana $w\nabla_x\log p(y\mid x_t)$ eklenir; gürültülü görüntülerde eğitilmiş **ayrı** sınıflandırıcı ister.

### Sınıflandırıcısız yönlendirme {#cfg}

**Sınıflandırıcısız yönlendirme** (*classifier-free guidance*, CFG, s. 140–145): Bayes'ten $\nabla\log p(y\mid x)=\nabla\log p(x\mid y)-\nabla\log p(x)$. İki terimi de üretici modelin kendisi verir:

$$
\tilde\epsilon=(1+w)\,\epsilon_\theta(x_t,c)-w\,\epsilon_\theta(x_t,\varnothing)
$$

- **Eğitim:** Tek ağ. Koşul $p_\text{uncond}$ olasılıkla (makalede en iyi sonuçlar 0,1–0,2) boş belirteçle değiştirilir.
- **Örnekleme:** Adım başına **iki** ağ geçişi.
- $w$ artınca uyum ve keskinlik artar, **çeşitlilik azalır**; çok büyük $w$ renkleri aşırı doyurur.

::: tip Alıştırma 4 — Soru
$\epsilon_c=2$, $\epsilon_\varnothing=1{,}5$, $w=3$. $\tilde\epsilon$ nedir? $w=0$ ve $w=-1$ ne demektir?
:::

::: details Alıştırma 4 — Cevap
$4\cdot2-3\cdot1{,}5=\mathbf{3{,}5}$. Koşulsuzdan koşulluya giden yön **uzatılır**: $1{,}5+4\cdot0{,}5$. $w=0$ olağan koşullu, $w=-1$ koşulsuz modeldir. Bazı kaynaklar ölçeği $s=1+w$ diye yazar: $\tilde\epsilon=\epsilon_\varnothing+s(\epsilon_c-\epsilon_\varnothing)$; yaygın "7,5" değeri $s$'dir.
:::

## Gizil difüzyon {#gizil-difuzyon}

Pikselde difüzyon pahalıdır. **Gizil difüzyon** (*latent diffusion*, LDM; Stable Diffusion'ın temeli, s. 146–152):

1. Bir otokodlayıcı (KL veya VQ düzenlileştirmeli) eğitilir; algısal olarak eşdeğer küçük uzay verir.
2. Difüzyon bu gizil uzayda yapılır.
3. Kod çözücü tek geçişte görüntüyü üretir.

Metin, bölütleme haritası gibi koşullar U-Net'e **çapraz dikkatle** girer: sorgu gizil görüntüden, anahtar ve değer koşuldan. Çok az sıkıştırma hesabı azaltmaz, çok fazlası ayrıntıyı yitirir (s. 149).

::: tip Alıştırma 5 — Soru
$512\times512\times3$ görüntü $64\times64\times4$ gizile iniyor. Kaç kat küçülür?
:::

::: details Alıştırma 5 — Cevap
$786\,432/16\,384=\mathbf{48}$ kat. Uzam konumu $64$ kat azalır; U-Net'teki dikkat konum sayısının karesiyle arttığı için kazanç daha da büyüktür.
:::

### Metinden görüntüye ve öteki uygulamalar {#uygulamalar}

(s. 150–164) Görüntü tamamlama, anlamsal sentez, metinden görüntü (Stable Diffusion, DALL·E 2) ve video (Imagen Video, Sora), düzenleme, süper çözünürlük (SR3), yönergeyle nesne silme (Inst-Inpaint: "büyük başlığın solundaki lambayı kaldır").

## Üretici modeller yan yana {#karsilastirma}

| | Olabilirlik | Örnekleme | Kalite | Çeşitlilik | Eğitim |
| --- | --- | --- | --- | --- | --- |
| [Özbağlanımlı](./09b-ozbaglanimli-modeller.md) | Tam | Yavaş | İyi | Yüksek | Kararlı |
| [GAN](./10a-gan-temelleri.md) | Yok | **Tek geçiş** | Keskin | Mod çökmesi | **Kararsız** |
| [VAE](./11a-vae.md) | Alt sınır | **Tek geçiş** | Bulanık | Yüksek | Kararlı |
| [VQ-VAE](./11b-vq-vae.md) + önsel | Kod üzerinde | Orta | Keskin | Yüksek | İki aşama |
| Difüzyon | Alt sınır | Yavaş (çok adım) | **Çok iyi** | Yüksek | Kararlı |

## Özet {#ozet}

- İleri: $x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon$. Sabit ve kapalı biçim.
- Eğitim: $\lVert\epsilon-\epsilon_\theta(x_t,t)\rVert^2$.
- DDPM rastgele ve çok adım; DDIM aynı ağla, belirlenimci ve az adım.
- CFG: $(1+w)\epsilon_c-w\epsilon_\varnothing$; uyum artar, çeşitlilik azalır.
- LDM: difüzyonu otokodlayıcının gizil uzayında yap.

## Kaynaklar

- `lec11-generative-models-part3.pdf`, s. 95–164. PDF bu depoda bulunmaz. Alıştırmalar ve karşılaştırma tablosu bu not için yazılmıştır. Goodfellow kitabı bu konuyu içermez.
- Jonathan Ho ve diğerleri, [*Denoising Diffusion Probabilistic Models*](https://arxiv.org/abs/2006.11239), 2020.
- Jiaming Song ve diğerleri, [*Denoising Diffusion Implicit Models*](https://arxiv.org/abs/2010.02502), 2021.
- Jonathan Ho ve Tim Salimans, [*Classifier-Free Diffusion Guidance*](https://arxiv.org/abs/2207.12598), 2022.
- Robin Rombach ve diğerleri, [*High-Resolution Image Synthesis with Latent Diffusion Models*](https://arxiv.org/abs/2112.10752), 2022.

## İlgili konular

- [VAE](./11a-vae.md)
- [GAN temelleri](./10a-gan-temelleri.md)
- [Üretici modeller ve otokodlayıcılar](./09a-otokodlayicilar.md#gurultu-gideren)
- [CMP784 ders dizini](./index.md)
