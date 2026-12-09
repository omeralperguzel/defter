# Komut Boru Hattı ve Tehlikeler

## Kısa özet

Beş aşamalı MIPS boru hattı, birden çok komutun farklı aşamalarını aynı çevrimde yürütür. Bir komutun ihtiyaç duyduğu veri zamanında hazır olmazsa veri yönlendirme (*forwarding*) veya bekletme (*stall*) kullanılır. Dallanma kararı geç gelirse yanlış yoldaki komutlar iptal edilebilir.

## Temel kavramlar

### Beş aşama ve süre

| Aşama | İş |
| --- | --- |
| IF (*Fetch*) | Komut bellekten alınır. |
| ID (*Decode*) | Komut çözülür ve kaynak yazmaçlar okunur. |
| EX (*Execute*) | ALU işlemi veya etkin adres hesabı yapılır. |
| MEM (*Memory*) | Gerekiyorsa veri belleğine erişilir. |
| WB (*Writeback*) | Gerekiyorsa sonuç yazmaca yazılır. |

Bekletme ve yanlış yoldaki komutlar yoksa ilk komut beş çevrimde tamamlanır. Sonraki her komut bir çevrim ekler ve $n$ komut $n+4$ çevrim sürer. Genel yürütme süresi, komut sayısı $n$, ortalama çevrim sayısı $\mathrm{CPI}$ ve saat periyodu $T_c$ ile hesaplanır (s. 1–2).

$$
t_{\mathrm{yurutme}}=n\cdot\mathrm{CPI}\cdot T_c
$$

### Veri ve denetim tehlikeleri

- **ALU sonucuna bağımlılık.** Sonuç EX sonunda hazırsa bir sonraki komutun EX aşamasına yazmaç dosyasına geri yazılmasını beklemeden yönlendirilebilir.
- **Yükleme-kullanma tehlikesi (*load-use hazard*).** Hemen sonraki komut, `lw` sonucunu EX aşamasında ister. Veri ancak `lw` komutunun MEM aşamasının sonunda hazırdır. Kaynaktaki boru hattı bir çevrim bekler.
- **Denetim tehlikesi (*control hazard*).** Dallanma hedefi veya kararı belli olmadan sıradaki komutlar çekilebilir. PDF’nin örnek tasarımında kararın MEM’den ID’ye taşınması, yanlış yol çekilmişse iptal edilen komut sayısını üçten bire indirir (s. 3–4).

## Çözümlü örnek

PDF’nin 3. sayfasındaki `lw $s0, 40($0)` komutunu izleyen `and $t0, $s0, $s1` komutunu ele al. `and` işlemi `$s0`’ı her iki komutun aşamaları örtüşürken kullanmak ister.

| Komut | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `lw` | IF | ID | EX | MEM | WB | | |
| `and` | | IF | ID | ID (bekleme) | EX | MEM | WB |

`lw` veriyi 4. çevrimin sonunda üretir. `and` komutunun EX aşaması 5. çevrime kaydırılınca veri MEM/WB yazmacından yönlendirilebilir. İki komutun toplamı, bir bekleme çevrimiyle $2+4+1=7$ çevrimdir.

## Kendini test et

1. `lw` yerine `add $s0, $s2, $s3` kullanılırsa `and` için bekleme gerekir mi?
2. Aynı boru hattında 10 komut yürütülüyor. İki bağımsız yükleme-kullanma beklemesi ve başka gecikme yoksa toplam çevrim sayısı nedir?

::: details Yanıtlar
1. Gerekmez. `add` sonucu 3. çevrimin sonunda hazırdır ve `and` komutunun 4. çevrimdeki EX aşamasına yönlendirilebilir.
2. $10 + 4 + 2 = 16$ çevrim.
:::

## Kaynaklar

- `CMPE634_MidtermNote2.pdf`, s. 1–2 (aşamalar ve yürütme süresi), s. 3 (yükleme-kullanma zamanlama diyagramı), s. 3–4 (denetim tehlikesi).

## İlgili konular

- [MIPS Adresleme ve Bellek Erişimi](./mips-adresleme-ve-bellek-erisimi)
- [Cache Performansı ve AMAT](./cache-performansi-ve-amat)
