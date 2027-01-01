# Aktarımla öğrenme

Bu sayfa `lec5-convnets.pdf` sunumunun 121–131. sayfalarını aynı sırayla anlatır. Öncesi [CNN mimarileri](./05b-cnn-mimarileri.md), devamı [Anlamsal bölütleme](./05d-anlamsal-bolutleme.md) sayfasındadır.

## Öznitelikler başka göreve geneller mi? {#genelleme}

**Aktarımla öğrenme** (*transfer learning*), bir görevde öğrenileni başka görevde kullanmaktır. Çıkış noktası şu sorudur: CNN'in öğrendiği öznitelikler başka görevlerde ve veri kümelerinde de işe yarar mı? 2013–2014'teki bir dizi çalışma "evet" yanıtını verdi (s. 122). İki kullanım yolu vardır: aktivasyonları **hazır öznitelik** saymak ve ağı **ince ayarlamak**.

## CNN aktivasyonları derin özniteliktir {#derin-oznitelik}

- **İlk katman:** Gabor benzeri kenar ve renk süzgeçleri; hemen her görüntüde geçerlidir (s. 124).
- **Üst katmanlar:** Giderek göreve özgüleşir (s. 125–126).
- **t-SNE** çizimlerinde 6. katman aktivasyonları anlamsal sınıfları ayırır, ilk katmanınkiler ayırmaz (s. 127).

## CNN ile aktarımla öğrenme {#aktarim}

Yeterince büyük veride eğitilen CNN başka görsel görevlere geneller (s. 128). Ne kadarının yeniden eğitileceğini veri miktarı belirler (s. 129):

| Yeni veri | Yapılacak |
| --- | --- |
| Az | Bütün katmanları **dondur**, yalnızca yeni softmax'ı eğit |
| Orta | Üst katmanları da eğit (**ince ayar**, *fine-tuning*) |
| Çok | Ağın çoğunu veya tamamını eğit |

İnce ayarda öğrenme oranı küçültülür: üst katmanda özgün değerin 1/10'u, ara katmanlarda 1/100'ü. Büyük adım, ön eğitimde öğrenileni bozar.

::: tip Alıştırma 1 — Soru
200 röntgen görüntün ve ImageNet'te eğitilmiş ağın var. Ne yaparsın, neyden şüphelenirsin?
:::

::: details Alıştırma 1 — Cevap
Veri az olduğu için gövde dondurulur, yalnızca son sınıflandırıcı eğitilir. Ancak alan ImageNet'ten uzaktır; son katmanın öznitelikleri uygun olmayabilir. Daha **alt** bir katmanın çıktısıyla sınıflandırıcı eğitmek denenir, veri artırma ve doğrulama kümesiyle karşılaştırılır.
:::

## Öznitelikler ne kadar aktarılabilir? {#aktarilabilirlik}

ImageNet insan yapımı nesneler (449 sınıf) ve doğal nesneler (551 sınıf) diye ikiye bölünüp bir yarıda öğrenilen ötekine aktarılır. Kaynak ve hedef görev **uzaklaştıkça** aktarım zayıflar (s. 130). Hangi görevin hangisine yardım ettiği açık araştırma konusudur (Taskonomy, s. 131).

## Özet {#ozet}

- CNN aktivasyonları genel amaçlı özniteliktir; alt katmanlar geneldir, üst katmanlar göreve özgüdür.
- Az veride gövdeyi dondur, veri arttıkça daha çok katmanı ince ayarla.
- İnce ayarda öğrenme oranı üst katmanda 1/10, ara katmanlarda 1/100 olur.
- Kaynak ve hedef görev uzaklaştıkça aktarım zayıflar.

## Kaynaklar

- `lec5-convnets.pdf`, s. 121–131. PDF bu depoda bulunmaz. Alıştırma bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 15.2](https://www.deeplearningbook.org/contents/representation.html).
- Jason Yosinski ve diğerleri, [*How transferable are features in deep neural networks?*](https://arxiv.org/abs/1411.1792), 2014. Amir Zamir ve diğerleri, [*Taskonomy*](https://arxiv.org/abs/1804.08328), 2018.

## İlgili konular

- [CNN mimarileri](./05b-cnn-mimarileri.md)
- [CNN görselleştirme ve anlama](./06a-cnn-gorsellestirme.md#gosterim)
- [Öz denetimli öğrenme](./12a-oz-denetimli-ogrenme.md#on-gorev)
- [CMP784 ders dizini](./index.md)
