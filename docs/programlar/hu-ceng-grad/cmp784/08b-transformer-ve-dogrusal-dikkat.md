# Transformer ve doğrusal dikkat

Bu sayfa `lec8-attention-transformers.pdf` sunumunun 78–110. sayfalarını aynı sırayla anlatır. Devamı [Görü Transformer'ları](./08c-goru-transformerlari.md) sayfasındadır.

## Transformer {#transformer}

**Transformer** (Vaswani ve diğerleri, 2017) tekrarlamayı kaldırır, yerine **öz-dikkati** (*self-attention*) koyar (s. 78):

- Yerellik önyargısı yoktur; uzak bağlam yakınla **eşit şansa** sahiptir.
- Bütün konumlar **koşut** hesaplanır, eğitim RNN'den hızlıdır.

## Girdi gömmesi {#girdi}

Metin **belirteçlere** (*token*) bölünür, her belirteç sözlükteki numarasıyla öğrenilen $d_\text{model}$ boyutlu vektöre çevrilir (s. 80). "The detective investigated" → `[The_] [detective_] [invest] [igat] [ed_]` → `[3 721 68 1337 42]`.

### Konum gömmesi {#konum-gommesi}

**Konum gömmesi** (*positional embedding*): Öz-dikkat sırayı bilmez; girdiler karıştırılırsa çıktılar aynı biçimde karışır. Konum bilgisi **eklenmelidir**: öğrenilen ya da önceden belirlenen vektör (s. 80, 91–92):

$$
PE_{(pos,2i)}=\sin\frac{pos}{10000^{2i/d}},\qquad PE_{(pos,2i+1)}=\cos\frac{pos}{10000^{2i/d}}
$$

## Transformer bloğu {#blok}

### Çok başlı öz-dikkat {#cok-basli}

Sorgu, anahtar ve değer **aynı diziden** üretilir; her belirteç bütün girdiye bakıp kendini günceller (s. 81):

$$
Q=XW_Q,\;K=XW_K,\;V=XW_V,\qquad
\text{Dikkat}(Q,K,V)=\operatorname{softmax}\Big(\frac{QK^\top}{\sqrt{d_k}}\Big)V
$$

**Çok başlı** (*multi-head*) dikkatte bu işlem $h$ kez, daha küçük $d_k=d/h$ boyutunda yapılır, çıktılar birleştirilip $W_O$ ile çarpılır. Her baş farklı bir ilişki öğrenebilir.

### Noktasal MLP {#noktasal-mlp}

Her belirtece **ayrı ayrı** uygulanan iki katmanlı ağ (s. 82):

$$
z_i=W_2\operatorname{GELU}(W_1x_i+b_1)+b_2
$$

Dikkat belirteçler **arasında**, MLP belirtecin **içinde** bilgi karıştırır. Parametrelerin çoğu buradadır; ara boyut genellikle $4d$'dir.

### Artık bağlantı ve LayerNorm {#artik-layernorm}

Her modül artık hesaplar: $z=\text{Modül}(x)+x$ (s. 83).

| | Formül | Özellik |
| --- | --- | --- |
| **Post-norm** (özgün) | $z=\text{LN}(\text{Modül}(x)+x)$ | Artık yol normalleştirmeden geçer, ısınma (*warm-up*) ister |
| **Pre-norm** (yeni) | $z=\text{Modül}(\text{LN}(x))+x$ | Artık yol temiz kalır, derin ağ daha kolay eğitilir |

![Transformer: kodlayıcı ve kod çözücü blokları](./gorseller/08-02-transformer.svg)

::: tip Alıştırma 1 — Soru
$d=512$, $h=8$, MLP ara boyutu 2048, yanlılık yok. Bir kodlayıcı bloğundaki dikkat ve MLP parametrelerini say. Baş sayısı 16 olsa?
:::

::: details Alıştırma 1 — Cevap
- Dikkat: $W_Q,W_K,W_V,W_O$ toplam $4\cdot512^2=\mathbf{1\,048\,576}$.
- MLP: $2\cdot512\cdot2048=\mathbf{2\,097\,152}$, yani dikkatin iki katı.
- Baş sayısı 16 olunca $d_k=32$'ye iner, toplam **değişmez**.
:::

## Kodlayıcı ve kod çözücü {#kodlayici-kod-cozucu}

**Kodlayıcı** (s. 84): Girdi ve çıktı biçimi aynı olduğundan $N$ blok üst üste konur (6 veya 12). Çıktı, belirteçlerin **bağlamlı** hâlidir.

**Kod çözücü** (s. 85): $p(z\mid x)=p(z_1\mid x)\,p(z_2\mid z_1,x)\,p(z_3\mid z_2,z_1,x)\cdots$ Yanıt **belirteç belirteç** üretilir.

**Maskeli öz-dikkat** (*masked self-attention*, s. 86): Eğitimde bütün konumların kaybı **aynı anda** hesaplanır. $i$. belirtecin $i$'den sonrakilere bakması engellenir; softmax'tan önce o puanlar $-\infty$ yapılır, ağırlık 0 olur. Üretimde ise her adım sırayla yapılmak zorundadır, **bu yüzden üretim yavaştır**.

**Çapraz dikkat** (*cross-attention*, s. 87): $q=W_qx_\text{kç}$, $k=W_kx_\text{kod}$, $v=W_vx_\text{kod}$. $p(z\mid x)$'teki "$\mid x$" buradan gelir.

**Çıktı katmanı** (s. 89): Doğrusal izdüşüm + softmax ile bütün sözlük üzerinde olasılık.

### Üç dikkat türü {#uc-dikkat}

| Dikkat (s. 90) | Q | K, V | Maske |
| --- | --- | --- | --- |
| Kodlayıcı öz-dikkati | Kodlayıcı | Kodlayıcı | Yok |
| Kod çözücü öz-dikkati | Kod çözücü | Kod çözücü | **Nedensel** |
| Çapraz | Kod çözücü | **Kodlayıcı** | Yok |

::: tip Alıştırma 2 — Soru
Transformer RNN'den neden daha hızlı eğitilir ama üretimde bu üstünlüğü yitirir?
:::

::: details Alıştırma 2 — Cevap
Eğitimde bütün hedef dizi bilinir; maske sayesinde $n$ konum **tek geçişte** koşut hesaplanır. RNN'de $h_t$, $h_{t-1}$'i bekler.

Üretimde $z_t$ bilinmeden $z_{t+1}$ hesaplanamaz; $n$ ardışık geçiş gerekir. Geçmişin anahtar ve değerleri **KV önbelleğinde** tutularak yeniden hesap önlenir.
:::

## Transformer'ın maliyeti {#maliyet}

| | Eğitim zamanı | Üretimde bellek | Koşut eğitim |
| --- | --- | --- | --- |
| Transformer (s. 94–95) | $O(L^2)$ | $O(L)$, KV önbelleği | Evet |
| Yalın RNN (s. 96) | $O(L)$ | $O(1)$ | **Hayır** |
| Doğrusal tekrarlı modeller (s. 97) | $O(L)$ | $O(1)$ | Evet |

Son satırın ailesi: kapılı doğrusal RNN'ler (HGRN, Griffin), **durum uzayı modelleri** (S4, Mamba), doğrusal dikkat (RetNet, GLA, xLSTM, DeltaNet).

## Doğrusal dikkat {#dogrusal-dikkat}

Nedensel softmax dikkatinde çıktı (s. 98):

$$
o_t=\sum_{j=1}^{t}\frac{\exp(q_t^\top k_j)}{\sum_{l\le t}\exp(q_t^\top k_l)}\,v_j
$$

**Doğrusal dikkat**, softmax'ı kaldırır (s. 99–101). O zaman **birleşme özelliği** kullanılabilir:

$$
o_t=\sum_{j=1}^{t}v_j(k_j^\top q_t)=\underbrace{\Big(\sum_{j=1}^{t}v_jk_j^\top\Big)}_{S_t\in\mathbb R^{d\times d}}q_t,
\qquad S_t=S_{t-1}+v_tk_t^\top
$$

Durum **matris** olan doğrusal bir RNN çıkar. Aynı hesabın iki biçimi vardır:

- **Koşut** (eğitim): $O=(QK^\top\odot M)V$, $M$ alt üçgen birler.
- **Ardışık** (üretim): $S_t$ güncellenir, bellek $L$'den bağımsızdır.

**Kaynaktan fark:** 98. sayfa softmax maskesini $\operatorname{softmax}(QK^\top\odot M)$, $M_{ij}\in\{-\infty,1\}$ diye **çarpım** olarak yazar. Negatif puan $-\infty$ ile çarpılınca $+\infty$ olur. Doğrusu **toplamdır**: $\operatorname{softmax}(QK^\top+M)$, $M_{ij}\in\{-\infty,0\}$. 99. sayfadaki doğrusal biçimde çarpım ($M_{ij}\in\{0,1\}$) doğrudur.

### Yalın hâli neden yetmez? {#unutma}

Bellek hep eklenir, **hiç unutmaz**; boyutu sabit olduğundan dolar ve başarım düşer (s. 103). Çözümler:

| Yöntem | Güncelleme | Örnek |
| --- | --- | --- |
| Sabit sönüm (s. 104) | $S_t=\gamma S_{t-1}+v_tk_t^\top$, $0<\gamma<1$ | RetNet |
| Veriye bağlı sönüm (s. 105) | $S_t=\gamma_tS_{t-1}+v_tk_t^\top$, $\gamma_t=f(x_t)$ | Mamba2, mLSTM |
| **DeltaNet** (s. 107) | $S_t=S_{t-1}+\beta_t(v_t-S_{t-1}k_t)k_t^\top$ | DeltaNet |
| **Kapılı DeltaNet** (s. 108) | $S_t=\alpha_tS_{t-1}(I-\beta_tk_tk_t^\top)+\beta_tv_tk_t^\top$ | Gated DeltaNet |

Sönümlü biçimin de koşut hâli vardır: $O=(QK^\top\odot D)V$, $i>j$ için $D_{ij}=\prod_{m=j+1}^{i}\gamma_m$. Yinelemeli ve koşut biçimin bu denkliğine Mamba2 **durum uzayı ikiliği** (SSD) der (s. 106).

**DeltaNet'in sezgisi:** $S_{t-1}k_t$, belleğin $k_t$ için **şu anki** yanıtıdır. Yalnızca hata $v_t-S_{t-1}k_t$ yazılır. Eski değer silinip yenisi konur; sönüm ise her şeyi birden unutur.

::: tip Alıştırma 3 — Soru
$k_1=k_3=(1,0)$, $k_2=(0,1)$; $v_1=5$, $v_2=7$, $v_3=2$ (skaler değer). Sorgu $q=(1,0)$. Yalın doğrusal dikkat, $\gamma=0{,}5$ sönümlü biçim ve $\beta=1$ DeltaNet ne verir?
:::

::: details Alıştırma 3 — Cevap
- Yalın: $S_3=(5+2,\,7)$, çıktı $\mathbf7$. İki değer karışır.
- Sönümlü: $S_3=(5\cdot0{,}25+2,\;7\cdot0{,}5)=(3{,}25;\,3{,}5)$, çıktı $\mathbf{3{,}25}$. İlgisiz $k_2$ kaydı da yarıya iner.
- DeltaNet: 3. adımda $(5,7)\to(5+(2-5),\,7)=(2,7)$, çıktı $\mathbf2$. Eski değerin **üzerine yazılır**, $k_2$ kaydı korunur.
:::

Örnek karşılaştırma (1,3 milyar parametre, s. 108): Kapılı DeltaNet, Mamba1, Mamba2 ve DeltaNet'ten daha düşük karmaşıklık (16,42) ve daha yüksek görev puanı verir.

**Karma mimariler** (s. 109–110): Doğrusal dikkat uzun süre doğruluğu düşürdüğü için yaygınlaşmadı. 2025'ten sonra birkaç doğrusal katmanın arasına tam dikkat koyan **karma** modeller çıktı: MiniMax-M1, Qwen3-Next, Kimi Linear. Tam dikkat kesin hatırlamayı, doğrusal dikkat ucuz uzun bağlamı sağlar.

::: tip Alıştırma 4 — Soru
Softmax varken neden $\sum_jv_jk_j^\top$ önceden biriktirilemez?
:::

::: details Alıştırma 4 — Cevap
Ağırlık $\exp(q_t^\top k_j)$, $q_t$ ile $k_j$'nin **çarpanlara ayrılmayan** bir fonksiyonudur; payda da bütün $k$'lere ve $q_t$'ye bağlıdır. Her yeni sorguda bütün anahtarlara yeniden bakmak gerekir. Softmax kalkınca $q_t$ toplamın **dışına** alınabilir.
:::

## Özet {#ozet}

- Blok = öz-dikkat (belirteçler arası) + MLP (belirteç içi) + artık bağlantı + LayerNorm.
- Öz-dikkat sırayı bilmez, konum gömmesi şarttır.
- Üç dikkat: kodlayıcı, maskeli kod çözücü, çapraz.
- Maliyet $O(L^2)$ eğitim, $O(L)$ önbellek.
- Doğrusal dikkat: $S_t=S_{t-1}+v_tk_t^\top$, $o_t=S_tq_t$. Unutması gerekir: sönüm veya DeltaNet.

## Kaynaklar

- `lec8-attention-transformers.pdf`, s. 78–110. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır. Sinüs formülü ve $W_O$ sunumda yazılı değildir, özgün makaleden alınmıştır.
- Ashish Vaswani ve diğerleri, [*Attention Is All You Need*](https://arxiv.org/abs/1706.03762), 2017.
- Angelos Katharopoulos ve diğerleri, [*Transformers are RNNs*](https://arxiv.org/abs/2006.16236), 2020.
- Songlin Yang ve diğerleri, [*Parallelizing Linear Transformers with the Delta Rule over Sequence Length*](https://arxiv.org/abs/2406.06484), 2024.

## İlgili konular

- [Dikkat mekanizmaları](./08a-dikkat-mekanizmalari.md)
- [Görü Transformer'ları](./08c-goru-transformerlari.md)
- [CMP711: Transformer mimarisi](../cmp711/10a-transformer-mimarisi.md)
- [CMP784 ders dizini](./index.md)
