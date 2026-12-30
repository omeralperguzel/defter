# Biçimbilimsel işleme

Bu sayfa `lec12-MorphologicalProcessing.pdf` sunumunu aynı sırayla anlatır.

## Biçimbilim {#bicimbilim}

**Biçimbilim** (*morphology*), sözcüklerin **biçimbirim** (*morpheme*) denen en küçük anlamlı birimlerden kuruluşunu inceler (s. 2).

- **Kök / gövde** (*stem*): Çekirdek anlam.
- **Ek** (*affix*): Anlam veya dilbilgisel işlev katar.

| Ek türü | Yeri | Örnek |
| --- | --- | --- |
| Önek (*prefix*) | Önde | **un**do |
| Sonek (*suffix*) | Sonda | eat**s** |
| İçek (*infix*) | Kökün içinde | |
| Çevreleyen ek (*circumfix*) | Hem önde hem sonda | |

Türkçe gibi ekleri art arda dizen dillere **eklemeli** (*agglutinative*) dil denir.

### Yüzey ve sözcüksel düzey {#yuzey-ve-sozcuksel}

- **Yüzey düzeyi** (*surface level*): Sözcüğün yazılışı.
- **Sözcüksel düzey** (*lexical level*): Biçimbirimlerin yalın dizilişi.

| Yüzey | Sözcüksel |
| --- | --- |
| geliyorum | gel +PROG +1SG |
| eats | eat +AOR |
| cats | cat +PLU |
| kitabım | kitap +P1SG |

**Çözümleme** (*recognition*) yüzeyden sözcüksele, **üretim** (*generation*) sözcükselden yüzeye gider (s. 3).

### Çekim ve türetim {#cekim-ve-turetim}

| | Çekim (*inflection*) | Türetim (*derivation*) |
| --- | --- | --- |
| Anlam ve sınıf | Genellikle değişmez | Genellikle değişir |
| İngilizce | eat / eats, pencil / pencils | compute / computer, friend / friendly |
| Türkçe | gel / geliyorum, masa / masam | uygar / uygarlaş, kapı / kapıcı |

Kaynak: s. 4.

**İngilizce** çekimi yalındır: adlarda çoğul ve iyelik; eylemlerde geçmiş zaman, ortaç, -ing ve üçüncü tekil (s. 5). Türetim ekleri: `-ation`, `-er`, `-ness`, `-al`, `-able`, `-less`, `un-`, `re-` (s. 6).

**Türkçe** çekimi zengindir (s. 7). Adlar sayı, iyelik ve durum; eylemler zaman, ikinci zaman ve kişi eki alır. Eklerin sırası bellidir:

- masalarımdan = masa +PLU +P1SG +ABL
- geliyordum = gel +PROG +PAST +1SG

Türetim de zengindir (s. 8): `-cı` (kapıcı), `-laş` (uygarlaş), `-mek` (gelmek), `-cik` (minicik), `-li` (Ankaralı).

::: tip Alıştırma 1 — Soru
Ekleri ayır, her birinin çekim mi türetim mi olduğunu söyle: (a) `gözlükçüler` (b) `unbreakable` (c) `evimizde`
:::

::: details Alıştırma 1 — Cevap
- (a) göz + lük (türetim) + çü (türetim) + ler (çekim)
- (b) un (türetim) + break + able (türetim)
- (c) ev + imiz (çekim, iyelik) + de (çekim, durum)

Türetim ekleri köke daha yakındır, çekim ekleri dışarıdadır.
:::

## Biçimbilimsel çözümleme {#cozumleme}

**Biçimbilimsel çözümleme** (*morphological parsing*), yüzey biçiminden sözcüksel biçimi bulur. Birden çok çözüm olabilir (s. 9):

| Yüzey | Çözümler |
| --- | --- |
| cats | cat +N +PLU |
| goose | goose +N +SG **veya** goose +V |
| geese | goose +N +PLU |
| gooses | goose +V +3SG |
| caught | catch +V +PAST **veya** catch +V +PP |
| masalardan | masa +N +PLU +ABL |

**Üç bileşen gerekir** (s. 10):

1. **Sözlük** (*lexicon*): Kökler, ekler ve sınıfları.
2. **Biçimbirim dizilimi** (*morphotactics*): Hangi biçimbirim hangisini izleyebilir?
3. **Yazım kuralları** (*orthographic rules*): Biçimbirimler birleşirken olan değişimler.

Bütün çekimli biçimleri sözlüğe yazmak çözüm değildir. Sayıları çok fazladır, Türkçede kuramsal olarak sonsuzdur (s. 11).

### Biçimbirim dizilimi {#dizilim}

| Düzenli ad | Düzensiz çoğul | Düzensiz tekil | Çoğul eki |
| --- | --- | --- | --- |
| fox, cat, dog | geese, sheep, mice | goose, sheep, mouse | -s |

![Düzenli ve düzensiz adları ayıran sonlu durum otomatı](./gorseller/12-01-ingilizce-ad-cekimi.svg)

Kaynak: s. 12. Bu [sonlu durum otomatı](./02-1a-duzenli-ifadeler-ve-metin-normallestirme.md) sözlükle birleştirilince yalnızca **evet/hayır** der, çözüm vermez. Üstelik yanlış `foxs` sözcüğünü kabul eder, çünkü yazım kuralı yoktur (s. 13).

::: tip Alıştırma 2 — Soru
Bu otomat şunlardan hangilerini kabul eder: `cats`, `gooses`, `mice`, `mices`, `foxs`, `foxes`?
:::

::: details Alıştırma 2 — Cevap
Kabul: `cats`, `mice`, `foxs` (yanlış olduğu hâlde). Ret: `gooses` ve `mices` (düzensiz adlardan sonra `-s` geçişi yok), `foxes` (doğru olduğu hâlde, çünkü `fox` + `-s` = `foxs`).
:::

## İki düzeyli biçimbilim ve FST {#fst}

**İki düzeyli biçimbilim** (*two-level morphology*), sözcüksel ve yüzey düzeyleri arasındaki karşılığı **sonlu durum dönüştürücüsü** (*finite-state transducer*, FST) ile kurar. FST iki şeritli bir otomattır: birinden okur, ötekine yazar (s. 14).

**Tanım** (s. 15): $Q$ durumları; $\Sigma$, `girdi:çıktı` çiftlerinin alfabesi; $q_0$ başlangıç; $F$ bitiş durumları; $\delta(q,i{:}o)$ geçiş fonksiyonu. `a:a` yerine kısaca `a` yazılır (**varsayılan çift**). `a:ε` silme, `ε:a` ekleme demektir (s. 16).

| Özellik | Anlamı | Neden önemli? |
| --- | --- | --- |
| Birleşim (*union*) | İki FST'nin birleşimi FST'dir | Sözlük parçaları birleşir |
| Tersini alma (*inversion*) | Girdi ve çıktı yer değiştirir | **Aynı FST** hem çözümler hem üretir |
| Bileşke (*composition*) | $T_1:I_1\to O_1$, $T_2:O_1\to O_2$ ise $T_1\circ T_2:I_1\to O_2$ | Düzeyler art arda bağlanır |

Kaynak: s. 17. FSA'lar düzenli dillere, FST'ler **düzenli bağıntılara** karşılık gelir.

### Sözlük dönüştürücüsü {#sozluk-fst}

İngilizce adlar için FST, `+N` etiketini boşa, `+Pl` etiketini `^s#` dizisine, `+Sg` etiketini `#` işaretine çevirir. `^` biçimbirim, `#` sözcük sınırıdır. Düzensizler kökün içinde çözülür (s. 18–19):

- goose → geese: `g o:e o:e s e`
- mouse → mice: `m o:i u:ε s:c e`

::: tip Alıştırma 3 — Soru
(a) `foot` → `feet` için geçişleri yaz. (b) `a:b b:ε c` FST'si `abc` girdisini neye çevirir? Tersi neyi neye çevirir?
:::

::: details Alıştırma 3 — Cevap
- (a) `f o:e o:e t`
- (b) `abc` → `bc`. Tersi `b:a ε:b c` olur ve `bc` → `abc` çevirir.
:::

## Yazım kuralları {#yazim-kurallari}

Kurallar **ara düzey** ile yüzey arasında çalışır. Böylece üç şerit olur: sözcüksel, ara ve yüzey (s. 20–21).

| Kural | Ne zaman? | Örnek |
| --- | --- | --- |
| Ünsüz ikizleşmesi | `-ing`, `-ed` öncesi | beg / begging |
| E düşmesi | `-ing`, `-ed` öncesi sessiz e | make / making |
| E ekleme | s, z, x, ch, sh sonrası, s öncesi | watch / watches |
| Y değişimi | `-s` öncesi ie, `-ed` öncesi i | try / tries |
| K ekleme | Ünlü + c ile biten eylemler | panic / panicked |

Kaynak: s. 22. Kural yazımı: $a\Rightarrow b\;/\;c\,\_\,d$, yani "$a$, $c$ ile $d$ arasında $b$ olur".

**E ekleme kuralı** (s. 23–24): `ε ⇒ e / {x,s,z}^ __ s#`

| Durum | s | x | z | ^:ε | ε:e | # | diğer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **q0** (bitiş) | 1 | 1 | 1 | 0 | – | 0 | 0 |
| **q1** (bitiş) | 1 | 1 | 1 | 2 | – | 0 | 0 |
| **q2** (bitiş) | 5 | 1 | 1 | 0 | 3 | 0 | 0 |
| **q3** | 4 | – | – | – | – | – | – |
| **q4** | – | – | – | – | – | 0 | – |
| **q5** | 1 | 1 | 1 | 2 | – | – | 0 |

Bu yalınlaştırılmış FST yalnızca x, s, z harflerini kapsar, `ch` ve `sh` için ek durumlar gerekir.

::: tip Örnek 1 — Soru
`fox +N +Pl` nasıl `foxes` olur (s. 25–26)?
:::

::: info Örnek 1 — Cevap
1. **Sözlük FST'si:** `fox+N+Pl` → `fox^s#`
2. **E ekleme FST'si:** f, o → 0; x → 1; ^:ε → 2; **ε:e → 3**; s → 4; # → 0 (bitiş)
3. **Yüzey:** `foxes`

![foxes için üç şerit ve e-ekleme dönüştürücüsünün durumları](./gorseller/12-02-foxes-uc-duzey.svg)
:::

::: tip Alıştırma 4 — Soru
Tabloyu izleyerek E ekleme FST'sinin (a) `foxs` yüzeyini neden reddettiğini (b) `cat^s#` için `cats` yüzeyini neden kabul ettiğini göster.
:::

::: details Alıştırma 4 — Cevap
- (a) f 0, o 0, x 1, ^:ε 2, `e` eklemeden s → **5**, # → **–**. Geçiş yoktur, **ret**.
- (b) c 0, a 0, t 0, ^:ε 0, s 1, # 0. Bitiş durumunda biter, **kabul**. `t` sonrasında q2'ye hiç girilmez.
:::

### FST'leri birleştirme {#fst-birlestirme}

- **Kesişim** (*intersection*): Paralel çalışan yazım kuralları tek FST olur. Yeni durumlar, durumların Kartezyen çarpımıdır (s. 27).
- **Bileşke:** Art arda çalışan makineler tek büyük makine olur (s. 28): $\delta((x,y),i{:}o)=(v,z)$, eğer bir $c$ için $\delta_1(x,i{:}c)=v$ ve $\delta_2(y,c{:}o)=z$ ise.

Sıra: Kural FST'leri kesiştirilir, sonuç sözlük FST'siyle bileştirilir (s. 29).

::: tip Alıştırma 5 — Soru
Kuralların 6, 4 ve 5 durumu varsa kesişimde en çok kaç durum olur?
:::

::: details Alıştırma 5 — Cevap
$6\cdot4\cdot5=\mathbf{120}$. Ulaşılamayan durumlar atıldığı için uygulamada genellikle daha azdır.
:::

## Foma ile Türkçe {#foma}

**Foma**, sözlük ve yazım kurallarını FST'ye derleyen bir araçtır. Sunumun yalınlaştırılmış ad dizilimi (s. 30):

![Kök, sayı, iyelik ve durum eklerinin sırası](./gorseller/12-03-turkce-ad-dizilimi.svg)

| Sayı | İyelik | Durum |
| --- | --- | --- |
| +A3sg: – | +Pnon: – | +Nom: – |
| +A3pl: `+lAr` | +P1sg: `+Hm` | +Acc: `+yH` |
| | +P2sg: `+Hn` | +Dat: `+yA` |
| | +P3sg: `+sH` | +Loc: `+DA` |
| | +P1pl: `+HmHz` | +Abl: `+DAn` |
| | +P2pl: `+HnHz` | +Gen: `+nHn` |
| | | +Ins: `+ylA` |

Büyük harfler henüz belirlenmemiş sesleri gösterir (s. 31–32):

| Simge | Kural |
| --- | --- |
| `A` | Son ünlü kalınsa (a, ı, o, u) **a**, inceyse (e, i, ö, ü) **e** |
| `H` | o, u → **u**; ö, ü → **ü**; a, ı → **ı**; e, i → **i**. Ünlüden sonra düşer |
| `D` | Ünsüz uyumuna göre **d** veya **t** |
| Baştaki `y`, `s`, `n` | Kaynaştırma: Ünlüden sonra kalır, ünsüzden sonra düşer |

Sunumdaki kural listesi bir kesittir. `D` ve kaynaştırma satırları orada açık kural olarak verilmez, Türkçenin bilinen ses olaylarından eklenmiştir.

::: tip Örnek 2 — Soru
`masa+Noun+A3pl+P1sg+Abl` biçiminden yüzeyi üret (s. 33).
:::

::: info Örnek 2 — Cevap
1. Ekler: `masa + lAr + Hm + DAn`
2. `lAr`: son ünlü a, kalın → `lar`
3. `Hm`: önceki ses r (ünsüz), son ünlü a → `ım`
4. `DAn`: m sonrası `d`, son ünlü ı, kalın → `dan`

**masalarımdan.** Foma'da `apply down` üretir, `apply up` çözümler.
:::

::: tip Örnek 3 — Soru
`kitabı` sözcüğünün çözümleri nelerdir (s. 33)?
:::

::: info Örnek 3 — Cevap
- `kitap+Noun+A3sg+P3sg+Nom`: "Onun **kitabı** kalın."
- `kitap+Noun+A3sg+Pnon+Acc`: "**Kitabı** okudum."

`sH` ve `yH` eklerinin kaynaştırma ünsüzü p'den sonra düşer, ikisi de `ı` olur. Kökün p'si ünlüden önce **b**'ye yumuşar. Doğru çözümü seçmek için [bağlam](./04-2-sozcuk-turu-etiketleme.md#diger-diller) gerekir.
:::

::: tip Alıştırma 6 — Soru
Üret: (a) `ev+A3pl+P1pl+Loc` (b) `araba+A3sg+P2sg+Dat` (c) `göz+A3sg+P1sg+Gen`. Çözümle: (d) `evleri`
:::

::: details Alıştırma 6 — Cevap
- (a) ev + ler + imiz + de = **evlerimizde**
- (b) araba + n (`H` ünlüden sonra düşer) + a (`y` ünsüzden sonra düşer) = **arabana**
- (c) göz + üm + ün = **gözümün**
- (d) `ev+A3pl+Pnon+Acc` ("Evleri gördüm") ve `ev+A3pl+P3sg+Nom` ("Onun evleri var"). Üçüncü çoğul iyelik (`+P3pl`, "onların evi/evleri") sunumun yalın diziliminde yoktur.
:::

## Özet {#ozet}

- Sözcük = kök + ekler. Çekim sınıfı korur, türetim çoğunlukla değiştirir.
- Bir işlemci sözlük, biçimbirim dizilimi ve yazım kurallarından oluşur.
- FSA yalnızca kabul eder, FST karşılık üretir. Tersi alınınca aynı FST iki yönde çalışır.
- Üç düzey: sözcüksel → ara (`^`, `#`) → yüzey. Kurallar kesiştirilir, sözlükle bileştirilir.
- Türkçede ek sırası sayı → iyelik → durumdur. Ünlü uyumu ve kaynaştırma yazım kurallarıyla çözülür.

## Kaynaklar

- `lec12-MorphologicalProcessing.pdf`, s. 2–33. PDF bu depoda bulunmaz. Örneklerin sözcükleri sunumdandır, alıştırmalar bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 2](https://web.stanford.edu/~jurafsky/slp3/2.pdf), s. 5–7. Taslak yalnızca biçimbirim kavramlarını anlatır, FST konusu bu bölümde yer almaz.

## İlgili konular

- [Düzenli ifadeler ve metin normalleştirme](./02-1a-duzenli-ifadeler-ve-metin-normallestirme.md)
- [Alt sözcük sözcükleme ve BPE](./02-1b-alt-sozcuk-sozcukleme-ve-bpe.md)
- [CMP711 ders dizini](./index.md)
