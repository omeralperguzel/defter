# Vadiler boyunca daha iyi en küçükler

*Exploring Landscapes for Better Minima along Valleys*, Zhao ve diğerleri, NeurIPS 2025. Derste 19 Ekim 2026'da sunuldu.

## Motivasyon {#motivasyon}

- Alışılmış eniyileyiciler bir yerel en küçüğe ulaşınca durur. Bulunan noktanın en alçak veya en iyi genelleyen nokta olduğunun güvencesi yoktur.
- Kayıp yüzeyinde, kaybın düşük ve neredeyse aynı kaldığı **vadiler** (*valleys*) vardır. Vadi boyunca ilerlenirse daha alçak ve daha **düz** (*flat*) bir nokta bulunabilir. Düz en küçükler çoğunlukla daha iyi genellemeyle ilişkilendirilir.
- Sorun **büyük yığınla** (*large batch*) eğitimde ağırlaşır: Aynı dönem sayısında çok daha az güncelleme yapılır.

## Ana fikir {#ana-fikir}

Eniyileyicinin iki işi birlikte yapması istenir: **geniş** en küçüğe yakalanmak, **keskin ve küçük** olandan kaçmak. Bunun için gradyanın değişimi hareketli ortalamayla izlenir ve gradyana eklenir:

$$
a_k=\beta_1a_{k-1}+(1-\beta_1)(g_k-g_{k-1}),\qquad g_k\leftarrow g_k+\alpha a_k
$$

Buna **E uyarlayıcısı** (*adaptor "E"*) denir. Gradyan kullanan her eniyileyiciye takılabilir: SGD'den ESGD, Adam'dan EAdam, Lamb'den **ALTO** elde edilir.

**Neden gradyan farkı?** Gradyan normunu küçültme yönü Hesse matrisini içerir: $-\nabla\lVert\nabla f\rVert^2=-2H\nabla f$. Keskin yerde $H$ büyük olduğundan adım büyür ve kaçış kolaylaşır. $H$'yi hesaplamak pahalıdır; ardışık gradyanların farkı ucuz bir yaklaşıktır:

$$
g_k-g_{k-1}\approx H(\theta_k-\theta_{k-1})
$$

| İşaret | Davranış | Bulunan nokta | Önerilen yer |
| --- | --- | --- | --- |
| $\alpha<0$ | Keşif, yavaş yakınsama | Daha düz | Büyük yığın ($\alpha=-5$, $\beta_1=0{,}99$) |
| $\alpha>0$ | Hızlanma | Daha keskin | Küçük yığın ($\alpha=0{,}5$, $\beta_1=0{,}01$) |

**Yazarların bildirdiği sonuçlar:** ResNet-50 ile ImageNet'te 32K yığında ALTO %76,70, Lamb %76,42. GPT-2'de (345M, yığın 4096) şaşkınlık 78,37'ye karşı 83,13. CIFAR-100'de (ResNet-20, yığın 16384) %57,78'e karşı %56,06.

## Dersle ilişkisi {#dersle-iliskisi}

- [Momentum](../04c-eniyileme.md#momentum) gradyanın ortalamasını tutar; burada gradyan **farkının** ortalaması da tutulur. Nesterov gibi yönün nasıl değiştiğinden yararlanır.
- [Kayıp yüzeyi](../04c-eniyileme.md#kayip-yuzeyi) ve eyer noktası tartışmasının devamıdır; "durduğumuz yer iyi mi?" sorusunu sorar.
- [İkinci derece yöntemlerle](../04c-eniyileme.md#ikinci-derece) bağı, $H$'yi kurmadan eğrilik bilgisi kullanmasıdır. Ek bellek parametre sayısı kadardır.
- Lamb, Adam adımını katman başına $\lVert\theta\rVert/\lVert r\rVert$ ile ölçekler. ALTO bu ölçeklemeyi korur.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

**Yazarların belirttiği sınırlar:** İki yeni üst parametre ($\alpha$, $\beta_1$) gelir ve en iyi değerleri göreve göre değişir. Küçük yığında kazanç azdır.

**Değerlendirmemiz:**

- Güçlü: Tek satırlık bir değişikliktir, var olan eniyileyicilere eklenir. Yakınsama ispatı ve ablasyon verilmiştir.
- Zayıf: Kazanç her ayarda yoktur. Kendi tablolarında küçük yığınla SGD, CIFAR-10'da (%91,85'e karşı %91,24) ve ImageNet'te (%70,64'e karşı %69,95) öndedir.
- Zayıf: Büyük yığın kazançlarının bir bölümü küçüktür; ImageNet'te 0,14 ile 0,43 puan arasındadır.
- Dikkat: Düzlük ile genelleme arasındaki ilişki bir eğilimdir, kesin kural değildir. Yazarlar da küçük yığında daha keskin sonuç veren $\alpha>0$'ı önerir.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
$g_k-g_{k-1}$ neden eğrilik bilgisi taşır? Neden $H$ doğrudan hesaplanmaz?
:::

::: details Cevap 1
Gradyanın birinci dereceden açılımı $\nabla f(\theta_k)\approx\nabla f(\theta_{k-1})+H(\theta_k-\theta_{k-1})$ verir. Fark, $H$ ile son adımın çarpımıdır. $d$ parametre için $H$ $d^2$ öğe ister; fark ise $d$ öğeyle elde edilir.
:::

::: tip Soru 2
Yöntem neden en çok büyük yığında işe yarar?
:::

::: details Cevap 2
Büyük yığında güncelleme sayısı azdır ve gradyan gürültüsü düşüktür. Gürültünün sağladığı kendiliğinden keşif azalır, E bunu bilerek ekler. Gürültü az olduğu için gradyan farkı da güvenilirdir. Küçük yığında fark gürültüyle dolar, büyük $\beta_1$ kullanılamaz.
:::

## Özet {#ozet}

Gradyan farkının hareketli ortalaması gradyana eklenir. $\alpha<0$ ise eniyileyici vadi boyunca keşfi sürdürür ve daha düz noktalar bulur. En belirgin kazanç büyük yığındadır.

## Kaynaklar

- Tong Zhao ve diğerleri, [*Exploring Landscapes for Better Minima along Valleys*](https://arxiv.org/abs/2510.27153), NeurIPS 2025. Yöntem s. 2–5, deneyler s. 7–9, sınırlılıklar s. 10. Sayılar Tablo 3, 4 ve 5'ten alınmıştır.
- Sorular bu not için yazılmıştır.

## İlgili konular

- [Eniyileme](../04c-eniyileme.md)
- [Sayısal hesaplama](../00c-sayisal-hesaplama.md)
- [CMP784 ders dizini](../index.md)
