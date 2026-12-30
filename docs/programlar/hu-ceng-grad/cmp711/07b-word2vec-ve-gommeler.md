# Word2vec ve gömmeler

Bu sayfa `lec07-VectorSemantics_Word2vec.pdf` sunumunun 49–81. sayfalarını aynı sırayla anlatır. Öncesi [Sözcük anlamı ve sayım vektörleri](./07a-sozcuk-anlami-ve-sayim-vektorleri.md) sayfasındadır.

## Seyrek ve yoğun vektörler {#seyrek-ve-yogun}

| | Seyrek (tf-idf, PPMI) | Yoğun (word2vec) |
| --- | --- | --- |
| Uzunluk | $\lvert V\rvert$, yaklaşık 50.000 | 50–1000 |
| Değerler | Çoğu 0, negatif yok | Çoğu sıfırdan farklı, negatif olabilir |
| Boyutun anlamı | Belirli bir sözcük | Yorumlanması zor |

Yoğun vektörler uygulamada daha iyi çalışır (s. 50–51): Öğrenilecek ağırlık azdır, daha iyi genellerler ve eş anlamlıları daha iyi yakalarlar. Seyrek gösterimde `car` ile `automobile` ayrı boyutlardır, bu yüzden birinin komşusu ile ötekinin komşusu benzer görünmez.

## Word2vec {#word2vec}

**Word2vec** (Mikolov vd., 2013) **durağan** (*static*) gömmeler öğrenir: Her sözcüğün tek bir vektörü vardır. BERT gibi **bağlamsal** gömmelerde ise vektör bağlama göre değişir (s. 52). fastText ve GloVe diğer yaygın durağan gömmelerdir.

**Temel düşünce:** Sayma, **tahmin et**. "`w` sözcüğü `apricot` yakınında geçer mi?" ikili sorusu için bir sınıflandırıcı eğitilir. Görevin kendisi önemli değildir, öğrenilen **ağırlıklar** gömme olarak alınır (s. 53).

Metinde yan yana geçen sözcükler doğru cevap sayılır. Elle etiketleme gerekmez: **kendi kendine gözetim** (*self-supervision*).

## Skip-gram ve negatif örnekleme {#skip-gram}

**SGNS** (*skip-gram with negative sampling*) dört adımdır (s. 54):

1. Hedef sözcük ile komşu bağlam sözcüğünü **pozitif örnek** say.
2. Sözlükten rastgele sözcükler çekip **negatif örnek** oluştur.
3. İki durumu ayıran bir [lojistik regresyon](./06-lojistik-regresyon.md) eğit.
4. Ağırlıkları gömme olarak kullan.

### Sınıflandırıcı {#siniflandirici}

$(w,c)$ çifti için $c$'nin gerçek bağlam sözcüğü olma olasılığı istenir. Benzerlik nokta çarpımıyla ölçülür, sigmoid onu olasılığa çevirir (s. 56–58):

$$
P(+\mid w,c)=\sigma(c\cdot w)=\frac{1}{1+e^{-c\cdot w}},\qquad P(-\mid w,c)=\sigma(-c\cdot w)
$$

Penceredeki $L$ bağlam sözcüğü bağımsız varsayılır (s. 59):

$$
\log P(+\mid w,c_{1:L})=\sum_{i=1}^{L}\log\sigma(c_i\cdot w)
$$

Model her sözcük için **iki** gömme öğrenir: hedef matrisi $W$ ve bağlam matrisi $C$ (s. 61).

::: tip Alıştırma 1 — Soru
Sözlük 50.000 sözcük, gömme boyutu 300. Skip-gram kaç parametre öğrenir?
:::

::: details Alıştırma 1 — Cevap
$2\cdot50.000\cdot300=\mathbf{30.000.000}$. Sunumun 66. sayfasındaki $300\cdot V$ ifadesi tek matrisi sayar, $W$ ve $C$ birlikte iki katıdır.
:::

### Eğitim verisi {#egitim-verisi}

::: tip Örnek 1 — Soru
"… lemon, a **tablespoon of apricot jam a** pinch …" tümcesinde hedef `apricot`, pencere ±2, $k=2$. Eğitim verisini çıkar (s. 62–64).
:::

::: info Örnek 1 — Cevap
| Pozitif (+) | Negatif (−) |
| --- | --- |
| apricot, tablespoon | apricot, aardvark · apricot, puddle |
| apricot, of | apricot, where · apricot, coaxial |
| apricot, jam | apricot, twelve · apricot, hello |
| apricot, a | apricot, dear · apricot, forever |

4 pozitif çift, her biri için 2 gürültü sözcüğü: 8 negatif çift. Gürültü sözcüğü, hedef dışında rastgele bir sözcüktür. Negatiflerin pozitiflerle bu eşleştirmesi gösterim amaçlıdır.
:::

Gürültü sözcükleri $P_\alpha(w)=\text{count}(w)^\alpha/\sum\text{count}(w')^\alpha$ dağılımından, $\alpha=0{,}75$ ile çekilir. Bu, nadir sözcüklere biraz daha fazla şans verir: 0,99 ve 0,01 yerine 0,97 ve 0,03 (s. 65). [PPMI'deki](./07a-sozcuk-anlami-ve-sayim-vektorleri.md#ppmi-alfa) düzeltmenin aynısıdır.

::: tip Alıştırma 2 — Soru
"kedi bahçede sessizce uyudu" cümlesinde ±1 pencereyle, her sözcük sırayla hedef olunca kaç pozitif çift çıkar? $k=5$ ise kaç negatif çift gerekir?
:::

::: details Alıştırma 2 — Cevap
Uçtaki 2 sözcüğün 1'er, ortadaki 2 sözcüğün 2'şer komşusu vardır: $2\cdot1+2\cdot2=\mathbf6$ pozitif, $6\cdot5=\mathbf{30}$ negatif çift.
:::

### Amaç ve kayıp {#kayip}

Pozitif çiftlerin benzerliği artırılır, negatiflerinki azaltılır (s. 66–67). Bir pozitif çift ve $k$ gürültü sözcüğü için kayıp (s. 68):

$$
L=-\left[\log\sigma(c_{pos}\cdot w)+\sum_{i=1}^{k}\log\sigma(-c_{neg_i}\cdot w)\right]
$$

![apricot vektörünün jam vektörüne yaklaşması, matrix ve Tolstoy vektörlerinden uzaklaşması](./gorseller/07-04-skip-gram-adimi.svg)

**Türevler** (s. 71):

$$
\frac{\partial L}{\partial c_{pos}}=[\sigma(c_{pos}\cdot w)-1]\,w,\qquad\frac{\partial L}{\partial c_{neg}}=[\sigma(c_{neg}\cdot w)]\,w
$$

$$
\frac{\partial L}{\partial w}=[\sigma(c_{pos}\cdot w)-1]\,c_{pos}+\sum_{i=1}^{k}[\sigma(c_{neg_i}\cdot w)]\,c_{neg_i}
$$

Güncelleme olağan gradyan inişidir: $\theta^{t+1}=\theta^t-\eta\,\partial L/\partial\theta$ (s. 72). Yine (tahmin − gerçek) × girdi biçimindedir: Pozitifin etiketi 1, negatifinki 0'dır.

::: tip Alıştırma 3 — Soru
$w=[1;0]$, $c_{pos}=[0{,}5;\,0{,}5]$, $c_{neg}=[1;-1]$, $k=1$, $\eta=0{,}5$. Kaybı ve bir adım sonraki üç vektörü hesapla.
:::

::: details Alıştırma 3 — Cevap
$c_{pos}\cdot w=0{,}5$, $\sigma=0{,}622$. $c_{neg}\cdot w=1$, $\sigma=0{,}731$.

**Kayıp:** $-\log(0{,}622)-\log(1-0{,}731)$ $=0{,}474+1{,}313$ $\approx\mathbf{1{,}787}$

- $c_{pos}$ $=[0{,}5;0{,}5]$ ${}-0{,}5(-0{,}378)[1;0]$ $=[\mathbf{0{,}689};\,\mathbf{0{,}5}]$
- $c_{neg}$ $=[1;-1]-0{,}5(0{,}731)[1;0]$ $=[\mathbf{0{,}634};\,\mathbf{-1}]$
- $w$ $=[1;0]$ ${}-0{,}5\cdot(-0{,}378)[0{,}5;0{,}5]$ ${}-0{,}5\cdot0{,}731[1;-1]$ $=[\mathbf{0{,}729};\,\mathbf{0{,}460}]$

Üç güncelleme de **eski** değerleri kullanır. Yeni çarpımlar: $c_{pos}\cdot w\approx0{,}732$ (arttı), $c_{neg}\cdot w\approx0{,}002$ (azaldı).
:::

## Gömmelerin anlamsal özellikleri {#anlamsal-ozellikler}

### Pencere boyu {#pencere-boyu}

| Pencere | En yakın sözcükler | `Hogwarts` için |
| --- | --- | --- |
| Kısa (±2) | Aynı türden, **benzer** sözcükler | Başka kurgusal okullar: Sunnydale, Evernight |
| Uzun (±5) | Konuca **ilişkili** sözcükler | Dumbledore, Malfoy, half-blood |

Kaynak: s. 74.

### Benzeşim {#benzesim}

Vektör farkları ilişkileri yakalayabilir (s. 75–76):

- king − man + woman ≈ queen
- Paris − France + Italy ≈ Rome

![man, woman, king ve queen vektörlerinin oluşturduğu paralelkenar](./gorseller/07-05-analoji-paralelkenari.svg)

Aynı düzenlilik karşılaştırma ve üstünlük biçimlerinde de görülür: `slow`, `slower`, `slowest` (s. 77).

::: tip Alıştırma 4 — Soru
man = [1; 1], woman = [1; 3], king = [5; 1,2] ve adaylar queen = [5; 3], prince = [4,5; 1], apple = [0; 4]. "man : king :: woman : ?" sorusunu Öklid uzaklığıyla çöz.
:::

::: details Alıştırma 4 — Cevap
king − man + woman = [5; 3,2].

Uzaklıklar: queen 0,2; prince $\sqrt{0{,}25+4{,}84}\approx2{,}26$; apple $\sqrt{25+0{,}64}\approx5{,}06$. Cevap **queen**.
:::

### Tarihsel anlam değişimi {#tarihsel-anlam}

Farklı dönemlerin metinleriyle ayrı gömmeler eğitilirse anlam kayması izlenir (s. 78). `broadcast` 1850'lerde tohum saçmaya, 1990'larda radyo ve televizyona yakındır. `awful` ise "saygı uyandıran" anlamından "berbat" anlamına kaymıştır.

### Değerlendirme {#degerlendirme}

Gömmeler insan puanlarıyla karşılaştırılır (s. 79): WordSim-353, SimLex-999, bağlamlı SCWS ve TOEFL eş anlamlı soruları.

::: tip Alıştırma 5 — Soru
TOEFL sorusu: "*Levied* sözcüğüne en yakın anlamlı hangisidir: imposed, believed, requested, correlated?" Bir gömme modeli bunu nasıl cevaplar?
:::

::: details Alıştırma 5 — Cevap
$\cos(\text{levied},x)$ dört seçenek için hesaplanır, en yüksek olan seçilir. Doğru cevap **imposed** (vergi vb. koymak).
:::

## Özet {#ozet}

- Yoğun vektörler kısa ve geneldir. Word2vec onları sayarak değil **tahmin ederek** öğrenir.
- SGNS: Gerçek komşu mu, gürültü mü? Lojistik regresyonun ağırlıkları gömmedir.
- Bir adım, hedefi gerçek komşusuna yaklaştırır, $k$ gürültü sözcüğünden uzaklaştırır.
- Her sözcüğün iki vektörü vardır: hedef ($W$) ve bağlam ($C$).
- Kısa pencere benzerliği, uzun pencere ilişkililiği öne çıkarır.
- Durağan gömmede çok anlamlı sözcüğün bütün anlamları tek vektörde karışır.

## Kaynaklar

- `lec07-VectorSemantics_Word2vec.pdf`, s. 49–81. PDF bu depoda bulunmaz. Örnek 1 ve Alıştırma 5'in sorusu sunumdandır, diğer alıştırmalar bu not için yazılmıştır ve vektörleri kurgusaldır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 5](https://web.stanford.edu/~jurafsky/slp3/5.pdf), s. 10–22.

## İlgili konular

- [Sözcük anlamı ve sayım vektörleri](./07a-sozcuk-anlami-ve-sayim-vektorleri.md)
- [Lojistik regresyon](./06-lojistik-regresyon.md)
- [CMP711 ders dizini](./index.md)
