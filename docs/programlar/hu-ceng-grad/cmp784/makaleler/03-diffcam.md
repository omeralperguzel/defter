# DiffCAM

*DiffCAM: Data-Driven Saliency Maps by Capturing Feature Differences*, Li ve diğerleri, CVPR 2025, s. 10327–10337. Derste 2 Kasım 2026'da sunuldu.

::: warning Bu sayfa eksik
Makalenin tam metnine erişilemedi. Sayfa yalnızca **yayımlanmış özete** dayanır. Ağırlık formülü, deney düzeni, sayısal sonuçlar ve yazarların belirttiği sınırlar burada yoktur. Sınavdan önce [makalenin kendisini](https://openaccess.thecvf.com/content/CVPR2025/html/Li_DiffCAM_Data-Driven_Saliency_Maps_by_Capturing_Feature_Differences_CVPR_2025_paper.html) oku.
:::

## Motivasyon {#motivasyon}

- Sağlık, finans ve özerk sistemler gibi alanlarda modelin kararını açıklamak gerekir. **Belirginlik haritası** (*saliency map*) bunun yollarından biridir.
- Özete göre var olan CAM yöntemleri, öznitelik önemini çoğunlukla **karar sınırının gradyanından** kestirir. Açıklama böylece sınıflandırıcıya ve tahmine bağlanır.

## Ana fikir {#ana-fikir}

Önem, karar sınırı yerine **gerçek veri dağılımına** göre ölçülür:

- Bir **başvuru sınıfından** (*reference class*) örnekler alınır.
- Hedef örneğin öznitelikleri bu örneklerinkiyle karşılaştırılır.
- Hedefi başvurudan en çok **ayıran** öznitelikler önemli sayılır.

"Model bu sınıfa neden karar verdi?" sorusunun yerini "bu örnek, şu örneklerden nesiyle ayrılıyor?" sorusu alır.

**Yazarların bildirdiği sonuç:** Özet, yöntemin karar sınırına ve tahmin sonucuna dayanmadığını, bu yüzden temel modeller dâhil daha çok modele uygulanabildiğini ve farklı veri kümelerinde üstün başarım gösterdiğini söyler. Özette sayı verilmez.

## Dersle ilişkisi {#dersle-iliskisi}

| Yöntem | Kanal önemi nereden gelir? |
| --- | --- |
| [CAM](../06a-cnn-gorsellestirme.md#cam) | Son doğrusal katmanın sınıf ağırlıkları |
| [Grad-CAM](../06a-cnn-gorsellestirme.md#cam) | Sınıf puanının gradyanı |
| DiffCAM | Hedef ile başvuru örneklerinin öznitelik farkı |

- CAM belirli bir mimari, Grad-CAM türevi alınabilir bir puan ister. DiffCAM'in bildirdiği kazanç, sınıf puanına gerek duymamasıdır.
- Bu özellik, sınıflandırıcı başlığı olmayan [öz-denetimli](../12b-karsitsal-ogrenme-mae-ve-clip.md) kodlayıcılar için anlamlıdır.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

Aşağıdakiler özete dayanan kendi değerlendirmemizdir. Makalede ele alınmış olabilir.

- Güçlü: Açıklama karşılaştırmalıdır ve sınıflandırıcı gerektirmez.
- Sorulması gereken: Sonuç başvuru örneklerinin seçimine ne kadar duyarlı? Yanlı bir başvuru kümesi yanlı açıklama verebilir.
- Sorulması gereken: Harita modelin **kararını** mı, yoksa öznitelik uzayındaki **farkı** mı açıklıyor? İkisi aynı olmak zorunda değildir.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
Karar sınırına dayalı açıklama ile veriye dayalı açıklama arasındaki fark nedir?
:::

::: details Cevap 1
Birincisi sınıf puanını en çok neyin değiştirdiğini ölçer; sınıflandırıcıya ve seçilen sınıfa bağlıdır. İkincisi örneğin özniteliklerini başka örneklerinkiyle karşılaştırır; sınıflandırıcı istemez, ama başvuru kümesine bağlıdır.
:::

::: tip Soru 2
Sınıf başlığı olmayan bir kodlayıcıda Grad-CAM neden doğrudan kullanılamaz?
:::

::: details Cevap 2
Grad-CAM bir sınıf puanının gradyanını alır. Başlık yoksa türevi alınacak sınıf puanı da yoktur. Öznitelik farkına dayanan bir yöntem böyle bir puana gerek duymaz.
:::

## Özet {#ozet}

DiffCAM öznitelik önemini karar sınırının gradyanı yerine hedef örnek ile başvuru sınıfının örnekleri arasındaki farktan çıkarır. Ayrıntılar için makalenin tam metni gerekir.

## Kaynaklar

- Xingjian Li ve diğerleri, *DiffCAM: Data-Driven Saliency Maps by Capturing Feature Differences*, CVPR 2025. Yalnızca [özeti](https://mlanthology.org/cvpr/2025/li2025cvpr-diffcam) kullanılmıştır.
- Sorular bu not için yazılmıştır.

## İlgili konular

- [CNN görselleştirme ve anlama](../06a-cnn-gorsellestirme.md)
- [CMP784 ders dizini](../index.md)
