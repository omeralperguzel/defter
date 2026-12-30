# Yazım düzeltme ve gürültülü kanal

Bu sayfa `lec04-1-SpellingCorrection.pdf` sunumunu aynı sırayla anlatır.

## Yazım görevleri {#yazim-gorevleri}

- **Hata saptama:** Yanlış yazılmış sözcüğü bulma.
- **Hata düzeltme:** Kendiliğinden düzeltme (*autocorrect*, `hte` → `the`), tek öneri veya öneri listesi verme (s. 2).

### Hata türleri {#hata-turleri}

| Tür | Sonuç | Örnek |
| --- | --- | --- |
| Sözcük olmayan hata (*non-word error*) | Sözlükte yok | `graffe` → `giraffe` |
| Gerçek sözcük hatası (*real-word error*), tuşlama | Başka bir sözcük | `three` → `there` |
| Gerçek sözcük hatası, bilişsel (eş sesli) | Başka bir sözcük | `piece` → `peace`, `too` → `two` |

Kaynak: s. 3.

- **Sözcük olmayan hatalarda** sözlükte bulunmayan her sözcük hatadır. Yazılışı benzeyen gerçek sözcükler aday olur. En kısa ağırlıklı [düzenleme uzaklığı](./02-2-en-kucuk-duzenleme-uzakligi.md) veya en yüksek gürültülü kanal olasılığı seçilir (s. 4).
- **Gerçek sözcük hatalarında** her sözcük şüphelidir. Adaylara benzer okunuşlular, benzer yazılışlılar ve **sözcüğün kendisi** katılır (s. 5).

::: tip Alıştırma 1 — Soru
Aşağıdaki hataların türünü bul: (a) "Eve gelirken ekemk aldım." (b) "Kapıyı aç, hava alsın" yerine "Kapıyı ac, hava alsın" (c) "Hala geldi mi?" yerine "Hâlâ geldi mi?"
:::

::: details Alıştırma 1 — Cevap
- (a) `ekemk` sözlükte yoktur: **sözcük olmayan hata**. Yer değiştirme (`me` → `em`).
- (b) Türkçe karaktersiz yazılan `ac` sözlükte olmadığı için **sözcük olmayan hata**.
- (c) İkisi de sözcüktür: **gerçek sözcük hatası**. Sözlük denetimi yakalayamaz, bağlam gerekir.
:::

## Gürültülü kanal modeli {#gurultulu-kanal}

**Gürültülü kanal** (*noisy channel*) modelinde doğru sözcük $w$ bir kanaldan geçerken bozulur ve $s$ olarak görülür. Çözücü (*decoder*), $s$'yi üretmiş en olası $w$'yi arar (s. 6).

![Kaynak, gürültülü kanal ve çözücüden oluşan model](./gorseller/04-1-01-gurultulu-kanal.svg)

$P(w\mid s)$ doğrudan bilinmez, Bayes kuralı uygulanır (s. 7–10):

$$
\hat w=\arg\max_{w\in C}P(w\mid s)=\arg\max_{w\in C}\frac{P(s\mid w)P(w)}{P(s)}=\arg\max_{w\in C}\underbrace{P(s\mid w)}_{\text{kanal modeli}}\;\underbrace{P(w)}_{\text{dil modeli}}
$$

$P(s)$ bütün adaylar için aynı olduğundan atılır. $C$, tüm sözlük yerine kullanılan aday listesidir.

## Olasılıkları tahmin etme {#olasilik-tahmini}

**$P(w)$ unigram dil modelidir** (s. 11). Sıfırları önlemek için 0,5 eklenir:

$$
P(w)=\frac{C(w)+0{,}5}{N+0{,}5\,|V|}
$$

$C(w)$ sözcük sayımı, $N$ derlem boyutu, $|V|$ sözlük boyutudur.

**$P(s\mid w)$ için** her yanlış yazımı ayrı ayrı saymak yetersiz veri verir. Bunun yerine **hata kalıplarının** sıklığı kullanılır.

### Hata kalıpları ve karışıklık matrisleri {#hata-kaliplari}

Her kalıp için bir **karışıklık matrisi** (*confusion matrix*) tutulur (s. 12–13):

| Kalıp | Örnek | Sayılan | $P(s\mid w)$ |
| --- | --- | --- | --- |
| Silme | `there` → `ther` | $del[x,y]$: `xy`, `x` yazıldı | $del[w_{i-1},w_i]/C[w_{i-1}w_i]$ |
| Ekleme | `the` → `ther` | $ins[x,y]$: `x`, `xy` yazıldı | $ins[w_{i-1},s_i]/C[w_{i-1}]$ |
| Değiştirme | `now` → `noq` | $sub[x,y]$: `x`, `y` yazıldı | $sub[w_i,s_i]/C[w_i]$ |
| Yer değiştirme (*transposition*) | `the` → `hte` | $trans[x,y]$: `xy`, `yx` yazıldı | $trans[w_i,w_{i+1}]/C[w_iw_{i+1}]$ |

Varsayım: Sözcükte **tek** hata vardır. Hataların %80'i 1, neredeyse tamamı 2 düzenleme uzaklığı içindedir (s. 14).

::: tip Alıştırma 2 — Soru
Derlemde `t` harfi 10.000, `th` ikilisi 4.000 kez geçiyor. `th` 20 kez `ht`, 8 kez `t` yazılmış. `the` sözcüğünün (a) `hte` ve (b) `te` yazılma olasılığını bul.
:::

::: details Alıştırma 2 — Cevap
- (a) Yer değiştirme: $trans[t,h]/C[th]=20/4000=\mathbf{0{,}005}$
- (b) Silme: $del[t,h]/C[th]=8/4000=\mathbf{0{,}002}$

Payda ikisinde de `th` sayımıdır, `t` sayımı burada kullanılmaz.
:::

## acress örneği {#acress}

::: tip Örnek 1 — Soru
Kullanıcı `acress` yazmış. 1 uzaklıktaki adayları gürültülü kanal modeliyle sırala (s. 14–18). Dil modeli 404.253.213 sözcüklük COCA derleminden gelir.
:::

::: info Örnek 1 — Cevap
| Aday $w$ | Hata | $P(s\mid w)$ | $C(w)$ | $P(w)$ | $10^9\,P(s\mid w)P(w)$ |
| --- | --- | --- | --- | --- | --- |
| actress | `t` silindi | 0,000117 | 9.321 | 0,0000231 | 2,70 |
| cress | `a` eklendi | 0,00000144 | 220 | 0,000000544 | 0,00078 |
| caress | `ca` → `ac` | 0,00000164 | 686 | 0,00000170 | 0,0028 |
| access | `c` → `r` | 0,000000209 | 37.038 | 0,0000916 | 0,019 |
| **across** | `o` → `e` | 0,0000093 | 120.844 | 0,000299 | **2,78** |
| acres | `s` eklendi (`e` sonrası) | 0,0000321 | 12.874 | 0,0000318 | 1,02 |
| acres | `s` eklendi (`s` sonrası) | 0,0000342 | 12.874 | 0,0000318 | 1,09 |

**Sonuç: `across`**, `actress` adayının yalnızca biraz önünde. Kanal modeli `actress` sözcüğünü 12,6 kat daha uygun bulur, `across` ise yaklaşık 13 kat daha sıktır.
:::

::: tip Alıştırma 3 — Soru
`acres` iki farklı yoldan üretilebilir. Yolların olasılıkları toplanırsa sıralama değişir mi? Adayların normalleştirilmiş olasılıklarını bul.
:::

::: details Alıştırma 3 — Cevap
`acres`: $1{,}02+1{,}09=2{,}11$. Toplam: $2{,}70$ ${}+0{,}0008$ ${}+0{,}0028$ ${}+0{,}019$ ${}+2{,}78$ ${}+2{,}11$ $\approx7{,}61$.

| across | actress | acres | access | diğerleri |
| --- | --- | --- | --- | --- |
| 0,365 | 0,354 | 0,277 | 0,003 | ≈ 0 |

İlk sıra değişmez, `acres` de üçüncü kalır ama arayı kapatır. Üç aday birbirine yakındır, model kararından emin değildir.
:::

### Bigram dil modeli {#bigram-ile-duzeltme}

Unigram model komşu sözcükleri görmez. Bigram model bağlamı katar (s. 19).

::: tip Örnek 2 — Soru
Metin "… versatile **acress** whose combination …" biçimindedir. `actress` ve `across` adaylarını bigramla karşılaştır.

P(actress|versatile) = P(across|versatile) = 0,000021; P(whose|actress) = 0,0010; P(whose|across) = 0,000006.
:::

::: info Örnek 2 — Cevap
- `versatile actress whose`: $0{,}000021\cdot0{,}0010=2{,}1\cdot10^{-8}$ (= $210\cdot10^{-10}$)
- `versatile across whose`: $0{,}000021\cdot0{,}000006=1{,}26\cdot10^{-10}$

Dil modeli `actress` adayını yaklaşık **167 kat** daha olası bulur. Kanal modeli de `actress` lehinedir, düzeltme `actress` olur. Unigram modelin kararı böylece tersine döner.
:::

## Gerçek sözcük hataları {#gercek-sozcuk-hatalari}

Yazım hatalarının %25–40'ı gerçek bir sözcük üretir (s. 20):

- …in about fifteen **minuets** → minutes
- The design **an** construction → and
- Can they **lave** him → leave
- conducted mainly **be** John → by

Her sözcük için aday kümesi kurulur: sözcüğün kendisi, bir harf uzaklıktaki sözcükler, eş sesliler. Seçimi gürültülü kanal modeli veya göreve özgü bir sınıflandırıcı yapar (s. 21).

### Aday kafesi {#aday-kafesi}

Cümle $w_1,\dots,w_n$ için her sözcüğün adaylarından biri seçilir ve olasılığı en yüksek dizi aranır (s. 22–24).

![two of thew için aday kafesi ve seçilen two of the yolu](./gorseller/04-1-02-gercek-sozcuk-aday-kafesi.svg)

::: tip Örnek 3 — Soru
Kafeste `two` için 4, `of` için 3, `thew` için 4 aday var (sözcüklerin kendileri dâhil). Kaç cümle vardır? Cümle başına **en çok bir hata** varsayılırsa kaç cümle kalır (s. 25)?
:::

::: info Örnek 3 — Cevap
Tüm yollar: $4\cdot3\cdot4=\mathbf{48}$.

En çok bir hata: Hiç değişmemiş 1 cümle, ilk sözcüğü değişen 3, ikincisi değişen 2, üçüncüsü değişen 3. Toplam $1+3+2+3=\mathbf{9}$.

Uzun cümlelerde fark çok büyür: Birincisi çarpımsal, ikincisi toplamsal artar.
:::

### Hatasız yazma olasılığı {#hatasiz-olasilik}

Kanal modeline doğru yazma olasılığı $P(w\mid w)$ da gerekir. Değeri uygulamaya bağlıdır: 0,90 (10 sözcükte 1 hata), 0,95, 0,99, 0,995 (200 sözcükte 1 hata) (s. 26).

::: tip Alıştırma 4 — Soru
Yazılan sözcük `thew`. $P(\text{thew}\mid\text{thew})=0{,}95$, $P(\text{thew})=9\cdot10^{-8}$; $P(\text{thew}\mid\text{the})=7\cdot10^{-6}$, $P(\text{the})=0{,}02$ olsun. Model düzeltme yapar mı? $P(\text{thew}\mid\text{thew})$ değeri düzeltme kararını nasıl etkiler?
:::

::: details Alıştırma 4 — Cevap
- `thew`: $0{,}95\cdot9\cdot10^{-8}=8{,}55\cdot10^{-8}$
- `the`: $7\cdot10^{-6}\cdot0{,}02=1{,}4\cdot10^{-7}$

`the` daha yüksektir, **düzeltilir**. Hatasız yazma olasılığı büyüdükçe model yazılanı korumaya eğilir. Burada düzeltmeden vazgeçmek için $P(\text{thew}\mid\text{thew})$ 1,56 olmalıydı. Bu olanaksız olduğundan karar bu parametreden etkilenmez.
:::

## Özet {#ozet}

- Yazım düzeltme $\arg\max_w P(s\mid w)P(w)$ problemidir: hata modeli çarpı dil modeli.
- $P(s\mid w)$, dört hata kalıbının karışıklık matrislerinden gelir.
- Bağlam (bigram) kararı değiştirebilir: `acress` için unigram `across`, bigram `actress` seçer.

| | Sözcük olmayan hata | Gerçek sözcük hatası |
| --- | --- | --- |
| Saptama | Sözlükte yoksa hata | Her sözcük şüpheli |
| Aday kümesi | Benzer sözcükler | Benzerler ve sözcüğün kendisi |
| Dil modeli | Unigram bile işe yarar | Bağlam gerekir |
| Ek parametre | Yok | $P(w\mid w)$ |

## Kaynaklar

- `lec04-1-SpellingCorrection.pdf`, s. 2–26. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır, hesaplar yenilenmiştir. Alıştırma 3 sunumun verisine dayanır, diğerleri bu not için yazılmıştır ve sayıları kurgusaldır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Ek D](https://web.stanford.edu/~jurafsky/slp3/D.pdf), s. 2–9.

## İlgili konular

- [En küçük düzenleme uzaklığı](./02-2-en-kucuk-duzenleme-uzakligi.md)
- [N-gram dil modelleri](./03a-n-gram-dil-modelleri.md)
- [CMP711 ders dizini](./index.md)
