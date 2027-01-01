# Öz denetimli öğrenme

Bu sayfa `lec12-self-supervised-learning.pdf` sunumunun 4–73. sayfalarını aynı sırayla anlatır. Devamı [Karşıtsal öğrenme, MAE ve CLIP](./12b-karsitsal-ogrenme-mae-ve-clip.md) sayfasındadır.

## Öz denetimli öğrenme nedir? {#etiketsiz}

Gözetimsiz öğrenme üç iş yapabilir (s. 5): verideki **yapıyı** bulmak (kümeleme, manifold), **dağılımı** öğrenmek (üretim), sonraki görevlere yarayan **gösterimi** öğrenmek. Bu sunum üçüncüsüyle ilgilidir.

| Terim (s. 7–8) | Denetim nereden gelir? |
| --- | --- |
| Gözetimli | İnsan etiketi |
| Gözetimsiz | Yok |
| **Öz denetimli** (*self-supervised*) | Ham verinin **kendi içindeki** sinyal |
| Yarı gözetimli | Az etiketli + çok etiketsiz veri |

Bebekler gördükleri her şey için etiket almaz (s. 6). LeCun'un özeti: **Girdinin bir parçasını bilmiyormuş gibi yap ve onu tahmin et** (s. 13).

### Ön görev ve aktarım {#on-gorev}

1. **Ön görev** (*pretext task*): Kodlayıcı $\phi$ ve kod çözücü $\psi$, etiketi veriden üretilen bir görevde eğitilir.
2. **Aktarım:** $\psi$ atılır, $\phi$ sonraki görevde kullanılır (s. 10–11).

| Aktarım biçimi | Kodlayıcı |
| --- | --- |
| Doğrusal sınıflandırıcı (*linear probe*) veya k-NN | Dondurulur; gösterimin kalitesini ölçer |
| İnce ayar | Eğitilir; en iyi başarım |

| Ön görev ailesi (s. 12) | Örnek |
| --- | --- |
| Üretici | Otokodlayıcı, özbağlanımlı, renklendirme, tamamlama |
| Ayırt edici | Konum, döndürme, kümeleme, karşıtsal |
| Çok kipli | Video, ses, 3B, dil |

![Ön görev ve aktarım](./gorseller/12-01-on-gorev.svg)

::: tip Alıştırma 1 — Soru
Ön görevde %99 doğruluk alan model, sonraki görevde işe yaramayabilir mi?
:::

::: details Alıştırma 1 — Cevap
Evet. Görev **kestirme yolla** çözülebiliyorsa (kenar sürekliliği, sıkıştırma izi, renk sapması) model anlamsal bilgi öğrenmez. Ön görevin kendisi amaç değildir; ölçüt **aktarım başarımıdır**.
:::

## NLP'de öz denetimli öğrenme {#dil}

### Sözcük gömmeleri {#gommeler}

Gömmenin iç çarpımı anlam benzerliğiyle ilintilidir. Basit bir sınıflandırıcıya bile iyi girdi olur (s. 15–17).

**Sonraki sözcüğü tahmin** (s. 18–20): $\max_\theta\sum_t\log p_\theta(x_t\mid x_{t-1},\dots,x_{t-L})$. Doğrudan tablo tutmak $V$ sözcük ve $L$ bağlamda üstel sayıda giriş ister. Bengio ve diğerleri (2003) olasılığı **gömmeler ve sinir ağıyla** parametreler.

| | CBOW (s. 21) | Skip-gram (s. 22) |
| --- | --- | --- |
| Tahmin | Çevreden ortadaki | Ortadakinden çevre |
| Model | $p(x_t\mid\cdot)\propto\exp\big(v_{x_t}^\top\sum_iw_{x_i}\big)$ | $p(x_i\mid x_t)\propto\exp(v_{x_i}^\top w_{x_t})$ |

Softmax'ın paydası bütün sözlük üzerindedir, negatif örnekleme veya hiyerarşik softmax bunu hafifletir. Ayrıntı: [word2vec](./03c-word2vec.md).

**Değerlendirme** (s. 24–28): Sonraki sözcüğü tahmin eden model **üreticidir** ve şaşkınlıkla (*perplexity*) ölçülür. CBOW ve skip-gram dolaylı ölçülür: **iç** görevler (benzerlik, benzeşim: erkek–kral = kadın–?), **dış** görevler (sonraki görevdeki başarım).

**Kaynaktan fark:** 24. sayfadaki çapraz entropi eşitliğinin sağ yanında eksi işareti yoktur. Doğrusu $-\mathbb E\log p_\theta(x_{\le T})=-\mathbb E\sum_t\log p_\theta(x_t\mid x_{<t})$. Şaşkınlık da belirteç başına ortalamanın üstelidir.

### Dil modelleri: RNN'den Transformer'a {#rnn-transformer}

RNN dil modeli değişken uzunluğu kaldırır, ama koşut değildir ve uzun bağımlılıkta zorlanır (s. 29–31). Ölçekli nokta çarpımı dikkatinin bir özelliği (s. 32):

- **Sorguların** sırası değişirse çıktı aynı biçimde değişir: **eşdeğişir**.
- **Anahtar–değer çiftleri** birlikte karıştırılırsa çıktı değişmez: **değişmez**.

Bu yüzden konum kodlaması gerekir.

### BERT {#bert}

Amaç hem derin hem **çift yönlü** bağlamdır (s. 34):

| Model | Derin mi? | Yön |
| --- | --- | --- |
| ELMo | Hayır | Çift yönlü (iki ayrı LSTM) |
| GPT | Evet | Tek yönlü |
| **BERT** | Evet | **Çift yönlü** |

Mimari Transformer **kodlayıcısıdır**. Girdi = WordPiece belirteci + konum + segment gömmesi; `[CLS]` ve `[SEP]` özel belirteçleri vardır (s. 36–39). İki ön görev:

- **Maskeli dil modeli** (MLM, s. 41): Belirteçlerin %15'i gizlenir, iki yandaki bağlamdan tahmin edilir: "I love to eat peanut ___ and jam."
- **Sonraki tümce tahmini** (NSP, s. 42): B tümcesi %50 gerçekten A'nın devamı, %50 rastgele. `[CLS]` vektörüyle karar verilir; girdinin tamamını özetlemeyi öğretir.

**İnce ayar** (s. 43–44): Üste tek katman eklenir, ağın tamamı az etiketle eğitilir. Ön eğitim günler, ince ayar birkaç saat sürer.

::: tip Alıştırma 2 — Soru
BERT neden maskeleme kullanır? Çift yönlü bir modeli "sonraki sözcüğü tahmin et" ile eğitmek neden çalışmaz?
:::

::: details Alıştırma 2 — Cevap
Maskesiz çift yönlü dikkatte $x_{t+1}$ zaten girdidedir; model cevabı **doğrudan görür**. Maskeleme hedefi girdiden çıkarır, böylece iki yandaki bağlam sızıntısız kullanılır. Bedeli: BERT doğrudan metin üretmeye uygun değildir.
:::

## Görüde öz denetimli öğrenme {#goru}

### Bağlam tahmini: göreli konum {#goreli-konum}

Doersch ve diğerleri (2015, s. 46–54): Aynı görüntüden iki yama alınır, ikincinin birinciye göre **8 konumdan** hangisinde olduğu tahmin edilir. Ağırlıkları paylaşan iki CNN (**Siyam ağı**) kullanılır. Kediyi kulağından ve patisinden tanımayı gerektirir. Öznitelik uzayındaki en yakın komşular gözetimli AlexNet'inkine yakındır.

### Yapboz {#yapboz}

**Yapboz** (Noroozi ve Favaro 2016, s. 55–56): Karıştırılmış 9 yamanın permütasyonu tahmin edilir. Ortak sorun: Yalnızca **yamalarla** çalışırlar, görüntünün tamamıyla değil.

### Görüntü tamamlama {#tamamlama}

*Context Encoders* (s. 57–64): Görüntünün bir bölgesi silinir, kalanından tahmin edilir. Word2vec'e en doğrudan benzetmedir ama daha zordur: pikselde anlamlı kayıp tanımlamak ve silinecek bölgeyi seçmek güçtür.

- Yalnız L2 kaybı: bulanık görüntü, **gösterim için en iyi**.
- L2 + çekişmeli kayıp: güzel görüntü.
- Silinen bölge: sabit orta kare kötü geneller, rastgele kareler biraz iyi, rastgele **siluet** en iyisi. Görev çözülebilir ama **çok kolay olmamalıdır**.

### Döndürme {#dondurme}

(s. 65–67) Görüntü 0°, 90°, 180° veya 270° döndürülür, açı tahmin edilir. Döndürme **küresel** bir dönüşümdür, CNN yerel ipucuyla hile yapamaz. 90°'nin katları ara değer izi de bırakmaz. Nesnenin olağan duruşunu bilmeyi gerektirir.

### Renklendirme ve bölünmüş beyin otokodlayıcısı {#renklendirme}

(s. 68–73) Gri görüntüden renk tahmini, nesneyi tanımayı gerektirir (çim yeşil, gökyüzü mavi). **Split-brain autoencoder:** Kanallar ikiye ayrılır; $F_1$ gri → renk, $F_2$ renk → gri tahmin eder. İki ağın öznitelikleri **birleştirilir**. Böylece gösterim girdinin bütün kanallarını kapsar.

::: tip Alıştırma 3 — Soru
Aşağıdaki verilerde döndürme ön görevi neden kötü seçimdir: (a) uydu görüntüsü, (b) mikroskop görüntüsü? Yerine ne önerirsin?
:::

::: details Alıştırma 3 — Cevap
Bu görüntülerin **doğal bir "yukarısı" yoktur**; açı görüntüden belirlenemez ve görev çözülemez. Maskeleme/tamamlama, renklendirme veya döndürmeyi **artırma** olarak kullanan karşıtsal öğrenme daha uygundur.
:::

::: tip Alıştırma 4 — Soru
Görüde maskeli tahmin dildekinden neden daha zor olmuştur?
:::

::: details Alıştırma 4 — Cevap
- Sözcük ayrıktır, softmax ile doğal bir kayıp vardır. Piksel süreklidir, L2 olası çözümleri ortalar.
- Dil yoğun anlam taşır. Görüntüde komşu pikseller **çok fazla bilgi yineler**, eksik küçük bölge ara değerle doldurulabilir.

Çözüm, [MAE'deki](./12b-karsitsal-ogrenme-mae-ve-clip.md#mae) gibi çok büyük oranda (%75) maskelemektir.
:::

## Özet {#ozet}

- Öz denetim: etiketi verinin kendisinden üret, ön görevde eğit, kodlayıcıyı aktar.
- Dil: word2vec → ELMo → GPT (tek yön) → BERT (MLM + NSP, çift yön).
- Görü: göreli konum, yapboz, tamamlama, döndürme, renklendirme.
- İyi ön görev çözülebilir, zor ve kestirmesizdir.
- Ön görevler göreve özgü kalabilir; karşıtsal öğrenme daha genel bir ölçüt getirir.

## Kaynaklar

- `lec12-self-supervised-learning.pdf`, s. 4–73. PDF bu depoda bulunmaz. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 15](https://www.deeplearningbook.org/contents/representation.html).
- Jacob Devlin ve diğerleri, [*BERT*](https://arxiv.org/abs/1810.04805), 2019. Spyros Gidaris ve diğerleri, [*Unsupervised Representation Learning by Predicting Image Rotations*](https://arxiv.org/abs/1803.07728), 2018.

## İlgili konular

- [Karşıtsal öğrenme, MAE ve CLIP](./12b-karsitsal-ogrenme-mae-ve-clip.md)
- [Word2vec](./03c-word2vec.md)
- [CMP711: Çift yönlü kodlayıcılar ve BERT](../cmp711/11-cift-yonlu-kodlayicilar-ve-bert.md)
- [CMP711: Word2vec ve gömmeler](../cmp711/07b-word2vec-ve-gommeler.md)
- [CMP784 ders dizini](./index.md)
