# Word2vec

Bu sayfa `lec3-mlp.pdf` sunumunun 141–165. sayfalarını aynı sırayla anlatır. Öncesi [Otomatik türev ve geri yayılım](./03b-otomatik-turev-ve-geri-yayilim.md) sayfasındadır.

Sunum word2vec'i "sığ ama çok güçlü" diye tanıtır: Gizli katmanı doğrusal olan küçük bir ağ, sözcüklerin anlamını taşıyan vektörler öğrenir.

## Simgeden dağıtık gösterime {#one-hot}

**One-hot** gösterimde sözcük, sözlük boyunda bir vektördür: kendi yerinde 1, kalanında 0 (s. 142–143).

- Boyut sözlükle büyür: 20 bin ile 13 milyon arası.
- Her iki farklı sözcük birbirine **diktir**: $\text{motel}^\top\text{hotel}=0$. Benzerlik bilgisi yoktur.

**Dağılımsal varsayım** (*distributional hypothesis*): Bir sözcüğün anlamı, geçtiği bağlamlarla yaklaşık belirlenir. Firth'in sözüyle "bir sözcüğü, yanındakilerden tanırsın" (s. 144–145). "Ağacın arkasında uyuyan küçük, tüylü bir *wampimuk* bulduk" cümlesi, hiç duymadığımız sözcüğün hayvan olduğunu sezdirir.

## Birlikte geçme matrisi {#birlikte-gecme}

Bir pencere içinde yan yana geçen sözcükler sayılır (s. 147).

::: tip Örnek 1 — Soru
Derlem: "I like deep learning." "I like NLP." "I enjoy flying." Pencere 1 ve noktalar ayrı belirteçken *I* ve *like* satırlarını yaz.
:::

::: info Örnek 1 — Cevap
| | I | like | enjoy | deep | learning | NLP | flying | . |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **I** | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 0 |
| **like** | 2 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |
:::

Sayım vektörleri sözlükle büyür, çok boyutlu ve seyrektir. Kısa ve yoğun vektör elde etmenin üç yolu vardır (s. 148–149):

1. Matrisin **SVD**'si. Özel bir hâli gizli anlamsal çözümlemedir (*LSA*).
2. **Tahmin temelli** modeller: skip-gram ve CBOW.
3. Brown kümeleme.

## Tahmin temelli modeller {#tahmin}

Saymak yerine **komşu sözcüğü tahmin eden** bir ağ eğitilir; gömmeler bunun yan ürünüdür (s. 150–152). SVD'den hızlıdır ve hazır gömmeleri paylaşılmıştır.

| | CBOW | Skip-gram |
| --- | --- | --- |
| Girdi | Bağlam sözcükleri | Ortadaki sözcük |
| Tahmin | Ortadaki sözcük | Bağlam sözcükleri |

![CBOW ve skip-gram yönleri](./gorseller/03-03-cbow-skipgram.svg)

### Skip-gram {#skip-gram}

Her konumda, $m$ genişliğindeki pencerede bağlam sözcüklerinin log olasılığı en büyütülür (s. 153):

$$
J(\theta)=\frac1T\sum_{t=1}^T\;\sum_{\substack{-m\le j\le m\\j\ne0}}\log p(w_{t+j}\mid w_t)
$$

Olasılık, nokta çarpımlarının softmax'idir (s. 154–156):

$$
p(o\mid c)=\frac{\exp(u_o^\top v_c)}{\sum_{w=1}^{W}\exp(u_w^\top v_c)}
$$

Her sözcüğün **iki vektörü** vardır: $v$ ortadayken, $u$ bağlamdayken kullanılır. Sonunda yalnız $v$ alınabilir, ikisi toplanabilir veya uç uca eklenebilir. Bu, girdisi de öğrenilen bir lojistik regresyondur.

Öğrenme boyunca sözcüğün vektörü komşularınınkine yaklaşır, ötekilerden uzaklaşır (s. 157).

::: tip Alıştırma 1 — Soru
Neden sözcük başına tek vektör yerine iki vektör kullanılır?
:::

::: details Alıştırma 1 — Cevap
Bir sözcük nadiren **kendi** bağlamında geçer, yani $p(w\mid w)$ küçük olmalıdır. Tek vektörle $v_w^\top v_w=\lVert v_w\rVert^2$ kaçınılmaz olarak büyük çıkar. İki vektör bu çelişkiyi kaldırır ve eniyilemeyi kolaylaştırır.
:::

## Negatif örnekleme {#negatif-ornekleme}

Softmax'in paydası **bütün sözlüğü** dolaşır, her adımda pahalıdır. Çözüm, birkaç rastgele "gürültü" sözcüğü örneklemektir (s. 159). Çok sınıflı problem, "gerçek komşu mu, gürültü mü?" diyen **ikili** sınıflandırmaya döner (s. 160–161):

$$
\log\sigma(c\cdot w)+\sum_{i=1}^k\mathbb E_{w_i\sim p(w)}\big[\log\sigma(-w_i\cdot w)\big]
$$

Bu ifade **en büyütülür**: Gerçek bağlamla çarpım yüksek, gürültüyle düşük olmalıdır.

Örnek: `lemon, a [tablespoon of apricot preserves or] jam`. Hedef *apricot*, bağlamlar *tablespoon, of, preserves, or*. $k=2$ için 8 gürültü sözcüğü: *cement, metaphysical, dear, …*

**Kaynaktan fark:** Slayt 160'ta sigmoid $\frac1{1+e^{x}}$ yazar. Doğrusu $\sigma(x)=\frac1{1+e^{-x}}$'tir, yoksa yüksek çarpım düşük olasılık verirdi.

::: tip Örnek 2 — Soru
$c\cdot w=2$, iki gürültü sözcüğüyle çarpımlar $-1$ ve $0{,}5$. Negatif örnekleme **kaybını** bul.
:::

::: info Örnek 2 — Cevap
Kayıp, ifadenin eksi işaretlisidir:

$$
-\log\sigma(2)-\log\sigma(1)-\log\sigma(-0{,}5)=0{,}127+0{,}313+0{,}974=\mathbf{1{,}414}
$$

En büyük pay, çarpımı pozitif olan ikinci gürültü sözcüğünündür. Güncelleme en çok onu iter.
:::

::: tip Alıştırma 2 — Soru
Kaybın $w$'ye göre gradyanını yaz ve her terimi yorumla.
:::

::: details Alıştırma 2 — Cevap
$$
\frac{\partial L}{\partial w}=\big(\sigma(c\cdot w)-1\big)c+\sum_{i=1}^k\sigma(w_i\cdot w)\,w_i
$$

İlk katsayı negatiftir: Gradyan inişi $w$'yi $c$'ye **yaklaştırır**. Ötekiler pozitiftir: $w$'yi gürültüden **uzaklaştırır**. Model doğruysa katsayılar sıfıra yaklaşır.
:::

### Seyrek güncelleme {#seyrek-guncelleme}

Bir pencerede az sayıda sözcük geçtiğinden gradyan çok **seyrektir**. Yalnız görünen sözcüklerin satırları güncellenir. Milyonlarca vektörde ve dağıtık eğitimde büyük kazançtır (s. 162–163).

## Gömmeler neyi yakalar? {#anlam}

- **Anlam benzerliği:** *frog* için en yakınlar *frogs, toad, litoria, leptodactylidae, rana, lizard* (s. 164).
- **İlişki:** Vektör farkları anlam taşır (s. 165):

$$
v(\text{king})-v(\text{man})+v(\text{woman})\approx v(\text{queen}),\qquad v(\text{Paris})-v(\text{France})+v(\text{Italy})\approx v(\text{Rome})
$$

::: tip Alıştırma 3 — Soru
Word2vec'te *bank* sözcüğünün "banka" ve "kıyı" anlamları nasıl gösterilir? Hangi mimari bunu çözer?
:::

::: details Alıştırma 3 — Cevap
Tip başına **tek vektör** vardır, iki anlam karışır. [BERT](./12a-oz-denetimli-ogrenme.md) gibi **bağlamsal** modeller vektörü cümleye göre hesaplar.
:::

## Özet {#ozet}

- One-hot vektörler diktir, benzerlik taşımaz.
- Dağılımsal varsayım: anlam ≈ bağlamların dağılımı.
- Skip-gram ortadaki sözcükten bağlamı, CBOW bağlamdan ortadakini tahmin eder.
- Negatif örnekleme, sözlük boyundaki softmax'i $k+1$ ikili sınıflandırmaya indirir.
- Word2vec, etiketsiz veriden denetim üreten ilk yaygın örneklerdendir; [karşıtsal öğrenmenin](./12b-karsitsal-ogrenme-mae-ve-clip.md) de öncüsüdür.

## Kaynaklar

- `lec3-mlp.pdf`, s. 141–165. PDF bu depoda bulunmaz. Örnek 1 sunumdan alınmıştır, Örnek 2 ve alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 12.4](https://www.deeplearningbook.org/contents/applications.html).
- T. Mikolov ve ark., [*Distributed Representations of Words and Phrases and their Compositionality*](https://arxiv.org/abs/1310.4546), 2013.

## İlgili konular

- [Öz-denetimli öğrenme](./12a-oz-denetimli-ogrenme.md)
- [CMP711: Word2vec ve gömmeler](../cmp711/07b-word2vec-ve-gommeler.md)
- [CMP784 ders dizini](./index.md)
