# MIPS Adresleme ve Bellek Erişimi

## Kısa özet

MIPS’te `lw` ve `sw` etkin adresi bir yazmaç ile işaret genişletilmiş sabitin toplamından hesaplar. Dallanma hedefi `PC + 4` değerine göre bulunurken `j` ve `jal` komutları hedefi komutun 26 bitlik adres alanından ve `PC + 4`’ün üst bitlerinden oluşturur.

## Temel kavramlar

### Veri adresleme

32 bitlik MIPS modelinde adres bir baytı gösterir ve bir sözcük dört bayttır. `lw` bir sözcüğü yazmaca yükler, `sw` bir sözcüğü belleğe yazar. Etkin bayt adresi, taban yazmacı `rs` ve 16 bitlik işaretli ofset `imm` ile hesaplanır (s. 3, 7).

$$
\text{etkin adres}=\mathrm{reg}(rs)+\mathrm{signext}_{32}(imm)
$$

Örneğin `$t1 = 4` iken `lw $s0, 4($t1)` komutu `0x00000008` adresindeki sözcüğü `$s0` yazmacına yükler. Hizalı sözcük erişimlerinde etkin adres dördün katıdır.

### Komut hedefleri

| Adresleme | Komutlar | Hedef |
| --- | --- | --- |
| Yazmaç üzerinden | `jr` | Belirtilen yazmacın değeri. |
| PC’ye göre (*PC-relative*) | `beq`, `bne` | `PC + 4` üzerine işaret genişletilmiş `imm` değerinin 4 katı eklenir. |
| Sözde doğrudan (*pseudo-direct*) | `j`, `jal` | Sırasıyla `PC + 4`’ün üst 4 biti, komutun 26 bitlik adres alanı ve `00₂` birleştirilir. |

## Çözümlü örnek

PDF’nin 7. sayfasında `0x00400024` adresindeki `beq` komutunun hedefi `0x00400034`. Komutta saklanacak ofseti bulmak için şu adımlar izlenir.

1. Taban adres `PC + 4 = 0x00400028` olur.
2. Hedeften taban çıkarılır. Fark `0xC`, yani 12 bayttır.
3. Dallanma ofseti sözcük cinsindendir. 12 bayt 3 sözcük ettiğinden 16 bitlik `imm` alanı `0x0003` olur. Geri kontrol için `0x00400028 + 4 × 3 = 0x00400034` hesaplanır.

## Kendini test et

1. `$s2 = 0x1000` iken `sw $s1, -4($s2)` komutu hangi adrese yazar?
2. `0x00400034` adresindeki `bne` komutunun hedefi `0x00400028` ise 16 bitlik `imm` alanı nedir?

::: details Yanıtlar
1. `0x0FFC`. Ofset işaretli olarak genişletilir ve tabana eklenir.
2. `PC + 4 = 0x00400038`. Fark −16 bayt, yani −4 sözcüktür. 16 bitlik ikiye tümleyen gösterim `0xFFFC` olur.
:::

## Kaynaklar

- `CMPE634_MidtermNote3-3.pdf`, s. 3 (bellek erişimi ve `lw`/`sw` örneği), s. 7 (adresleme türleri ve `beq` örneği).

## İlgili konular

- [Önbellek Mimarisi ve Adres Bitleri](./onbellek-mimarisi-ve-adres-bitleri)
- [Komut Boru Hattı ve Tehlikeler](./komut-boru-hatti-ve-tehlikeler)
