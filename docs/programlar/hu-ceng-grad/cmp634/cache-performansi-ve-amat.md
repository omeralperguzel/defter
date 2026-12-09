# Cache Performansı ve AMAT

## Kısa özet

Ortalama bellek erişim süresi (AMAT), her erişimde ödenen önbellek denetim süresini ve kaçırma durumunda ödenen ek gecikmenin ağırlıklı ortalamasını toplar. Kaçırma oranını hesaplarken hangi bellek bloklarının aynı kümeye düştüğünü izlemek gerekir.

## Temel kavramlar

### Yerellik ve kaçırma türleri {#yerellik-ve-kacirma-turleri}

**Zamansal yerellik**, yakın zamanda erişilen veriye yeniden erişilme eğilimidir. **Mekânsal yerellik**, yakın adreslere erişilme eğilimidir. Bir dizinin ardışık elemanlarını okurken aynı blok içinde kalan erişimler mekânsal yerellikten yararlanır.

| Kaçırma türü | Ne zaman görülür? |
| --- | --- |
| Zorunlu (*compulsory*, *cold*) | Bellek bloğuna ilk kez erişildiğinde. |
| Kapasite (*capacity*) | Önbellek kapasitesi yeniden kullanılacak blokları tutmaya yetmediğinde. |
| Çakışma (*conflict*) | Aynı kümeye eşlenen bloklar, küme dolduğu için birbirini çıkardığında ve aynı kapasitede tam ilişkili düzen erişimi karşılayabilecekken. |

Kapasiteyi büyütmek kapasite kaçırmalarını, yol sayısını artırmak çakışma kaçırmalarını azaltabilir. Her ikisi de isabet süresini uzatabilir. Büyük bloklar yakın adresleri birlikte getirir, ancak veri kapasitesi sabitse daha az blok sığar ve blok getirme süresi artabilir. Alt bir önbellek seviyesi, üst seviyedeki bir kaçırmanın ortalama cezasını azaltabilir (s. 6–7).

### Oranlar ve AMAT {#oranlar-ve-amat}

$H$ isabet sayısı, $M$ kaçırma sayısı, $E = H + M$ toplam erişim sayısı olsun. $E$ sıfırdan büyükken isabet ve kaçırma oranları aşağıdaki denklemlerle bulunur (s. 6).

$$
HR = \frac{H}{E}, \qquad MR = \frac{M}{E} = 1 - HR
$$

$$
\mathrm{AMAT} = t_{\mathrm{cache}} + MR_{\mathrm{cache}}\cdot P_{\mathrm{miss}}
$$

$t_{\mathrm{cache}}$ önbelleğe bakma süresi, $P_{\mathrm{miss}}$ ise bu sürenin üzerine eklenen kaçırma cezasıdır. Tek önbellek ile ana bellek modelinde `CMP634_MidtermNote1.pdf`, $P_{\mathrm{miss}}=t_{\mathrm{MM}}$ alır. Aynı ifade $HR\cdot t_{\mathrm{cache}}+MR\cdot(t_{\mathrm{cache}}+t_{\mathrm{MM}})$ olarak da hesaplanabilir.

PDF’nin bellek hiyerarşisi modelinde ana bellek üzerinden devam eden erişimler de hesaba katılır (s. 6).

$$
\mathrm{AMAT}_{\mathrm{genel}} =
t_{\mathrm{cache}} + MR_{\mathrm{cache}}
\bigl(t_{\mathrm{MM}} + MR_{\mathrm{MM}}\cdot t_{\mathrm{VM}}\bigr)
$$

Burada $MR_{\mathrm{MM}}$, ana belleğe ulaşmış erişimler içindeki kaçırma oranıdır. $t_{\mathrm{VM}}$ o kaçırmayı karşılama süresidir. PDF’deki `lw`/`sw` örneğinde 2.000 erişimin 1.250’si isabettir. $HR=1250/2000$ ile %62,5, $MR=750/2000$ ile %37,5 bulunur.

## Çözümlü örnek

PDF’nin 4. sayfasındaki `0x10, 0x14, 0xF0, 0x1C` erişim dizisini, başlangıçta boş önbellekte art arda beş kez çalıştır. Doğrudan eşlemeli önbellek 8 sözcük kapasitelidir ve her blok 4 sözcük, yani 16 bayt içerir. İki küme olduğundan küme indeksi adresin 4. bitidir.

| Adres | Blok başlangıcı | Bit 4 | İlk tur | Sonraki her tur |
| --- | --- | --- | --- | --- |
| `0x10` | `0x10` | 1 | Kaçırma | İsabet |
| `0x14` | `0x10` | 1 | İsabet | İsabet |
| `0xF0` | `0xF0` | 1 | Kaçırma | Kaçırma |
| `0x1C` | `0x10` | 1 | Kaçırma | Kaçırma |

`0xF0` erişimi `0x10` bloğunu yerinden çıkarır. `0x1C` aynı bloğu geri getirir ve bir sonraki tur bu blokla başlar. İlk turda üç, sonraki dört turun her birinde iki kaçırma gerçekleşir. Toplam 20 erişimde 11 kaçırma vardır. AMAT hesabında PDF’deki 2 ns isabet süresi ve 200 ns kaçırma cezası kullanılır.

$$
MR=\frac{3+4\cdot 2}{20}=0{,}55,\qquad
\mathrm{AMAT}=2\,\mathrm{ns}+0{,}55\cdot200\,\mathrm{ns}=112\,\mathrm{ns}
$$

::: warning Kaynak düzeltmesi
PDF’nin 4. sayfasındaki tablo `0x10`, `0x14` ve `0x1C` için küme indeksini 0 gösterir. Üç adresin de 4. biti 1’dir. PDF’deki 2 kaçırma ve 22 ns sonucu, `0xF0` erişimi `0xE0` ile değiştirilirse elde edilir. Bu durumda ikinci blok küme 0’a gider.
:::

## Kendini test et

1. 80 erişimde 12 kaçırma, 3 ns isabet süresi ve 60 ns ek kaçırma cezası varsa AMAT kaçtır?
2. Çözümlü örneğin ilk turundaki `0x1C` kaçırması hangi türdedir? Neden?

::: details Yanıtlar
1. $MR=12/80=0{,}15$ ve $\mathrm{AMAT}=3+0{,}15\cdot60=12\,\mathrm{ns}$.
2. Çakışma kaçırmasıdır. `0x10` bloğu daha önce getirilmiştir. İki blok toplamda önbelleğe sığar, fakat tek yollu aynı kümeyi paylaşır.
:::

## Kaynaklar

- `CMP634_MidtermNote1.pdf`, s. 4 (erişim dizisi ve süreler), s. 5–7 (yerellik, kaçırma türleri, AMAT denklemleri ve tasarım ödünleşimleri), özellikle s. 6 (2.000 erişim örneği).

## İlgili konular

- [Önbellek Mimarisi ve Adres Bitleri](./onbellek-mimarisi-ve-adres-bitleri)
- [Sanal Bellek ve TLB](./sanal-bellek-ve-tlb)
