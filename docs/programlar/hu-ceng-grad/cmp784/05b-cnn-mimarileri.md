# CNN mimarileri

Bu sayfa `lec5-convnets.pdf` sunumunun 58–120. sayfalarını aynı sırayla anlatır. Devamı [Aktarımla öğrenme](./05c-aktarimla-ogrenme.md) sayfasındadır.

Mimarilerin öyküsü iki dönemdir: önce **daha büyük ağ daha iyidir** (AlexNet → VGG → ResNet), sonra **aynı başarı daha az işlemle** (gruplu evrişim, MobileNet).

## AlexNet (2012) {#alexnet}

5 evrişim ve 3 tam bağlı katman (s. 60):

| Katman | Süzgeç | Çıktı |
| --- | --- | --- |
| CONV1 | 96 tane $11\times11$, $S=4$, $P=0$ | $55\times55\times96$ |
| POOL1 | $3\times3$, $S=2$ | $27\times27\times96$ |
| CONV2 | 256 tane $5\times5$, $P=2$ | $27\times27\times256$ |
| POOL2 | $3\times3$, $S=2$ | $13\times13\times256$ |
| CONV3, CONV4 | 384 tane $3\times3$, $P=1$ | $13\times13\times384$ |
| CONV5 | 256 tane $3\times3$, $P=1$ | $13\times13\times256$ |
| POOL3 | $3\times3$, $S=2$ | $6\times6\times256$ |
| FC6, FC7, FC8 | | 4096, 4096, 1000 |

Yenilikleri: ReLU, yoğun veri artırma, 0,5 seyreltme, momentumlu SGD. 7 ağın topluluğu hatayı %18,2'den %15,4'e indirdi.

Üç genelleme (s. 61): **Bellek** ilk evrişim katmanlarında, **parametre** tam bağlı katmanlarda, **işlem** evrişim katmanlarında yoğunlaşır.

::: tip Alıştırma 1 — Soru
CONV1'in çıktı boyutunu doğrula (girdi $227\times227\times3$). CONV1 ile FC6'nın ağırlık sayılarını karşılaştır.
:::

::: details Alıştırma 1 — Cevap
$\frac{227-11}4+1=\mathbf{55}$. CONV1: $11\cdot11\cdot3\cdot96=\mathbf{34\,848}$. FC6: $6\cdot6\cdot256\cdot4096=\mathbf{37{,}7}$ **milyon**. Tablodaki ağın 62,4 milyon ağırlığının yaklaşık %94'ü üç tam bağlı katmandadır.
:::

## ZFNet (2013) {#zfnet}

**ZFNet** (s. 63), AlexNet'in ayarlanmış hâli. CONV1 $7\times7$ ve $S=2$ olur, sonraki katmanlar genişler. İlk katmanda daha az ayrıntı yitirilir.

## VGG (2014) {#vgg}

Düzenli tasarım kuralları (s. 66–68):

- Bütün evrişimler $3\times3$, $S=1$, $P=1$.
- Bütün havuzlamalar $2\times2$, $S=2$.
- Her havuzlamadan sonra kanal sayısı **iki katına** çıkar.

**Neden 3×3?** İki $3\times3$, bir $5\times5$ ile aynı algı alanına sahiptir; parametresi $25C^2$ yerine $18C^2$'dir ve araya bir ReLU daha girer.

**Neden iki katına çıkarma?** Çözünürlük yarılanıp kanal ikiye katlanınca her evrişim **aynı sayıda işlem** yapar:

$$
9\cdot C\cdot C\cdot HW\;=\;9\cdot2C\cdot2C\cdot\tfrac H2\tfrac W2
$$

**Maliyet** (s. 65): VGG-16'nın ağırlık sayısı 138 milyondur. Bunun 123,6 milyonu tam bağlı katmanlarda, tek başına ilki 102,8 milyondur.

**Kaynaktan fark:** Slayt toplam belleği "24M × 4 bayt ≈ 93 MB" verir. Aynı slayttaki satırlar toplanınca **15,2 milyon** aktivasyon, yani yaklaşık **61 MB** (yalnız ileri geçiş) çıkar.

## GoogLeNet (2014) {#googlenet}

Amaç verimliliktir (s. 70–73):

- **Gövde** (*stem*): Başta çözünürlüğü hızla düşürür. VGG'de işlemin çoğu oradaydı.
- **Inception modülü:** $1\times1$, $3\times3$, $5\times5$ evrişim ve havuzlama **koşut** çalışır, çıktılar kanalda birleşir. Pahalı evrişimden önce $1\times1$ **darboğaz** kanalı azaltır.
- **Yardımcı sınıflandırıcılar:** Derin ağda gradyan alt katmanlara ulaşmıyordu, ara noktalara da kayıp eklendi. Yığın normalleştirme gelince gereksiz kaldı.

::: tip Alıştırma 2 — Soru
$28\times28\times256$ girdiden 96 kanallı $5\times5$ çıktı istiyoruz. Doğrudan ve önce 64 kanala inen $1\times1$ darboğazla kaç çarp-topla gerekir?
:::

::: details Alıştırma 2 — Cevap
- Doğrudan: $784\cdot25\cdot256\cdot96=\mathbf{481{,}7}$ **milyon**.
- Darboğazlı: $784\cdot256\cdot64+784\cdot25\cdot64\cdot96=12{,}8+120{,}4=\mathbf{133{,}3}$ **milyon**, yaklaşık 3,6 kat az.
:::

## ResNet (2015) {#resnet}

### Sorun {#bozulma}

Çok derin yalın ağların **eğitim** hatası da daha yüksektir: 56 katman, 20 katmandan kötüdür (s. 78). Eğitim hatası da yüksek olduğu için bu **aşırı uyum değil, eniyileme** sorunudur.

Kurgusal kanıt (s. 79): Derin ağ, sığ ağın katmanlarını kopyalayıp kalanlarını **özdeşlik** yapsa en az onun kadar iyi olurdu. Demek ki çözüm vardır, SGD onu bulamıyordur.

### Çözüm {#artik-ogrenme}

**Artık öğrenme** (*residual learning*, s. 76–77): Blok $H(x)$ yerine farkı $F(x)=H(x)-x$ öğrenir:

$$
x_{\ell+1}=x_\ell+F(x_\ell)
$$

Özdeşlik isteniyorsa $F=0$ yeter, bu da kolay öğrenilir. Türev $\frac{\partial x_{\ell+1}}{\partial x_\ell}=I+\frac{\partial F}{\partial x_\ell}$ olduğundan gradyanın katmanları **engelsiz** geçtiği bir yol hep vardır. Atlama bağlantısı kayıp yüzeyini de belirgin biçimde düzleştirir (s. 80).

![Yalın blok, artık blok ve darboğaz bloğu](./gorseller/05-02-artik-blok.svg)

Düzeni VGG gibidir: blok başına iki $3\times3$ evrişim; her aşamanın ilk bloğu $S=2$ ile çözünürlüğü yarılar ve kanalı ikiye katlar (s. 75).

::: tip Alıştırma 3 — Soru
56 katmanlı ağın sınama hatası 20 katmanlıdan yüksek. Aşırı uyum mu? Nasıl anlarsın?
:::

::: details Alıştırma 3 — Cevap
**Eğitim hatasına bakılır.** Aşırı uyumda eğitim hatası düşük, sınama hatası yüksektir. Burada eğitim hatası da yüksektir; sorun eniyilemedir. Bu yüzden düzenlileştirme değil, atlama bağlantısı işe yarar.
:::

## Karmaşıklığı karşılaştırmak {#karmasiklik}

| Ölçü (s. 90) | Ne sayar? |
| --- | --- |
| Parametre | Öğrenilen ağırlık sayısı |
| FLOP | İleri geçişteki işlem. Makalelerin çoğunda **1 çarpma + 1 toplama = 1 FLOP**, bazı kaynaklarda 2 |
| Çalışma süresi | Gerçek donanımdaki süre |

Üçü birbirinin yerine geçmez. FLOP'u az ağ, bellek erişimi yüzünden yavaş çalışabilir.

| Ağ (s. 82–87) | Yorum |
| --- | --- |
| VGG | En çok bellek ve işlem |
| GoogLeNet | Çok verimli |
| AlexNet | Az işlem, **çok parametre** |
| ResNet | Yalın tasarım, orta verim, yüksek başarı |

## Gruplu ve ayrılabilir evrişim {#gruplu}

Girdi kanalları $G$ gruba bölünür, her süzgeç yalnızca kendi grubundaki $C_\text{in}/G$ kanalı görür (s. 99–110):

$$
\text{FLOP}=\frac{C_\text{out}C_\text{in}K^2HW}{G}
$$

**Derinlik yönlü evrişim** (*depthwise convolution*, s. 108–109): $G=C_\text{in}$. Her kanal ayrı süzülür; **uzam bilgisi karışır, kanal bilgisi karışmaz**. Bu yüzden ardından $1\times1$ evrişim gerekir.

![Olağan, gruplu ve derinlik yönlü evrişimde kanal bağlantıları](./gorseller/05-03-gruplu-evrisim.svg)

## ResNet'i iyileştirmek {#resnet-sonrasi}

**Darboğaz bloğu** (s. 111): $1\times1$ ($4C\to C$), $3\times3$ ($C\to C$), $1\times1$ ($C\to4C$). İşlem: $4+9+4=17\,HWC^2$.

### ResNeXt {#resnext}

**ResNeXt** (s. 112): Bloğun içinde $G$ **koşut yol** vardır, her biri $c$ kanallıdır. İşlem $(8Cc+9c^2)HWG$. $9Gc^2+8GCc=17C^2$ olacak biçimde $c$ seçilirse **aynı maliyetle** daha yüksek başarı elde edilir.

::: tip Örnek 1 — Soru
$C=64$ için $G=4,c=24$ ve $G=32,c=4$ seçimlerinin maliyetini darboğaz bloğuyla karşılaştır (s. 112).
:::

::: info Örnek 1 — Cevap
$HW$ katsayıları: darboğaz $17\cdot64^2=69\,632$. $G=4,c=24$: $4(8\cdot64\cdot24+9\cdot24^2)=69\,888$. $G=32,c=4$: $32(2048+144)=70\,144$. Üçü **%1 içinde** aynıdır.
:::

### SENet {#senet}

**SENet** (*Squeeze-and-Excitation*, s. 113–114): Her kanalın global ortalaması alınır (sıkıştır), iki küçük tam bağlı katman ve sigmoid ile kanal başına 0–1 arası ağırlık üretilir (uyar), kanallar bununla çarpılır. Bloğa **global bağlam** ekler. $H=W=56$, $C=64$ için ek yük 218 milyon FLOP'a karşı 1,6 milyondur, yani **%1'den az**. Hemen her mimaride doğruluğu 1–2 puan artırdığı bildirilir.

## Verimli ağlar {#kucuk-aglar}

Amaç tek ağ değil, **ağ ailesidir**: doğruluk ve işlem eğrisini bütünüyle sola ve yukarı taşıyan aile daha iyidir (s. 115).

### MobileNet {#mobilenet}

**MobileNet** (s. 116): $3\times3$ evrişim ikiye ayrılır (*depthwise separable convolution*).

| | İşlem |
| --- | --- |
| Olağan $3\times3$ | $9C^2HW$ |
| Derinlik yönlü $3\times3$ + noktasal $1\times1$ | $(9C+C^2)HW$ |
| Hızlanma | $\frac{9C}{9+C}\to9$ ($C\to\infty$) |

**MobileNetV2** (s. 117–118): **Ters darboğaz**. ResNet bloğu kanalı önce azaltır, bu blok $t$ kat **artırır**, derinlik yönlü $3\times3$ uygular, yeniden azaltır: $(2tC^2+9tC)HW$. Son $1\times1$'den sonra doğrusal olmayan fonksiyon **yoktur**, çünkü az kanallı gösterimde ReLU bilgi yitirir. **ReLU6** $=\min(\max(0,x),6)$ düşük duyarlıklı hesapta değerleri makul aralıkta tutar.

### ShuffleNet {#shufflenet}

**ShuffleNet** (s. 119): $1\times1$ evrişimi de gruplar. Gruplar arasında bilgi geçsin diye **kanal karıştırma** ekler.

::: tip Alıştırma 4 — Soru
$C=128$ için MobileNet bloğunun hızlanması kaçtır? İşlemin yüzde kaçı $1\times1$ evrişimdedir ve ShuffleNet neden oraya bakar?
:::

::: details Alıştırma 4 — Cevap
$\frac{9\cdot128}{9+128}=\mathbf{8{,}4}$ kat. $1\times1$'in payı $\frac{C}{9+C}=\frac{128}{137}\approx\mathbf{\%93}$'tür. Derinlik yönlü bölüm zaten ucuzdur; kalan maliyeti düşürmenin yolu $1\times1$'i gruplamaktır.
:::

## Özet {#ozet}

- AlexNet: ReLU, seyreltme, veri artırma. Parametre FC'de, işlem evrişimde.
- VGG: yalnız $3\times3$; çözünürlük yarılanınca kanal iki katına çıkar, işlem sabit kalır.
- GoogLeNet: koşut dallar ve $1\times1$ darboğaz.
- ResNet: $x+F(x)$; eniyileme sorununu çözer, gradyana engelsiz yol açar.
- Gruplu evrişim işlemi $G$ kat azaltır; derinlik yönlü + $1\times1$ yaklaşık 9 kat ($K=3$).
- SE: %1'den az maliyetle global kanal ağırlığı.

## Kaynaklar

- `lec5-convnets.pdf`, s. 58–120. PDF bu depoda bulunmaz. Örnek 1 sunumdan alınmış ve yeniden hesaplanmıştır. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 9](https://www.deeplearningbook.org/contents/convnets.html). Kitap buradaki mimarilerin çoğunu anlatmaz.
- Kaiming He ve diğerleri, [*Deep Residual Learning for Image Recognition*](https://arxiv.org/abs/1512.03385), CVPR 2016.
- Andrew Howard ve diğerleri, [*MobileNets*](https://arxiv.org/abs/1704.04861), 2017.

## İlgili konular

- [Evrişim katmanı](./05a-evrisim-katmani.md)
- [Aktivasyon, başlatma ve normalleştirme](./04a-aktivasyon-baslatma-ve-normallestirme.md)
- [Görü Transformer'ları](./08c-goru-transformerlari.md)
- [CMP784 ders dizini](./index.md)
