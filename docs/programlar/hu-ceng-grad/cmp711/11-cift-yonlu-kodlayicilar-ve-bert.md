# Çift yönlü kodlayıcılar ve BERT

Bu sayfa `lec11-BidirectionalTransformerEncoders.pdf` sunumunu aynı sırayla anlatır.

## Çift yönlü Transformer kodlayıcılar {#cift-yonlu-kodlayici}

**Çift yönlü kodlayıcı**, metnin tamamını, yani hem sol hem sağ bağlamı görerek ön eğitilir. En yaygını **BERT**'tir (*Bidirectional Encoder Representations from Transformers*) (s. 3).

| | Durağan gömme (word2vec) | Bağlamsal gömme (BERT) |
| --- | --- | --- |
| `yüz` için vektör | Tek | Her geçişte farklı |
| Çok anlamlılık | Anlamlar karışır | Bağlam ayırır |

![Nedensel ve çift yönlü öz-dikkatin karşılaştırması](./gorseller/10-01-oz-dikkat-turleri.svg)

Amaç metin üretmek değil, her belirteç için yararlı **bağlamsal gösterim** hesaplamaktır. Bu yüzden Transformer'ın yalnızca **kodlayıcı** tarafı kullanılır (s. 4–5).

Mimari [Transformer](./10a-transformer-mimarisi.md) ile aynıdır, tek fark **maskeleme olmamasıdır** (s. 6): Softmax bütün $j=1,\dots,n$ konumlarını kapsar.

$$
\text{SelfAttention}(Q,K,V)=\text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

### BERT'in boyutları {#boyutlar}

| | BERT | XLM-RoBERTa |
| --- | --- | --- |
| Dil | İngilizce | 100 dil |
| Sözlük | 30.000 (WordPiece) | 250.000 (SentencePiece Unigram) |
| Katman | 12 | 24 |
| Katman başına dikkat başı | 12 | 16 |
| Gizli boyut | 768 | 1024 |
| Parametre | ~100 milyon | ~550 milyon |
| En uzun girdi | 512 alt sözcük | 512 alt sözcük |

Kaynak: s. 7. Bellek ve süre, girdi uzunluğunun **karesiyle** büyür.

::: tip Alıştırma 1 — Soru
BERT'in belirteç gömmeleri kaç parametredir? Toplamın yaklaşık yüzde kaçıdır?
:::

::: details Alıştırma 1 — Cevap
$30.000\cdot768=\mathbf{23{,}04}$ milyon, toplamın yaklaşık **%23**'ü. $12\cdot12\cdot768^2\approx85$ milyon blok parametresiyle birlikte yaklaşık 108 milyon eder, sunumdaki ~100 milyonla uyuşur.
:::

## Eğitim {#egitim}

Çift yönlü modelde "sonraki sözcüğü tahmin et" görevi anlamsızdır, çünkü cevap zaten bağlamdadır. Bunun yerine **eksik öğe** tahmin edilir (s. 9): `Please turn _____ homework in.`

### Maskeli dil modelleme {#mlm}

**Maskeli dil modellemede** (*masked language modeling*, MLM) belirteçlerin **%15'i** öğrenme için seçilir. Seçilenlere şunlar yapılır (s. 10):

| Seçilenlerin | İşlem |
| --- | --- |
| %80'i | `[MASK]` ile değiştirilir |
| %10'u | Rastgele bir belirteçle değiştirilir |
| %10'u | Olduğu gibi bırakılır |

Bütün belirteçler dikkate katılır, ama kayba yalnızca **seçilenler** girer (s. 11). Seçilen kümesi $M$ ise (s. 13–14):

$$
y_i=\text{softmax}(W_Vz_i),\qquad L_{MLM}=-\frac{1}{|M|}\sum_{i\in M}\log P(x_i\mid z_i)
$$

$z_i$ son katmanın çıktısı, $W_V\in\mathbb R^{|V|\times d_h}$.

::: tip Örnek 1 — Soru
"So long and thanks for all the fish" cümlesinde `long`, `thanks`, `the` seçilmiş. İlk ikisi maskelenmiş, `the` yerine `apricot` konmuş. Hangi konumlar kayba girer? Model doğru sözcüklere 0,5; 0,25; 0,1 olasılık verirse kayıp kaçtır (s. 12)?
:::

::: info Örnek 1 — Cevap
![Üç seçili konumun tahmin edilmesi](./gorseller/11-01-maskeli-dil-modeli.svg)

Yalnızca 2., 4. ve 7. konumlar girer, diğer 5 sözcük girmez. 7. konumda doğru cevap girdideki `apricot` değil, özgün sözcük `the`'dır.

$$
L=\tfrac13(\ln2+\ln4+\ln10)=\tfrac13(0{,}693+1{,}386+2{,}303)\approx\mathbf{1{,}461}
$$
:::

::: tip Alıştırma 2 — Soru
512 belirteçlik bir girdide ortalama kaç belirteç seçilir, kaçı `[MASK]` olur? Seçilenlerin bir bölümü neden değiştirilmeden bırakılır?
:::

::: details Alıştırma 2 — Cevap
Seçilen: $0{,}15\cdot512\approx\mathbf{77}$. `[MASK]`: yaklaşık **61**. Rastgele ve değişmeyen: yaklaşık 8'er.

İnce ayarda ve kullanımda girdide `[MASK]` bulunmaz. Model yalnızca `[MASK]` konumlarında tahmin yapmayı öğrenseydi gerçek sözcüklerin gösterimleri zayıf kalırdı. Ayrıca model, gördüğü sözcüğe körü körüne güvenemez.
:::

### Sonraki cümle tahmini {#nsp}

Açımlama saptama (*paraphrase detection*), gerektirme (*entailment*) ve söylem tutarlılığı, **cümle çiftleri** arasındaki ilişkiyi gerektirir. BERT bunun için **sonraki cümle tahminini** (*next sentence prediction*, NSP) ekler: İkinci cümle gerçekten birinciyi mi izliyor? Çiftlerin %50'si gerçek, %50'si rastgeledir (s. 15–16).

İki özel belirteç kullanılır:

- `[CLS]`: Girdinin başına konur. Çıktısı $z_{CLS}$ çift hakkındaki kararı taşır.
- `[SEP]`: Cümlelerin arasına ve sona konur.

Girdi gömmesi, belirteç, **bölüt** (*segment*, hangi cümle) ve konum gömmelerinin toplamıdır. Karar $y=\text{softmax}(W_{NSP}z_{CLS})$, $W_{NSP}\in\mathbb R^{2\times d_h}$ (s. 17).

**Eğitim düzeni** (s. 18): BERT yaklaşık 3,3 milyar sözcükle, MLM ve NSP kayıpları birlikte kullanılarak eğitilmiştir. **RoBERTa** NSP'yi bırakır ve 512 belirteci art arda cümlelerle doldurur. XLM-RoBERTa yaklaşık 300 milyar belirteç görmüştür.

## İnce ayar {#ince-ayar}

**İnce ayar** (*fine-tuning*), ön eğitimli modelin tepesine küçük bir sınıflandırıcı ekleyip etiketli veriyle eğitmektir. Bir görevde öğrenilen bilgiyi başka göreve taşıdığı için **aktarım öğrenmesidir** (*transfer learning*) (s. 20).

![CLS çıktısıyla cümle kararı ve her belirteç çıktısıyla etiketleme](./gorseller/11-02-bert-ince-ayar.svg)

| | Dizi sınıflandırma (s. 21–24) | Dizi etiketleme (s. 25–26) |
| --- | --- | --- |
| Girdi vektörü | $z_{CLS}$ (**cümle gömmesi**) | Her belirtecin $z_i$'si |
| Formül | $y=\text{softmax}(W_Cz_{CLS})$ | $y_i=\text{softmax}(W_Kz_i)$, $t_i=\arg\max_k y_i$ |
| Ağırlık ($c$ sınıf, $k$ etiket) | $W_C\in\mathbb R^{c\times d_h}$ | $W_K\in\mathbb R^{k\times d_h}$ |
| Örnek | Duygu çözümlemesi | Sözcük türü, varlık adı tanıma |

Ön eğitimli ağırlıklar dondurulabilir veya az miktarda güncellenir. Çoğu zaman yalnızca son birkaç katmanı güncellemek yeterlidir (s. 24).

::: tip Alıştırma 3 — Soru
BERT ($d_h=768$) ile (a) 3 sınıflı duygu çözümlemesi (b) 45 etiketli sözcük türü etiketleme için kaç **yeni** parametre öğrenilir? (Yanlılık yok.)
:::

::: details Alıştırma 3 — Cevap
(a) $3\cdot768=\mathbf{2.304}$ (b) $45\cdot768=\mathbf{34.560}$. İkisi de modelin ~100 milyon parametresinin yanında çok küçüktür, bu yüzden az etiketli veri yeterli olabilir.
:::

::: tip Alıştırma 4 — Soru
Görev için uygun modeli seç: (a) Öykü yazma (b) İki cümle çelişiyor mu? (c) Metindeki yer adlarını bulma
:::

::: details Alıştırma 4 — Cevap
- (a) Nedensel, GPT türü model. Çift yönlü kodlayıcılar genellikle akan metin üretmek için kullanılmaz.
- (b) BERT, `[CLS] cümle1 [SEP] cümle2 [SEP]` ve $z_{CLS}$ üzerinde sınıflandırıcı.
- (c) BERT, dizi etiketleme.
:::

## Özet {#ozet}

- Çift yönlü kodlayıcı bütün girdiyi görür ve bağlamsal gömmeler üretir.
- MLM: Belirteçlerin %15'i seçilir (%80 `[MASK]`, %10 rastgele, %10 aynı), kayba yalnızca bunlar girer.
- NSP, cümle çiftleri için `[CLS]` çıktısını eğitir. RoBERTa bu hedefi kullanmaz.
- İnce ayar, hazır modelin üstüne küçük bir başlık ekler.

| | GPT türü | BERT türü |
| --- | --- | --- |
| Dikkat | Nedensel | Çift yönlü |
| Ön eğitim | Sonraki sözcük | Maskeli sözcük |
| Güçlü yan | Üretim | Sınıflandırma, etiketleme |

## Kaynaklar

- `lec11-BidirectionalTransformerEncoders.pdf`, s. 3–27. PDF bu depoda bulunmaz. Örnek 1'in cümlesi sunumdandır, olasılıkları kurgusaldır. Alıştırmalar bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 9](https://web.stanford.edu/~jurafsky/slp3/9.pdf), s. 1–14.

## İlgili konular

- [Transformer mimarisi](./10a-transformer-mimarisi.md)
- [Sözcük türü etiketleme](./04-2-sozcuk-turu-etiketleme.md)
- [CMP711 ders dizini](./index.md)
