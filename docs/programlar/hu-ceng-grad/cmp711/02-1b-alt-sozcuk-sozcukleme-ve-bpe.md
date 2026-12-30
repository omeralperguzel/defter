# Alt sözcük sözcükleme ve BPE

Bu sayfa `lec02-1-BasicTextProcessing.pdf` sunumunun 37–53. sayfalarını anlatır. Önceki bölüm: [Düzenli ifadeler ve metin normalleştirme](./02-1a-duzenli-ifadeler-ve-metin-normallestirme.md).

## Neden alt sözcük? {#neden-alt-sozcuk}

Boşluğa göre ayırmak, eğitimde görülmemiş sözcükleri temsil edemez. Bu, **bilinmeyen sözcük problemidir** (*unknown word problem*). **Alt sözcük sözcükleme** (*subword tokenization*), nasıl bölüneceğini eğitim derleminden öğrenir. Birimler tam sözcük, `-est` ve `-er` gibi biçimbirimler veya rastgele parçalar olabilir (s. 38).

Eğitimde `lower` geçmese bile `low` + `er` olarak, gerekirse harf harf yazılabilir. Büyük dil modelleri bu yöntemi kullanır.

İki yaygın algoritma vardır (s. 39):

- **Bayt çifti kodlaması** (*byte-pair encoding*, BPE)
- **Unigram dil modeli** (*unigram language modeling*, ULM). Bazen kitaplığının adıyla *SentencePiece* diye anılır, ama kitaplık ile algoritma aynı şey değildir.

Her ikisinin de iki parçası vardır:

| Parça | Girdi | Çıktı |
| --- | --- | --- |
| Öğrenici (*token learner*) | Ham eğitim derlemi | Sözlük |
| Bölütleyici (*token segmenter*) | Yeni metin | Sözlüğe göre bölünmüş metin |

## BPE öğrenicisi {#bpe-ogrenicisi}

Algoritma (s. 40):

1. Sözlüğü tek tek karakterlerle başlat.
2. Derlemde yan yana en sık geçen iki simgeyi bul (`A`, `B`).
3. Yeni `AB` simgesini sözlüğe ekle.
4. Derlemdeki her `A B` çiftini `AB` yap.
5. $k$ birleştirme yapılana kadar 2. adıma dön.

Birleştirmeler genellikle sözcük içinde kalır. Bunun için boşluklar önce `⌴` işaretiyle gösterilir ve sonraki sözcüğün başına eklenir (s. 42–43).

::: tip Örnek 1 — Soru
`set new new renew reset renew` derleminde ilk 8 BPE birleştirmesini bul (s. 42–46).
:::

::: info Örnek 1 — Cevap
**Başlangıç sözlüğü:** `⌴ e n r s t w`

![BPE birleştirmelerinin set, new, renew ve reset sözcüklerini adım adım nasıl birleştirdiği](./gorseller/02-1-02-bpe-birlestirmeleri.svg)

| Sıra | Birleştirme | Sıklık | Nasıl sayıldı? |
| --- | --- | --- | --- |
| 1 | `n` `e` → `ne` | 4 | new ×2 + renew ×2 |
| 2 | `ne` `w` → `new` | 4 | new ×2 + renew ×2 |
| 3 | `⌴` `r` → `⌴r` | 3 | renew ×2 + reset ×1 |
| 4 | `⌴r` `e` → `⌴re` | 3 | renew ×2 + reset ×1 |
| 5 | `⌴` `new` → `⌴new` | 2 | new ×2 |
| 6 | `⌴re` `new` → `⌴renew` | 2 | renew ×2 |
| 7 | `s` `e` → `se` | 2 | set ×1 + reset ×1 |
| 8 | `se` `t` → `set` | 2 | set ×1 + reset ×1 |

**Eşitlik:** 1. adımda `e w` çifti de 4 kez geçer. 3. adımda `r e`, 5. adımda `⌴re new`, `s e` ve `e t` de eşittir. Sonuç eşitlik bozma kuralına bağlıdır, tablo sunumun seçimini izler.
:::

::: tip Alıştırma 1 — Soru
Derlemde sözcük sıklıkları şöyle olsun: `⌴low` 3, `⌴lower` 2, `⌴new` 2, `⌴newer` 1. İlk adımda `l o`, `n e`, `e w`, `w e` ve `e r` çiftleri kaçar kez geçer? En sık çiftlerden hangileri birleştirilebilir?
:::

::: details Alıştırma 1 — Cevap
- `l o`: $3+2=5$
- `n e`: $2+1=3$
- `e w`: $2+1=3$
- `w e`: $2+1=3$ (`lower` ve `newer`)
- `e r`: $2+1=3$

En yüksek sıklık **5**'tir. `⌴ l`, `l o` ve `o w` bu sıklıkta eşittir, herhangi biri seçilebilir.
:::

## BPE bölütleyicisi {#bpe-bolutleyicisi}

Test metninde öğrenilen birleştirmeler **öğrenildikleri sırayla** ve açgözlü biçimde uygulanır. Test metnindeki sıklıklara bakılmaz (s. 47).

::: tip Örnek 2 — Soru
Örnek 1'deki birleştirmelerle ` newer` ve ` replay` sözcüklerini böl (s. 47).
:::

::: info Örnek 2 — Cevap
**`⌴ n e w e r`**
- 1: `⌴ ne w e r`
- 2: `⌴ new e r`
- 3 ve 4 uygulanamaz.
- 5: **`⌴new e r`**, 3 birim

**`⌴ r e p l a y`**
- 3: `⌴r e p l a y`
- 4: **`⌴re p l a y`**, 5 birim

`-er` derlemde olmadığı için birleşmedi. `p`, `l`, `a`, `y` harfleri de derlemde yoktur. Gerçek sistemlerde başlangıç sözlüğü tüm baytları içerdiği için bu durum sorun olmaz.
:::

::: tip Alıştırma 2 — Soru
Aynı birleştirmelerle ` renews` ve ` sets` sözcüklerini böl.
:::

::: details Alıştırma 2 — Cevap
- `⌴ r e n e w s` → `ne` → `new` → `⌴r` → `⌴re` → 5. kural uygulanamaz (`⌴` artık `⌴re` içindedir) → `⌴renew`. Sonuç: **`⌴renew s`**
- `⌴ s e t s` → 7: `⌴ se t s` → 8: **`⌴ set s`**. `⌴set` diye bir birleştirme öğrenilmedi, çünkü `set` derlemin ilk sözcüğüydü ve önünde boşluk yoktu.
:::

### BPE birimlerinin özellikleri {#bpe-ozellikleri}

Sözlükte genellikle sık sözcükler ve sık alt sözcükler bulunur. Alt sözcükler çoğu zaman `-est`, `-er` gibi biçimbirimlere denk gelir. `unlikeliest` üç biçimbirim içerir: `un-`, `likely`, `-est` (s. 48). BPE sıklığa bakar, dilbilgisine bakmaz. Bu yüzden biçimbirim sınırlarını bulacağının güvencesi yoktur.

## Uygulamada BPE {#uygulamada-bpe}

### UTF-8 baytları {#utf-8}

Gerçek sistemler karakterlerle değil, UTF-8 kodlu metnin **baytlarıyla** başlar. Bir bayt 256 değer alabilir, başlangıç sözlüğü 256 birimdir ve bilinmeyen birim kalmaz (s. 49).

**Unicode** her karaktere bir kod noktası (*code point*) verir. **UTF-8** bu kod noktasını 1–4 bayta çevirir:

| Karakter | Bayt sayısı |
| --- | --- |
| `a` | 1 |
| `ş`, `ğ` | 2 |
| `€`, `莎` | 3 |
| `😀` | 4 |

::: warning Kaynak düzeltmesi
Sunum (s. 49) sözlük büyüklüğünü "50000 to 20000" diye yazar. Aralık ters görünür, üst sınır **200.000** olmalıdır. Aynı sunumun 50. sayfası GPT-4o sözcükleyicisinin 200 bin birim kullandığını söyler.
:::

::: tip Alıştırma 3 — Soru
`ağaç` sözcüğü UTF-8'de kaç bayttır? Hiç birleştirme öğrenmemiş bir bayt düzeyi BPE bu sözcüğü kaç birimle gösterir?
:::

::: details Alıştırma 3 — Cevap
a (1) + ğ (2) + a (1) + ç (2) = **6 bayt**, birleştirme yoksa **6 birim**. Aynı uzunluktaki `tree` 4 birimdir. Birleştirmelerin çoğu İngilizceden öğrenilirse bu fark sürer.
:::

### Büyük dil modellerinde sözcükbirimler {#llm-birimleri}

Sözcükleyicinin çıktısı, renkli parçalar değil **kimlik numaraları** dizisidir. Sunum GPT-4o için şu sayımları verir (s. 50–52):

| Girdi | Birim sayısı |
| --- | --- |
| "We can use a visualizer to see the tokens in a given sentence." | 15 |
| Bir sözcük ve 8 emoji | 13 |
| 9 sözcüklü İngilizce metin (noktalamayla) | 11, her sözcük tek birim |
| 7 sözcüklü Türkçe metin (noktalamayla) | 17, sözcükler 15 birim |

::: tip Örnek 3 — Soru
Son iki satıra göre İngilizce ve Türkçe metinlerde sözcük başına kaç birim düşer? Fark neden önemlidir?
:::

::: info Örnek 3 — Cevap
İngilizce: $9/9=1{,}0$. Türkçe: $15/7\approx 2{,}14$ birim/sözcük.

Eğitim verisinin çoğu İngilizce olduğu için birleştirmelerin çoğu İngilizce sözcüklere gider. Aynı içerik Türkçede daha çok birim tutar, bağlam sınırına daha çabuk ulaşır ve işlenmesi daha pahalıdır. Bu oran iki kısa metinden gelir, genel bir ortalama değildir.
:::

## Özet {#ozet}

- Alt sözcük yöntemleri, bilinmeyen sözcükleri bilinen parçalarla yazar.
- BPE öğrenicisi en sık yan yana gelen çifti $k$ kez birleştirir. Bölütleyici bu birleştirmeleri aynı sırayla uygular.
- Eşit sıklıklarda sonuç, eşitlik bozma kuralına bağlıdır.
- Gerçek sistemler UTF-8 baytlarıyla başlar, bu yüzden bilinmeyen birim yoktur.
- İngilizce ağırlıklı veri, Türkçe gibi dillerde sözcüklerin daha çok parçaya bölünmesine yol açar.

| | Sözcük düzeyi | Karakter düzeyi | Alt sözcük (BPE) |
| --- | --- | --- | --- |
| Bilinmeyen sözcük | Sorun | Yok | Yok (bayt düzeyinde) |
| Dizi uzunluğu | Kısa | Çok uzun | Orta |
| Sözlük | Çok büyük | Çok küçük | Seçilebilir |

## Kaynaklar

- `lec02-1-BasicTextProcessing.pdf`, s. 37–53. PDF bu depoda bulunmaz. Örnek 1 ve 2 sunumdandır ve kodla yeniden hesaplanmıştır. GPT-4o birim sayıları sunumdan aktarılmıştır. Alıştırmalar bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 2](https://web.stanford.edu/~jurafsky/slp3/2.pdf): s. 7–9 (Unicode ve UTF-8), s. 10–14 (BPE).

## İlgili konular

- [Düzenli ifadeler ve metin normalleştirme](./02-1a-duzenli-ifadeler-ve-metin-normallestirme.md)
- [En küçük düzenleme uzaklığı](./02-2-en-kucuk-duzenleme-uzakligi.md)
- [CMP711 ders dizini](./index.md)
