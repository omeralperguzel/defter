# Evrişim katmanı

Bu sayfa `lec5-convnets.pdf` sunumunun 5–57. sayfalarını aynı sırayla anlatır. Devamı [CNN mimarileri](./05b-cnn-mimarileri.md) sayfasındadır.

## Evrişimli ağların kısa tarihi {#koken}

- Hubel ve Wiesel (1959), görme korteksinde belirli yönlere duyarlı hücreler buldu (s. 6).
- **Neocognitron** (Fukushima, 1980): basit hücreler süzgeç, karmaşık hücreler havuzlama görevi görür. Henüz geri yayılımla eğitilmiyordu (s. 13).
- **LeNet-5** (LeCun ve diğerleri, 1998): geri yayılımla eğitilen CNN (s. 14).
- **AlexNet** (Krizhevsky ve diğerleri, 2012): ImageNet başarısı (s. 15).

**Evrişimli sinir ağı** (*convolutional neural network*, CNN) üç fikre dayanır (s. 12):

| Fikir | Anlamı | Kazanç |
| --- | --- | --- |
| **Yerellik** | Nöron yalnızca küçük bir bölgeye bakar | Az bağlantı |
| **Ağırlık paylaşımı** | Aynı süzgeç her konumda kullanılır | Az parametre, **ötelemeye eşdeğişirlik** |
| **Hiyerarşi** | Üst katman alttaki örüntüleri birleştirir | Kenar → parça → nesne |

::: tip Alıştırma 1 — Soru
Evrişim ötelemeye **değişmez** (*invariant*) mi, **eşdeğişir** (*equivariant*) mi?
:::

::: details Alıştırma 1 — Cevap
**Eşdeğişirdir:** girdi kayınca çıktı haritası da aynı miktarda kayar, $f(T(x))=T(f(x))$. Değişmezlik $f(T(x))=f(x)$ demektir; havuzlama küçük kaymalar için bunu **yaklaşık** sağlar, bütün haritanın ortalamasını almak (global havuzlama) daha güçlü biçimde sağlar. Slaytlar "öteleme değişmezliği" der (s. 12, 19), kastedilen süzgecin her yerde aynı davranmasıdır.
:::

## Evrişim katmanı {#evrisim}

Veri **3 boyutlu tensördür**: $H\times W$ uzam konumu, her birinde $C$ kanal (s. 18). Süzgeç uzamda küçüktür ama girdinin **bütün kanallarını** kapsar (s. 19). Her konumda nokta çarpımı alınır (s. 20–24):

$$
y_{i,j,k}=b_k+\sum_{u=1}^{K}\sum_{v=1}^{K}\sum_{c=1}^{C_\text{in}}W_{k,c,u,v}\;x_{i+u,\,j+v,\,c}
$$

$5\times5\times3$ süzgeç, $32\times32\times3$ girdide her adımda 75 boyutlu nokta çarpımı ve bir yanlılık hesaplar. Bir süzgeç bir **aktivasyon haritası** (*activation map*) üretir. 6 süzgeç 6 harita, yani $28\times28\times6$ çıktı verir.

![Üçe üç süzgecin beşe beş girdi üzerinde kaydırılması](./gorseller/05-01-evrisim.svg)

Matematikteki evrişim süzgeci ters çevirir. Derin öğrenmede kullanılan işlem aslında **çapraz ilintidir** (*cross-correlation*). Süzgeç öğrenildiği için fark önemsizdir.

### Uzam boyutları, parametre ve işlem sayısı {#boyut}

Üç üst parametre vardır (s. 25): **derinlik** (süzgeç sayısı), **adım** (*stride*, $S$), **dolgu** (*padding*, $P$).

$$
H_\text{out}=\left\lfloor\frac{H+2P-K}{S}\right\rfloor+1
$$

| Büyüklük | Formül |
| --- | --- |
| Parametre | $(K^2C_\text{in}+1)\,C_\text{out}$ |
| İşlem (çarp-topla) | $K^2C_\text{in}\,C_\text{out}\,H_\text{out}W_\text{out}$ |
| Aktivasyon sayısı | $H_\text{out}W_\text{out}C_\text{out}$ |

$S=1$ iken $P=\frac{K-1}2$ boyutu korur.

::: tip Örnek 1 — Soru
26–34. sayfalardaki canlandırmada $5\times5\times3$ girdi 1 dolguyla $7\times7\times3$ olur. Süzgeç $3\times3\times3$, adım 2, süzgeç sayısı 2. Çıktı boyutu ve parametre sayısı nedir?
:::

::: info Örnek 1 — Cevap
$H_\text{out}=\frac{5+2-3}2+1=3$, çıktı $\mathbf{3\times3\times2}$. Parametre: $(27+1)\cdot2=\mathbf{56}$.
:::

::: tip Alıştırma 2 — Soru
$32\times32\times3$ girdi, 10 tane $5\times5$ süzgeç, $S=1$, $P=2$. Çıktı boyutu, parametre ve işlem sayısını bul. Aynı girdi ve çıktı boyutu arasında tam bağlı katman kaç ağırlık isterdi?
:::

::: details Alıştırma 2 — Cevap
- Çıktı: $\frac{32+4-5}1+1=32$, yani $\mathbf{32\times32\times10}$.
- Parametre: $(25\cdot3+1)\cdot10=\mathbf{760}$.
- İşlem: $75\cdot10\,240=\mathbf{768\,000}$ çarp-topla.
- Tam bağlı: $3072\cdot10\,240\approx\mathbf{31{,}5}$ **milyon** ağırlık.
:::

### Algı alanı {#algi-alani}

**Algı alanı** (*receptive field*), bir çıktı biriminin girdide gördüğü bölgedir (s. 35–37). Adımı 1 olan $L$ katmanda:

$$
R=1+L(K-1)
$$

Adımlı katmanlar varsa: $R_\ell=R_{\ell-1}+(K_\ell-1)\prod_{i<\ell}S_i$.

Algı alanının dışındaki hiçbir şey birimi etkilemez; küçük algı alanlı birim büyük yapıyı göremez (s. 49). Büyük görüntüde yalnızca küçük süzgeçleri dizmek çok katman ister. Çözüm **alt örneklemedir**: adımlı evrişim veya havuzlama.

::: tip Alıştırma 3 — Soru
$224\times224$ görüntünün tamamını görmek için adımı 1 olan kaç $3\times3$ katman gerekir? Conv3 (S=1) → Havuz2 (S=2) → Conv3 (S=1) dizisinin algı alanı nedir?
:::

::: details Alıştırma 3 — Cevap
$1+2L\ge224$ → $L\ge111{,}5$, yani **112 katman**.

Dizi: $R_1=3$, $R_2=3+1\cdot1=4$, $R_3=4+2\cdot2=\mathbf8$.
:::

### 1×1 evrişim ve öteki türler {#ozel-evrisimler}

**1×1 evrişim** (s. 38): $56\times56\times64$ girdiye 32 tane $1\times1$ süzgeç $56\times56\times32$ verir. Her konumda 64 boyutlu nokta çarpımıdır; uzama bakmaz, **kanalları karıştırır**. Art arda konursa her piksele aynı MLP'yi uygular. En çok kanal sayısını azaltmak için kullanılır.

| Tür (s. 39) | Girdi | Ağırlık |
| --- | --- | --- |
| 1B | $C_\text{in}\times W$ | $C_\text{out}\times C_\text{in}\times K$ |
| 2B | $C_\text{in}\times H\times W$ | $C_\text{out}\times C_\text{in}\times K\times K$ |
| 3B | $C_\text{in}\times H\times W\times D$ | $C_\text{out}\times C_\text{in}\times K\times K\times K$ |

## Evrişimli ağı kurmak {#dizmek}

Temel şablon: evrişim → ReLU, tekrar tekrar (s. 40–42). $32\times32\times3\to28\times28\times6\to24\times24\times10$ gibi, dolgusuz $5\times5$ süzgeç her katmanda 4 piksel yer. Araya doğrusal olmayan fonksiyon konmazsa iki evrişim tek evrişime iner. Katmanlar yükseldikçe öğrenilen süzgeçler kenardan nesne parçasına doğru soyutlaşır (s. 43–44).

### Havuzlama katmanı {#havuzlama}

**Havuzlama** (*pooling*, s. 45): Her haritaya ayrı uygulanır, boyutu küçültür, **parametresi yoktur**.

::: tip Örnek 2 — Soru
Aşağıdaki haritaya adımı 2 olan $2\times2$ en büyük havuzlama uygula. Ortalama havuzlama ne verir?

| | | | |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 4 |
| 5 | 6 | 7 | 8 |
| 3 | 2 | 1 | 0 |
| 1 | 2 | 3 | 4 |
:::

::: info Örnek 2 — Cevap
En büyük: $\begin{pmatrix}6&8\\3&4\end{pmatrix}$. Ortalama: $\begin{pmatrix}3{,}25&5{,}25\\2&2\end{pmatrix}$.
:::

### Tam bağlı katman {#tam-bagli}

**Tam bağlı katman** (s. 46) sonda bütün haritaya bakar ve sınıf puanlarını üretir.

## Tasarım ilkeleri {#tasarim-ilkeleri}

1. **Dar boğazdan kaçın** (s. 48). Yukarı çıkıldıkça $H\times W$ azalır, $C$ artar. $H\times W\times C$ hacmi **yavaş** küçültülmeli, yoksa bilgi birden yitirilir. Algı alanı da yeterli olmalıdır (s. 49).
2. **Büyük süzgeç yerine küçük süzgeç zinciri** (s. 50). Aynı algı alanı, daha az parametre, daha çok doğrusal olmayan adım.
3. **Kanal sayısını dizginle** (s. 51). İşlem de parametre de $C_\text{in}\times C_\text{out}$ ile orantılıdır. ResNet-101'in VGG-16 ile benzer hızda olması kanal sayısının azlığındandır (s. 50).
4. **Gruplu süzgeç kullan** (s. 52–54). Süzgeç matrisi blok köşegen olur, işlem grup sayısı kadar azalır.
5. **Düşük mertebeli ayrıştırma** (s. 55). $3\times3$ süzgeç $3\times1$ ve $1\times3$'e, ya da gruplu $3\times3$ ve $1\times1$'e bölünür. Gruplamadan sonra bilgiyi **karıştırmak** gerekir; bunu $1\times1$ yapar.
6. **Genişletilmiş evrişim** (*dilated convolution*, s. 56). Süzgeç elemanlarının arasına sıfır konur. Parametre artmadan, **çözünürlük yitirilmeden** algı alanı üstel büyür.

Genişletme $d$ iken etkin süzgeç boyu $K+(K-1)(d-1)$'dir.

::: tip Alıştırma 4 — Soru
$C$ kanal girip $C$ kanal çıkarken bir $7\times7$ evrişim ile üç $3\times3$ evrişimin parametrelerini karşılaştır. Genişletmesi 1, 2, 4 olan üç $3\times3$ katmanın algı alanı nedir?
:::

::: details Alıştırma 4 — Cevap
- $7\times7$: $49C^2$. Üç $3\times3$: $27C^2$. Algı alanı ikisinde de 7'dir, zincir yaklaşık **%45 daha az** parametre ister ve araya iki doğrusal olmayan adım ekler.
- Her katman $(K-1)d$ ekler: $1+2+4+8=\mathbf{15}$. Genişletmesiz üç katman yalnızca 7 görürdü.
:::

## Özet {#ozet}

- CNN = yerellik + ağırlık paylaşımı + hiyerarşi.
- $H_\text{out}=\lfloor(H+2P-K)/S\rfloor+1$; parametre $(K^2C_\text{in}+1)C_\text{out}$.
- Algı alanı: $1+L(K-1)$; adım ve genişletme hızla büyütür.
- $1\times1$ evrişim kanalları karıştırır ve sayılarını değiştirir.
- Havuzlamanın parametresi yoktur.
- Küçük süzgeç zinciri, az kanal, gruplama ve ayrıştırma maliyeti düşürür.

## Kaynaklar

- `lec5-convnets.pdf`, s. 5–57. PDF bu depoda bulunmaz. Örnekler sunumdan alınmış ve yeniden hesaplanmıştır. Örnek 2'deki ortalama havuzlama ve bütün alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 9](https://www.deeplearningbook.org/contents/convnets.html).

## İlgili konular

- [CNN mimarileri](./05b-cnn-mimarileri.md)
- [CNN görselleştirme](./06a-cnn-gorsellestirme.md)
- [Algılayıcı ve çok katmanlı ağlar](./03a-algilayici-ve-mlp.md)
- [CMP784 ders dizini](./index.md)
