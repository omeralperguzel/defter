# Görü Transformer'ları

Bu sayfa `lec8-attention-transformers.pdf` sunumunun 111–178. sayfalarını aynı sırayla anlatır. Devamı [Otokodlayıcılar](./09a-otokodlayicilar.md) sayfasındadır.

## Görüde dikkat: dört fikir {#dort-fikir}

| Fikir | Nasıl? | Sonuç |
| --- | --- | --- |
| 1. CNN'e dikkat ekle (s. 112–114) | ResNet blokları arasına öz-dikkat | Çalışır ama model hâlâ CNN'dir |
| 2. Evrişim yerine **yerel dikkat** (s. 115–120) | Merkez sorgu, $R\times R$ komşuluk anahtar ve değer | Gerçeklemesi zor, ResNet'ten az iyi |
| 3. Piksel başına belirteç (s. 121–123) | Görüntüyü piksel dizisi say | **Bellek patlar** |
| 4. **Yama** başına belirteç (s. 124–136) | $16\times16$ yamalar | **ViT** |

::: tip Örnek 1 — Soru
$R\times R$ görüntüde piksel başına belirteç kullanılırsa bir dikkat matrisi kaç elemanlıdır? $R=128$, 48 katman, 16 baş, 4 baytlık sayı için bellek ne olur (s. 122–123)?
:::

::: info Örnek 1 — Cevap
$R^2$ belirteç, $(R^2)^2=R^4$ eleman. $128^4\cdot4$ bayt $=1$ GB, $48\cdot16=768$ matris: **768 GB**, tek örnek için.
:::

## Görü Transformer'ı (ViT) {#vit}

**Görü Transformer'ı** (*Vision Transformer*, ViT) görüntüyü sözcük dizisi gibi işler (s. 126–131):

1. Görüntüyü $N$ yamaya böl ($3\times16\times16$).
2. Her yamayı doğrusal izdüşümle $D$ boyutlu vektöre çevir.
3. Öğrenilen konum gömmesini ekle.
4. Başa öğrenilen **sınıflandırma belirteci** `[CLS]` koy.
5. NLP'dekiyle **aynı** Transformer kodlayıcısından geçir.
6. `[CLS]` çıktısını doğrusal katmanla sınıf puanlarına çevir.

![ViT: yamadan sınıf puanına](./gorseller/08-03-vit.svg)

"Evrişimsiz" denir ama tam doğru değildir (s. 133–134): ilk katman süzgeci ve adımı $p$ olan bir evrişimdir, MLP'ler de $1\times1$ evrişimdir.

::: tip Alıştırma 1 — Soru
$224\times224$ görüntü, yama 16, $D=768$. Belirteç sayısı, yama izdüşümünün parametresi ve 48 katman × 16 baş için dikkat belleği nedir? Yama boyu 8 olursa bellek kaç kat artar?
:::

::: details Alıştırma 1 — Cevap
- $14\cdot14=196$ yama, `[CLS]` ile **197** belirteç.
- $(16\cdot16\cdot3)\cdot768+768=\mathbf{590\,592}$.
- `[CLS]` sayılmazsa $14^4=38\,416$ eleman $\approx150$ KB; $\times768\approx\mathbf{112}$ **MB** (s. 136).
- Yama yarılanınca belirteç 4, matris $4^2=\mathbf{16}$ kat büyür.
:::

### ResNet ile karşılaştırma {#vit-resnet}

| Ön eğitim verisi (s. 138–140) | Sonuç |
| --- | --- |
| ImageNet (1,2 milyon) | ViT, ResNet'ten **kötü** |
| ImageNet-21k (14 milyon) | Büyük ViT, büyük ResNet'i **yakalar** |
| JFT-300M (300 milyon) | Büyük ViT **geçer** |

Yaygın açıklama: ViT'in **tümevarımsal önyargısı** (*inductive bias*) azdır. Yerellik ve öteleme eşdeğişirliği CNN'de mimariyle gelir, ViT bunları veriden öğrenir. Sunum bu açıklamaya temkinli bakar, çünkü önyargı iyi tanımlanmış bir ölçü değildir (s. 142). Eğitim maliyetinde ViT üstündür: 2,5 bin ve 9,9 bin TPU-v3 çekirdek günü (s. 141). Matris çarpımı donanıma evrişimden daha uygundur.

::: tip Alıştırma 2 — Soru
Elinde 5000 etiketli görüntü var, ön eğitimli model yok. ViT mi ResNet mi? Ön eğitimli modeller olsaydı?
:::

::: details Alıştırma 2 — Cevap
Sıfırdan eğitimde **ResNet**: mimarideki önyargı az veride işe yarar. Ön eğitimli model varsa ikisi de ince ayarla kullanılır; çok veriyle ön eğitilmiş ViT güçlü bir seçenektir. Fark mimariden çok **ön eğitim verisinden** gelir.
:::

## Swin Transformer {#swin}

ViT'te bütün bloklar aynı çözünürlüktedir (izotropik). CNN'de ise çözünürlük düşer, kanal artar; nesneler farklı ölçeklerde olduğundan bu yararlıdır (s. 144–146). **Swin** hiyerarşiyi ViT'e getirir (s. 147–153):

$$
C\times\tfrac H4\times\tfrac W4\;\to\;2C\times\tfrac H8\times\tfrac W8\;\to\;4C\times\tfrac H{16}\times\tfrac W{16}\;\to\;8C\times\tfrac H{32}\times\tfrac W{32}
$$

**Yama birleştirme** (*patch merging*): $2\times2$ komşunun öznitelikleri birleştirilir ($4C$), doğrusal katman $2C$'ye indirir.

**Pencere dikkati** (*window attention*, s. 156–158): $4\times4$ yamayla belirteç sayısı artar, tam dikkat pahalıdır. Dikkat yalnızca $M\times M$ belirteçlik pencere içinde hesaplanır:

$$
\text{Tam: }H^2W^2\qquad\text{Pencereli: }M^4\cdot\frac HM\cdot\frac WM=M^2HW
$$

$M$ sabitken maliyet görüntü boyutuyla **doğrusal** artar. Swin $M=7$ kullanır.

**Kaydırılmış pencere** (*shifted window*, s. 159–160): Yalnız pencere içi dikkatte pencereler haberleşemez. Ardışık bloklarda pencereler yarım pencere kaydırılır.

![Ardışık Swin bloklarında olağan ve kaydırılmış pencereler](./gorseller/08-04-swin.svg)

**Göreli konum yanlılığı** (s. 161–163): Mutlak konum gömmesi yerine, belirteçler arası uzaklığa bağlı öğrenilen $B$ eklenir:

$$
\operatorname{softmax}\Big(\frac{QK^\top}{\sqrt D}+B\Big)V
$$

Aynı göreli uzaklık her pencerede aynı yanlılığı alır. Swin, nesne tespiti ve bölütlemede gövde olarak da kullanılır (s. 165).

::: tip Alıştırma 3 — Soru
$56\times56$ belirteçte tam dikkat ile $M=7$ pencere dikkatinin matris elemanlarını karşılaştır.
:::

::: details Alıştırma 3 — Cevap
Tam: $56^4=9\,834\,496$. Pencereli: $49\cdot3136=153\,664$. Oran **64**, yani pencere sayısı ($8\times8$) kadar.
:::

::: tip Alıştırma 4 — Soru
CNN, ViT ve Swin'i algı alanı, maliyet ve hiyerarşi bakımından karşılaştır.
:::

::: details Alıştırma 4 — Cevap
| | CNN | ViT | Swin |
| --- | --- | --- | --- |
| İlk katmanın algı alanı | Yerel | **Bütün görüntü** | Pencere |
| Görüntü boyutuna göre maliyet | Doğrusal | **Karesel** | Doğrusal |
| Hiyerarşi | Var | Yok | Var |
| Ağırlıklar | Sabit süzgeç | İçeriğe bağlı | İçeriğe bağlı |
:::

## Belirteç kavramı {#belirtec}

Transformer'ın üç anahtar fikri: **belirteç, dikkat, konum kodlaması** (s. 167). Belirteç, birlikte işlenen nöron vektörüdür; ağ artık nöronlar değil belirteçler üzerinde çalışır. Genel yöntem: **girdiyi parçalara böl, her parçayı vektöre izdüşür** (s. 168–171). Böylece metin, görüntü, ses ve çizge aynı mimariye girer.

## Transformer'larda ön eğitim {#on-egitim}

NLP'de sıra: durağan gömme (word2vec) → bağlamlı gömme (ELMo) → Transformer (BERT) (s. 173–175).

| Model | Yapı | Görev |
| --- | --- | --- |
| **GPT** | Yalnız kod çözücü | Sonraki belirteci tahmin |
| **BERT** | Yalnız kodlayıcı | Maskelenen belirteci tahmin |
| **T5** | Kodlayıcı–kod çözücü | Her görevi metinden metne çevir |

Görüde belirteç yama (s. 176), konuşmada spektrogram parçasıdır; konuşmada CTC kayıplı yalnız kodlayıcı türü de vardır (s. 177). Ayrıntı: [öz denetimli öğrenme](./12a-oz-denetimli-ogrenme.md).

## Özet {#ozet}

- Piksel belirteci $R^4$ bellek ister; çözüm yamadır.
- ViT = yama izdüşümü + konum + `[CLS]` + olağan Transformer.
- ViT az veride ResNet'in gerisinde, çok veride önündedir.
- Swin: hiyerarşi + pencere ($M^2HW$) + kaydırma + göreli konum yanlılığı.
- Her veri parçalara bölünüp belirteçleştirilebilir.

## Kaynaklar

- `lec8-attention-transformers.pdf`, s. 111–178. PDF bu depoda bulunmaz. Örnek 1 sunumdandır. Alıştırmalar bu not için yazılmıştır.
- Alexey Dosovitskiy ve diğerleri, [*An Image is Worth 16x16 Words*](https://arxiv.org/abs/2010.11929), 2021.
- Ze Liu ve diğerleri, [*Swin Transformer*](https://arxiv.org/abs/2103.14030), 2021.

## İlgili konular

- [Transformer ve doğrusal dikkat](./08b-transformer-ve-dogrusal-dikkat.md)
- [CNN mimarileri](./05b-cnn-mimarileri.md)
- [Karşıtsal öğrenme, MAE ve CLIP](./12b-karsitsal-ogrenme-mae-ve-clip.md)
- [CMP711: Çift yönlü kodlayıcılar ve BERT](../cmp711/11-cift-yonlu-kodlayicilar-ve-bert.md)
- [CMP784 ders dizini](./index.md)
