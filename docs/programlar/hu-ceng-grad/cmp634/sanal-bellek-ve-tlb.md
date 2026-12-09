# Sanal Bellek ve TLB

## Kısa özet

Sanal adres, sanal sayfa numarası (VPN) ile sayfa ofsetinden oluşur. İşlemci VPN’yi fiziksel sayfa numarasına (PPN) çevirir ve ofseti korur. TLB, daha önce elde edilmiş eşlemeleri saklayarak sayfa tablosu okumalarını azaltır.

## Temel kavramlar

### Sayfalar ve adres bitleri {#sayfalar-ve-adres-bitleri}

Bir **sayfa**, sanal adres uzayındaki sabit boyutlu bir bölgedir. Bir **sayfa çerçevesi**, fiziksel bellekte bu sayfanın yerleşebileceği eş boyutlu bölgedir. Bayt adreslenebilir bir sistemde sayfa boyutu $2^p$ bayt ise ofset $p$ bittir. $A_{\mathrm{S}}$ sanal adres, $A_{\mathrm{F}}$ fiziksel adres genişliğidir.

$$
p=\log_2(\text{sayfa boyutu, bayt}), \qquad
\text{VPN genişliği}=A_{\mathrm{S}}-p,\qquad
\text{PPN genişliği}=A_{\mathrm{F}}-p
$$

Ofseti değiştirmeden PPN ile birleştirmenin aritmetik karşılığı $\text{fiziksel adres}=\mathrm{PPN}\cdot 2^p+\text{ofset}$ olur. Bu sayfada ikili boyutlar için KiB, MiB ve GiB kullanılır. PDF aynı değerleri KB, MB ve GB ile gösterir (s. 7–8).

### TLB ve sayfa tablosu {#tlb-ve-sayfa-tablosu}

- **TLB isabeti** durumunda geçerli bir kayıt VPN ile eşleşir ve PPN doğrudan TLB’den alınır. PDF’deki iki girişli örnek tamamen ilişkilidir, dolayısıyla iki kayıt da karşılaştırılır.
- **TLB kaçırması** durumunda sayfa tablosuna bakılır. Sayfa fiziksel bellekteyse bulunan eşleme TLB’ye alınabilir ve erişim sürer.
- **Sayfa hatası** örneğin bir sayfa fiziksel bellekte bulunmadığında oluşur. İşletim sistemi geçerli bir erişim için sayfayı belleğe yükleyebilir. Böyle bir durumda normal bir TLB kaçırmasına ait süre hesabı sayfanın yüklenme maliyetini kapsamaz.

Tablodaki süreler, PDF’nin tek okumalı sayfa tablosu ve veri önbelleği bulunmayan modeli içindir (s. 8).

| Durum | Süre |
| --- | --- |
| TLB yok, sayfa bellekte | $2\cdot t_{\mathrm{MM}}$ |
| TLB isabeti | $t_{\mathrm{TLB}} + t_{\mathrm{MM}}$ |
| TLB kaçırması, sayfa bellekte | $t_{\mathrm{TLB}} + 2\cdot t_{\mathrm{MM}}$ |

$t_{\mathrm{MM}}$ bir ana bellek okumasının, $t_{\mathrm{TLB}}$ bir TLB aramasının süresidir. TLB güncellemesi için ödenecek süre modelde ayrıca sayılmaz.

## Çözümlü örnek

PDF’nin 8. sayfasındaki senaryoda sanal adres uzayı 2 GiB ($2^{31}$ bayt), fiziksel bellek 128 MiB ($2^{27}$ bayt), sayfa boyutu 4 KiB ($2^{12}$ bayt) olsun.

1. En düşük 12 bit sayfa ofsetidir. VPN 19 bit, PPN 15 bittir. Sanal sayfa sayısı $2^{19}$, fiziksel çerçeve sayısı $2^{15}$ olur.
2. `0x0000247C` adresinin en düşük üç onaltılık hanesi `0x47C` ofsetini verir. Üst bitlerden VPN `0x00002` bulunur.
3. PDF’deki TLB tablosunun 0 numaralı kaydı geçerlidir ve VPN `0x00002` ile eşleşir. Bu kayıttan PPN `0x7FFF` alınır.
4. PPN’yi 12 bit sola kaydırıp ofseti ekleyince `0x7FFF000 + 0x47C = 0x7FFF47C` fiziksel adresi elde edilir.

## Kendini test et

1. Aynı adres uzaylarında sayfa boyutu 8 KiB olursa ofset, VPN ve PPN kaç bit olur?
2. TLB’de VPN bulunamadı, sayfa tablosu geçerli bir fiziksel çerçeve gösteriyor. PDF modelinde kaç ana bellek okuması gerekir?

::: details Yanıtlar
1. $8\,\mathrm{KiB}=2^{13}$ bayt. Ofset 13 bit, VPN 18 bit, PPN 14 bittir.
2. İki okuma gerekir. Önce sayfa tablosu girdisi, ardından veri okunur.
:::

## Kaynaklar

- `CMP634_MidtermNote1.pdf`, s. 7 (sayfalama ve ikili birimler), s. 8 (alan genişlikleri, iki girişli TLB, adres çevrimi ve gecikme denklemleri).

## İlgili konular

- [Önbellek Mimarisi ve Adres Bitleri](./onbellek-mimarisi-ve-adres-bitleri)
- [Cache Performansı ve AMAT](./cache-performansi-ve-amat)
