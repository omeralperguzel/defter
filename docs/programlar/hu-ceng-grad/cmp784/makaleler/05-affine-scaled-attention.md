# Affine-Scaled Attention

*Affine-Scaled Attention: Towards Flexible and Stable Transformer Attention*, Bae, Park ve diğerleri, ICML 2026. Derste 16 Kasım 2026'da sunuldu.

## Motivasyon {#motivasyon}

- Softmax dikkat ağırlıklarının **toplamını 1'e** sabitler. Hiçbir belirteç ilgili değilse bile model ağırlığı bir yere dağıtmak zorundadır.
- Model çoğu kez fazla ağırlığı ilk belirtece yığar. Buna **dikkat çukuru** (*attention sink*) davranışı denir.
- Önceki çözümler sınırlıdır: Paydaya $e^{s}$ eklemek toplamı 1'in altına indirir, ama $s$ girdiye bağlı değildir. **Kapılı dikkat** (*gated attention*) yalnızca çıktıyı ölçekler, ağırlıklara dokunmaz.

## Ana fikir {#ana-fikir}

Softmax çıktısına girdiye bağlı bir ölçek ve bir kayma uygulanır:

$$
\text{Attn}(Q,K,V,X)=\Big[\alpha(X)\,\text{softmax}\Big(\frac{QK^\top}{\sqrt{d_k}}\Big)+\beta(X)\Big]V
$$

$$
\alpha(X)=\phi(W_\alpha X),\qquad \beta(X)=\frac{\alpha_{\text{ma}}-\alpha(X)}{N}
$$

$N$ anahtar sayısı, $\alpha_{\text{ma}}$ ise $\alpha$'nın eğitim boyunca tutulan üstel hareketli ortalamasıdır ($\rho=0{,}9$). $\phi$ için sigmoid yerine $[-5,5]$ aralığında doğrusal, dışında 0 ve 1'e kırpılan bir fonksiyon seçilir; sigmoid uçlarda doyar.

| | Ağırlık toplamı | Girdiye bağlı mı? |
| --- | --- | --- |
| Softmax | 1 | Hayır |
| Dikkat çukuru | 1'den küçük | $s$ bağlı değil |
| Affine-Scaled | Değişebilir | Evet |

::: tip Örnek — Soru
Softmax çıktısı $(0{,}7;\ 0{,}1;\ 0{,}1;\ 0{,}1)$, $\alpha=0{,}6$, $\alpha_{\text{ma}}=0{,}8$, $N=4$. Yeni ağırlıkları ve toplamı bul.
:::

::: info Örnek — Cevap
$\beta=(0{,}8-0{,}6)/4=0{,}05$. Ağırlıklar $(0{,}47;\ 0{,}11;\ 0{,}11;\ 0{,}11)$, toplam $0{,}80$.

En büyük ağırlığın en küçüğe oranı 7'den yaklaşık 4,3'e iner: dağılım yumuşar.
:::

**Yazarların bildirdiği sonuçlar:** 3B öğrenci modelde ortalama doğruluk %62,4 (softmax %60,8, çukur %61,6), C4 şaşkınlığı 40,8 (44,9 ve 48,5). Ek parametre 2,1M. Kapılı dikkatle birlikte %63,1.

## Dersle ilişkisi {#dersle-iliskisi}

- [Ölçeklenmiş nokta çarpımı dikkati](../08b-transformer-ve-dogrusal-dikkat.md#transformer) yalnızca son adımda değişir; $Q$, $K$, $V$ aynıdır.
- $\alpha$, [LSTM kapısı](../07c-lstm-ve-gru.md#lstm) gibi girdiden hesaplanan bir çarpandır.
- Ölçek, kayma ve hareketli ortalama kullanması [yığın normalleştirmeyi](../04a-aktivasyon-baslatma-ve-normallestirme.md#yigin-normallestirme) andırır. Orada $\gamma$ ve $\beta$ sabit parametredir, burada girdiden hesaplanır.
- Eğitim, büyük modelden küçüğe **bilgi damıtma** (*knowledge distillation*) ile yapılır.

## Güçlü ve zayıf yanlar {#guclu-ve-zayif-yanlar}

**Yazarların belirttiği sınırlar:** Yalnızca damıtmayla ve 0,5B–3B ölçeğinde denenmiştir. Çapraz entropiyle baştan ön eğitim ve daha büyük modeller sınanmamıştır.

**Değerlendirmemiz:**

- Güçlü: Çok az parametre ekler, her dikkat katmanına takılır, kapılı dikkatle birlikte kullanılabilir.
- Zayıf: Kazançlar küçüktür (ortalama 0,5–1,6 puan) ve her görevde yoktur: 1B ve 3B modelde PIQA, 1B modelde BoolQ gerilemiştir.
- Dikkat: $\alpha>\alpha_{\text{ma}}$ ise $\beta<0$ olur. Softmax ağırlığı küçük olan belirteçler **negatif** ağırlık alabilir; sonuç artık olasılık dağılımı değildir.

## Olası sınav soruları {#olasi-sinav-sorulari}

::: tip Soru 1
$\beta$ bütün $N$ anahtara eklenirse ağırlık toplamı neye eşittir? Bunu yorumla.
:::

::: details Cevap 1
$$
\sum_i\Big(\alpha s_i+\frac{\alpha_{\text{ma}}-\alpha}{N}\Big)=\alpha+\alpha_{\text{ma}}-\alpha=\alpha_{\text{ma}}
$$

Toplam, o anki $\alpha$'dan bağımsızdır. $\alpha$ toplamı değil, softmax ile düzgün dağılım arasındaki **karışımı** ayarlar.

Yazarların şekli ise toplamın sorgudan sorguya değiştiğini gösterir. Olası bir açıklama nedensel maskedir: Yalnızca $i<N$ anahtar görülürse toplam $\alpha+\frac iN(\alpha_{\text{ma}}-\alpha)$ olur ve $\alpha$'ya bağlı kalır. Metin bu ayrıntıyı belirtmez.
:::

::: tip Soru 2
Kapılı dikkat de çıktıyı küçültebilir. Neden aynı şey değildir?
:::

::: details Cevap 2
Kapı, ağırlıklı toplam alındıktan **sonra** çıktıyı çarpar. Belirteçlerin birbirine göre ağırlığı değişmez. Affine-Scaled Attention $\beta$ sayesinde ağırlıkların oranını da değiştirir.
:::

## Özet {#ozet}

Softmax'ın birim toplam kısıtı, girdiye bağlı ölçek ve kaymayla gevşetilir. İlk belirtece yığılma azalır, dikkat entropisi artar, eğitim kaybı biraz düşer.

## Kaynaklar

- Jeongin Bae, Baeseong Park ve diğerleri, [*Affine-Scaled Attention: Towards Flexible and Stable Transformer Attention*](https://arxiv.org/abs/2602.23057), ICML 2026. Yöntem s. 4–5, sonuçlar Tablo 1 ve 2, aktivasyon ve sınırlılıklar s. 8.
- Örnek ve sorular bu not için yazılmıştır.

## İlgili konular

- [Transformer ve doğrusal dikkat](../08b-transformer-ve-dogrusal-dikkat.md)
- [Dikkat mekanizmaları](../08a-dikkat-mekanizmalari.md)
- [CMP784 ders dizini](../index.md)
