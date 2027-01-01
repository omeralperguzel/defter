# Çekişmeli örnekler

Bu sayfa `lec6-understanding_convnets.pdf` sunumunun 140–180. sayfalarını aynı sırayla anlatır. Devamı [RNN ve uygulamaları](./07a-rnn-ve-uygulamalari.md) sayfasındadır.

## Derin ağları kandırmak ve çekişmeli örnekler {#kandirmak}

Görselleştirmedeki yöntem, yani gradyanla **girdiyi** değiştirmek, kötüye de kullanılabilir (s. 142):

- **Kandırıcı görüntü:** İnsana gürültü gibi görünen ama ağın %99,6'dan fazla güvenle sınıflandırdığı görüntü (s. 151–152).
- **Çekişmeli örnek** (*adversarial example*): Gözle fark edilmeyecek kadar az değiştirilmiş ama yanlış sınıflandırılan görüntü (s. 143, 150).

Tarif (s. 143): Herhangi bir görüntüden başla, bir hedef sınıf seç, görüntüyü gradyan çıkışıyla o sınıfın puanını artıracak biçimde değiştir, ağ kanınca dur.

| Saldırı (s. 147–148) | Bilinenler |
| --- | --- |
| **Beyaz kutu** | Mimari, ağırlıklar, gradyanlar |
| **Kara kutu** | Yalnızca girdi ve çıktı |

Kara kutu saldırısı mümkündür, çünkü çekişmeli örnekler modeller arasında **aktarılır**: saldırgan kendi modelinde örnek üretip ötekine verir. **Saldırı kolay, savunma zordur** (s. 146).

Saldırı **hedefli** (belirli bir yanlış sınıf) veya **hedefsiz** (herhangi bir yanlış sınıf) olabilir.

## Çekişmeli örnekler neden vardır? {#neden}

Yalnızca derin ağlara özgü değildir; doğrusal modeller, SVM, karar ağacı ve k-NN de kandırılır (s. 153–154). İlk kuşku aşırı uyumdu (s. 165). Yaygın açıklama ise **aşırı doğrusallıktır** (s. 166–167): ReLU, maxout ve dikkatle ayarlanmış sigmoidlerle ağlar girdiye göre parçalı doğrusaldır; veriden uzaklaştıkça güvenleri artmaya devam eder.

::: tip Örnek 1 — Soru
Lojistik regresyon, $b=0$:

$x=(2,-1,3,-2,2,2,1,-4,5,1)$, $w=(-1,-1,1,-1,1,-1,1,1,-1,1)$.

Her girdiyi 0,5 değiştirerek modeli kandır (s. 155–160).
:::

::: info Örnek 1 — Cevap
Başta $w^\top x=-3$, $P(y=1)=\sigma(-3)\approx0{,}047$. Model %95 güvenle 0 sınıfı der.

Puanı en hızlı artırmak için her $x_i$, $w_i$'nin **işareti** yönünde 0,5 kaydırılır:

$x'=(1{,}5;\,-1{,}5;\,3{,}5;\,-2{,}5;\,2{,}5;\,1{,}5;\,1{,}5;\,-3{,}5;\,4{,}5;\,1{,}5)$

$w^\top x'=-3+0{,}5\cdot10=2$, $P(y=1)=\sigma(2)\approx\mathbf{0{,}88}$. Karar tersine döndü.
:::

**Genelleme:** $\eta=\epsilon\operatorname{sign}(w)$ için

$$
w^\top(x+\eta)=w^\top x+\epsilon\lVert w\rVert_1
$$

Her girdi en çok $\epsilon$ değişir ama etki **boyutla** büyür. 10 boyutta 0,5 gerekirken $224\times224\times3=150\,528$ boyutta çok daha küçük bir değişim yeter (s. 160).

::: tip Alıştırma 1 — Soru
$\lvert w_i\rvert=0{,}01$ olan 150.528 boyutlu doğrusal modelde puanı 5 artırmak için $\epsilon$ ne olmalı? Pikseller $[0,1]$ aralığında.
:::

::: details Alıştırma 1 — Cevap
$\lVert w\rVert_1=1505{,}28$. $\epsilon=5/1505{,}28\approx\mathbf{0{,}0033}$. Bu, 8 bitlik görüntüde $0{,}0033\cdot255\approx0{,}85$ yoğunluk düzeyidir; **gözle görülmez**.
:::

## Hızlı gradyan işareti yöntemi (FGSM) {#fgsm}

**Hızlı gradyan işareti yöntemi** (*fast gradient sign method*), kaybı bulunulan noktada doğrusal sayar (s. 168–169):

$$
\max_{\tilde x}\;J(x,\theta)+(\tilde x-x)^\top\nabla_xJ(x)\quad\text{koşul: }\lVert\tilde x-x\rVert_\infty\le\epsilon
$$

Çözüm her pikseli sınıra kadar, gradyanın işareti yönünde iter:

$$
x^{\text{adv}}=x+\epsilon\operatorname{sign}\big(\nabla_xJ(x,y_\text{doğru})\big)
$$

Örnek: "panda" (%57,7) görüntüsüne $\epsilon=0{,}007$ eklenince "gibon" (%99,3) olur.

![Panda örneğinde FGSM: görüntü, gradyan işareti ve sonuç](./gorseller/06-02-fgsm.svg)

**Kaynaktan fark:** 169. sayfadaki not $J$'yi "doğru etiketin puanı" diye açıklar. Artı işaretiyle kullanılan $J$ **kayıptır**; puan olsaydı gradyan yönünde gitmek doğru sınıfı güçlendirirdi.

::: tip Alıştırma 2 — Soru
Neden gradyanın kendisi değil **işareti** kullanılır? Hedefli saldırı için formül nasıl değişir?
:::

::: details Alıştırma 2 — Cevap
Kısıt $L_\infty$ normundadır: her piksel bağımsız olarak en çok $\epsilon$ değişebilir. Doğrusal amacın en büyüğü her piksel sınırdayken elde edilir. Kısıt $L_2$ olsaydı çözüm $\epsilon\frac{\nabla J}{\lVert\nabla J\rVert_2}$ olurdu.

Hedefli saldırıda hedef sınıfın kaybı **azaltılır**: $x-\epsilon\operatorname{sign}(\nabla_xJ(x,y_\text{hedef}))$.
:::

## Gerçek dünyada saldırılar {#gercek-dunya}

- Uzaktan hizmet veren sınıflandırıcılar ve kötü amaçlı yazılım algılayıcıları kandırıldı (s. 171).
- Yazdırılıp kamerayla yeniden çekilen örnekler çalışmayı sürdürdü (s. 172).
- DUR levhasına yapıştırılan çıkartmalar YOLO'yu yanılttı (s. 174).
- Ses tanıma sistemine insanın duymadığı başka bir tümce "söyletildi" (s. 175).
- Bazı örnekler kısa süre bakan insanı da yanıltır (s. 170).

## Başarısız savunmalar {#savunma}

Çoğu denendi, **yetmedi** (s. 176): ağırlık sönümü, seyreltme, topluluk, sınamada veya eğitimde gürültü, otokodlayıcıyla temizleme, üretici ön eğitim, farklı doğrusal olmayan birimler. Ortak neden: Saldırgan savunmayı bildiğinde ona göre yeni örnek üretebilir.

## Çekişmeli eğitim {#cekismeli-egitim}

**Çekişmeli eğitim** (*adversarial training*, s. 177): Eğitim sırasında çekişmeli örnek üretilir ve **özgün etiketiyle** eğitime katılır:

$$
\tilde J=\alpha J(x,y)+(1-\alpha)\,J\big(x+\epsilon\operatorname{sign}(\nabla_xJ),\,y\big)
$$

### Sanal çekişmeli eğitim {#sanal-cekismeli}

**Sanal çekişmeli eğitim** (*virtual adversarial training*, s. 178): Etiket **gerekmez**. Modelin kendi tahmini alınır, tahmini en çok değiştirecek sapma bulunur ve yeni tahminin eskisiyle aynı kalması istenir. Yarı denetimli öğrenmeye uygundur.

Sonuçlar (s. 179–180): Temiz veride eğitilen ağ çekişmeli örneklerde neredeyse tümüyle yanılır; çekişmeli eğitim bu hatayı büyük ölçüde indirir. Doğrusal modeller basamak fonksiyonu öğrenemediği için daha az yararlanır; onlarda etkisi ağırlık sönümüne benzer. k-NN'de aşırı uyuma yol açar.

::: tip Alıştırma 3 — Soru
Çekişmeli eğitim ile veri artırma arasındaki fark nedir? Neden bedeli yüksektir?
:::

::: details Alıştırma 3 — Cevap
Veri artırma **rastgele** ve modelden bağımsız dönüşüm kullanır. Çekişmeli eğitim o anki modele göre **en kötü** sapmayı arar; model değiştikçe örnekler de değişir.

Örnek üretmek her adımda ek ileri ve geri geçiş ister. Ayrıca model genellikle yalnızca eğitimde kullanılan saldırı türüne dayanıklı olur.
:::

## Özet {#ozet}

- Girdiyi gradyanla değiştirmek, gözle görülmeyen değişimle ağı kandırır.
- Temel neden doğrusallık ve yüksek boyut: etki $\epsilon\lVert w\rVert_1$.
- FGSM: $x+\epsilon\operatorname{sign}(\nabla_xJ)$, $L_\infty$ kısıtının çözümü.
- Örnekler modeller arasında aktarılır, kara kutu saldırı bu yüzden mümkündür.
- En etkili yalın savunma çekişmeli eğitimdir; sanal türü etiket istemez.

## Kaynaklar

- `lec6-understanding_convnets.pdf`, s. 140–180. PDF bu depoda bulunmaz. Örnek 1 sunumdan alınmış ve yeniden hesaplanmıştır. Alıştırmalar bu not için yazılmıştır.
- Ian Goodfellow, Yoshua Bengio ve Aaron Courville, [*Deep Learning*](https://www.deeplearningbook.org/), MIT Press, 2016, [Bölüm 7.13](https://www.deeplearningbook.org/contents/regularization.html).
- Ian Goodfellow ve diğerleri, [*Explaining and Harnessing Adversarial Examples*](https://arxiv.org/abs/1412.6572), 2014.

## İlgili konular

- [CNN görselleştirme ve anlama](./06a-cnn-gorsellestirme.md)
- [Düzenlileştirme](./04b-duzenlilestirme.md)
- [GAN temelleri](./10a-gan-temelleri.md)
- [CMP784 ders dizini](./index.md)
