# Önbellek Mimarisi ve Adres Bitleri

## Kısa özet

Bellek adresinin düşük bitleri blok içindeki konumu, sonraki bitleri önbellek kümesini, kalan yüksek bitleri ise etiketi belirler. Önbellek seçilen kümedeki geçerli blokların etiketlerini karşılaştırarak isabeti saptar.

## Temel kavramlar

### Kapasite, blok ve küme

Kaynakta (s. 1–2) varsayılan MIPS modeli 32 bit adresli ve bayt adreslenebilir. Bir sözcük (*word*) 4 bayt, yani 32 bittir. $C$ veri kapasitesini, $b$ blok boyutunu gösterir. İkisi de sözcük cinsindendir. $N$ küme başına yol sayısıdır.

$$
B = \frac{C}{b}, \qquad S = \frac{B}{N} = \frac{C}{bN}
$$

$B$ toplam blok sayısı, $S$ küme sayısıdır. $C$ sadece veri kapasitesini sayar. Etiket ve geçerlilik bitleri donanımda ayrıca yer kaplar.

### Adres alanları {#adres-alanlari}

Tablo en düşük bitten en yüksek bite doğru sıralanmıştır. Blok ve küme sayılarının ikinin kuvveti olduğu düzeni kullanır.

| Alan | Bit sayısı | Görevi |
| --- | --- | --- |
| Bayt ofseti (*byte offset*) | $\log_2 4 = 2$ | Sözcük içindeki baytı seçer. Hizalı `lw` ve `sw` erişimlerinde iki bit de sıfırdır. |
| Blok içi sözcük ofseti (*block offset*) | $\log_2 b$ | Blok içindeki sözcüğü seçer. $b = 1$ ise alan yoktur. |
| Küme indeksi (*set index*) | $\log_2 S$ | Aranacak kümeyi seçer. $S = 1$ ise alan yoktur. |
| Etiket (*tag*) | $32 - (2 + \log_2 b + \log_2 S)$ | Kümedeki bloğun aranan adrese ait olup olmadığını belirler. |

Seçilen kümede en az bir yolun geçerlilik biti $V = 1$ ve etiketi adresin etiketiyle aynıysa erişim isabettir (*hit*). Diğer durumda erişim kaçırmadır (*miss*). Küme seçildikten sonra birden çok yol paralel karşılaştırılabilir.

### Önbellek düzenleri {#onbellek-duzenleri}

| Düzen | Yerleştirme | $C = 8$ sözcük için örnek |
| --- | --- | --- |
| Doğrudan eşlemeli (*direct mapped*) | Her kümede tek yol vardır. | $b = 1$ için 8 küme, 3 indeks biti ve 27 etiket biti. |
| Küme ilişkili (*set associative*) | Bir blok kendi kümesindeki $N$ yoldan birine yerleşebilir. | $b = 1$, $N = 2$ için 4 küme, 2 indeks biti ve 28 etiket biti. |
| Tam ilişkili (*fully associative*) | Tüm yollar tek kümededir. | $b = 1$, $N = 8$ için 1 küme, 0 indeks biti ve 30 etiket biti. |

## Çözümlü örnek

PDF’nin 5. sayfasındaki `0x8000009C` adresini kullan. $C = 8$, $b = 4$, $N = 1$ olduğundan blok 16 bayt, önbellek 2 blok ve 2 kümedir.

| Alan | Adres bitleri | Adresten okunan değer |
| --- | --- | --- |
| Etiket | `[31:5]` | `0x04000004` |
| Küme indeksi | `[4]` | `1` |
| Blok içi sözcük ofseti | `[3:2]` | `11₂ = 3` |
| Bayt ofseti | `[1:0]` | `00₂ = 0` |

Şu işlemler aynı ayrıştırmayı doğrular. Adresi 5 bit sağa kaydırınca etiket, 4 bit sağa kaydırıp düşük biti alınca küme indeksi elde edilir. Adresin düşük dört bitini sıfırlayınca blok başlangıcı `0x80000090` olur. Erişim bu bloğun dördüncü sözcüğüne gider. Küme 1’de etiket eşleşmesi ve $V = 1$ ise isabet olur.

## Kendini test et

1. $C = 8$, $b = 1$, $N = 4$ için kaç küme, kaç etiket biti ve kaç blok içi sözcük ofseti biti vardır?
2. Örnekteki 16 baytlık bloklarla `0x14` adresinin blok başlangıcı, küme indeksi ve sözcük ofseti nedir?

::: details Yanıtlar
1. $B = 8$ ve $S = 2$. Etiket 29 bit, küme indeksi 1 bit, blok içi sözcük ofseti 0 bittir.
2. Blok başlangıcı `0x10`, küme indeksi 1, sözcük ofseti 1’dir. Küme indeksini `0x14` adresinin 4. biti verir.
:::

## Kaynaklar

- `CMP634_MidtermNote1.pdf`, s. 1–2 (parametreler, bit formülleri ve isabet koşulu), s. 3–5 (önbellek düzenleri, `0x8000009C` ve bit ayrıştırması).

## İlgili konular

- [Cache Performansı ve AMAT](./cache-performansi-ve-amat)
- [Sanal Bellek ve TLB](./sanal-bellek-ve-tlb)
- [MIPS Adresleme ve Bellek Erişimi](./mips-adresleme-ve-bellek-erisimi)
