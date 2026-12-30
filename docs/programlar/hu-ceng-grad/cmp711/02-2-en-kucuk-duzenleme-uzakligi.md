# En küçük düzenleme uzaklığı

Bu sayfa `lec02-2-MinimumEditDistance.pdf` sunumunu aynı sırayla anlatır.

## Tanım {#tanim}

Birçok NLP görevi iki dizinin ne kadar benzediğini ölçer. Kullanıcı `graffe` yazdıysa `graf`, `grail` ve `giraffe` içinden hangisi en yakındır?

**En küçük düzenleme uzaklığı** (*minimum edit distance*), bir diziyi diğerine çevirmek için gereken en az düzenleme işlemidir. Üç işlem vardır: **ekleme** (*insertion*), **silme** (*deletion*), **değiştirme** (*substitution*) (s. 2).

::: tip Örnek 1 — Soru
Her işlemin maliyeti 1 ise `graffe` sözcüğüne en yakın aday hangisidir (s. 2)?
:::

::: info Örnek 1 — Cevap
| Aday | İşlemler | Uzaklık |
| --- | --- | --- |
| `giraffe` | `i` ekle | **1** |
| `graf` | `f` ve `e` sil | 2 |
| `grail` | `f`→`i`, `f`→`l`, `e` sil | 3 |

En yakın aday `giraffe` olur.
:::

## Hizalama {#hizalama}

**Hizalama** (*alignment*), iki dizinin parçaları arasındaki eşleşmedir. `*` boşluğu gösterir (s. 3–4):

```text
I N T E * N T I O N
* E X E C U T I O N
d s s   i s
```

`d` silme, `s` değiştirme, `i` eklemedir.

::: tip Örnek 2 — Soru
Bu hizalamanın maliyeti, bütün işlemler 1 iken ve değiştirme 2 iken kaçtır (s. 4)?
:::

::: info Örnek 2 — Cevap
1 silme, 3 değiştirme ve 1 ekleme vardır.

- Hepsi 1: $1+3+1=\mathbf{5}$
- Değiştirme 2: $1+3\cdot2+1=\mathbf{8}$

İkinci seçenekte değiştirme, bir silme ile bir eklemeye eşdeğerdir.
:::

::: warning Terim notu
Sunum yalnızca değiştirme maliyeti 2 olan sürüme "Levenshtein uzaklığı" der. Kitaba göre (Bölüm 2, s. 28–29) Levenshtein'ın temel tanımında üç işlemin maliyeti de 1'dir. 2'li sürüm, onun önerdiği ve değiştirmeye izin vermeyen ikinci biçime karşılık gelir. Soruda hangi maliyetin kullanıldığına bak.
:::

## Diğer kullanımlar {#diger-kullanimlar}

Birimler karakter olmak zorunda değildir. Çeviri ve konuşma tanıma değerlendirmesinde **sözcükler** hizalanır (s. 5):

```text
Kaynak  Spokesman confirms * senior government adviser was shot *
Sistem  Spokesman said the senior * adviser was shot dead
                  S        I         D                       I
```

Aynı fikir, `Stanford President John Hennessy` ile `Stanford University President John Hennessy` gibi adların aynı kişiyi gösterip göstermediğini sezmekte de kullanılır.

::: tip Alıştırma 1 — Soru
Yukarıdaki örnekte sözcük düzeyinde uzaklık kaçtır (her işlem 1)? Uzaklık kaynaktaki sözcük sayısına bölünürse hata oranı kaç olur?
:::

::: details Alıştırma 1 — Cevap
1 değiştirme, 2 ekleme, 1 silme: uzaklık **4**. Kaynakta 7 sözcük vardır (Spokesman, confirms, senior, government, adviser, was, shot). $4/7\approx 0{,}571$, yani yaklaşık **%57,1**. Konuşma tanımada bu ölçüye sözcük hata oranı (*word error rate*) denir.
:::

## Algoritma {#algoritma}

Uzaklığı bulmak bir arama problemidir: Bir diziden diğerine giden en ucuz düzenleme yolu aranır. Olası yollar çok fazladır ama birçoğu aynı ara duruma varır. Her durum için yalnızca en ucuz yolu saklamak yeterlidir. Alt problemlerin çözümlerini bir tabloda birleştiren bu yaklaşıma **dinamik programlama** (*dynamic programming*) denir (s. 6).

$X$ uzunluğu $n$ olan kaynak, $Y$ uzunluğu $m$ olan hedef dizi olsun. $D(i,j)$, $X$'in ilk $i$ ve $Y$'nin ilk $j$ karakteri arasındaki uzaklıktır. Aranan değer $D(n,m)$'dir (s. 7).

**Başlangıç** (s. 8):

$$
D(i,0)=i,\qquad D(0,j)=j
$$

İlki $i$ silme, ikincisi $j$ ekleme demektir.

**Yineleme** (ekleme ve silme 1, değiştirme 2; s. 9):

$$
D(i,j)=\min\begin{cases}
D(i-1,j)+1 & \text{silme}\\
D(i,j-1)+1 & \text{ekleme}\\
D(i-1,j-1)+c(i,j) & c(i,j)=\begin{cases}0 & X_i=Y_j\\ 2 & X_i\neq Y_j\end{cases}
\end{cases}
$$

```text
D[0,0] = 0
i = 1..n için D[i,0] = D[i-1,0] + silme(X[i])
j = 1..m için D[0,j] = D[0,j-1] + ekleme(Y[j])
i = 1..n için
  j = 1..m için
    D[i,j] = min(D[i-1,j]   + silme(X[i]),
                 D[i-1,j-1] + değiştirme(X[i], Y[j]),
                 D[i,j-1]   + ekleme(Y[j]))
döndür D[n,m]
```

::: tip Örnek 3 — Soru
`INTENTION` ile `EXECUTION` arasındaki uzaklığı tabloyla bul. $D(1,1)$ hücresini adım adım hesapla (s. 11–13).
:::

::: info Örnek 3 — Cevap
**İlk hücre** ($I\neq E$):

$$
D(1,1)=\min(D(0,1)+1,\;D(1,0)+1,\;D(0,0)+2)=\min(2,2,2)=2
$$

**Tamamlanmış tablo:**

![INTENTION ve EXECUTION için doldurulmuş uzaklık matrisi ve en ucuz yollardan biri](./gorseller/02-2-01-duzenleme-uzakligi-matrisi.svg)

**Sonuç: $D(9,9)=8$.** Sunum tabloyu aşağıdan yukarı çizer, burada yukarıdan aşağı çizilmiştir. Değerler aynıdır.
:::

::: tip Alıştırma 2 — Soru
`kitap` sözcüğünü `kapı` sözcüğüne çevir. Tabloyu doldur (değiştirme 2). Değiştirme 1 olursa uzaklık değişir mi?
:::

::: details Alıştırma 2 — Cevap
| | # | k | a | p | ı |
| --- | --- | --- | --- | --- | --- |
| **#** | 0 | 1 | 2 | 3 | 4 |
| **k** | 1 | 0 | 1 | 2 | 3 |
| **i** | 2 | 1 | 2 | 3 | 4 |
| **t** | 3 | 2 | 3 | 4 | 5 |
| **a** | 4 | 3 | 2 | 3 | 4 |
| **p** | 5 | 4 | 3 | 2 | **3** |

Uzaklık **3**: `i` sil, `t` sil, `ı` ekle. Değiştirme 1 olduğunda da **3** kalır, çünkü en ucuz yollardan biri hiç değiştirme kullanmaz ve daha ucuzu yoktur.
:::

::: tip Alıştırma 3 — Soru
`leda` ile `deal` arasındaki uzaklık, değiştirme maliyeti 1 ve 2 iken kaçtır?
:::

::: details Alıştırma 3 — Cevap
- Değiştirme 1: **3**. Örneğin `l`→`d`, `e` aynı, `d` sil, `a` aynı, `l` ekle.
- Değiştirme 2: **4**. Aynı yol $2+1+1=4$ eder. `l` sil, `e` sil, `d` aynı, `e` ekle, `a` aynı, `l` ekle yolu da 4 eder.
:::

## Geri izleme ile hizalama {#geri-izleme}

Uzaklık değeri hangi karakterin hangisiyle eşleştiğini söylemez. Bunun için her hücrede **nereden gelindiği** saklanır (*backtrace*). Son hücreye ulaşınca bu işaretler geriye doğru izlenir (s. 14–17).

| İşlem | Gelinen hücre | Sunumdaki yön |
| --- | --- | --- |
| Silme | $D(i-1,j)$ | Aşağı (DOWN) |
| Ekleme | $D(i,j-1)$ | Sol (LEFT) |
| Değiştirme veya aynı | $D(i-1,j-1)$ | Çapraz (DIAG) |

Yukarıdan aşağı çizilen tabloda silme için gelinen hücre **yukarıdadır**. Bir hücreye birden çok yoldan aynı maliyetle gelinebilir, bu yüzden en iyi hizalama tek olmayabilir.

::: tip Örnek 4 — Soru
Örnek 3'teki tabloda renkli yolu hizalamaya çevir.
:::

::: info Örnek 4 — Cevap
| Hücre geçişi | İşlem | Maliyet |
| --- | --- | --- |
| (0,0) → (1,0) | `I` sil | 1 |
| (1,0) → (2,1) | `N` → `E` | 2 |
| (2,1) → (3,2) | `T` → `X` | 2 |
| (3,2) → (4,3) | `E` = `E` | 0 |
| (4,3) → (4,4) | `C` ekle | 1 |
| (4,4) → (5,5) | `N` → `U` | 2 |
| (5,5) → (9,9) | `T`, `I`, `O`, `N` aynı | 0 |

Toplam **8**. Bu, sayfanın başındaki hizalamanın aynısıdır.
:::

::: warning Kaynak düzeltmesi
Sunumun 17. sayfasında döngüler $i=1\dots M$, $j=1\dots N$ yazılmış, sonuç ise $D(N,M)$ verilmiştir. 7. sayfadaki tanıma göre kaynak dizinin uzunluğu $n$'dir, bu yüzden döngüler $i=1\dots n$, $j=1\dots m$ olmalıdır.
:::

## Karmaşıklık {#karmasiklik}

| | Karmaşıklık | Neden? |
| --- | --- | --- |
| Zaman | $O(nm)$ | Her hücre sabit sürede hesaplanır. |
| Bellek | $O(nm)$ | Tüm tablo saklanır. |
| Geri izleme | $O(n+m)$ | Her adım $i$ veya $j$'yi en az bir azaltır. |

::: tip Alıştırma 4 — Soru
Yalnızca uzaklık değeri isteniyor, hizalama istenmiyor. Bellek nasıl azaltılır?
:::

::: details Alıştırma 4 — Cevap
Her satır yalnızca bir önceki satıra bağlıdır. İki satır saklamak yeter: kısa diziyi sütunlara koyarak bellek **$O(\min(n,m))$** olur. Ama işaretler silindiği için bu sade biçimde hizalama geri izlenemez.
:::

## Özet {#ozet}

- Uzaklık, ekleme, silme ve değiştirme işlemlerinin en küçük toplam maliyetidir. **Değiştirme maliyetinin 1 mi, 2 mi olduğunu her zaman belirt.**
- $D(i,j)$ üç komşudan hesaplanır: üst (silme), sol (ekleme), çapraz (değiştirme veya aynı).
- Hizalama için geri izleme gerekir, en iyi hizalama tek olmayabilir.
- `INTENTION`–`EXECUTION`: maliyetler 1 iken 5, değiştirme 2 iken 8.
- Aynı "tabloyu doldur, geri izle" düşüncesi ileride Viterbi algoritmasında da kullanılır.

## Kaynaklar

- `lec02-2-MinimumEditDistance.pdf`, s. 2–18. PDF bu depoda bulunmaz. Matris ve uzaklıklar kodla yeniden hesaplanmıştır, sonuç sunumla uyuşur. Alıştırma 1 sunuma dayanır, diğerleri bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 2](https://web.stanford.edu/~jurafsky/slp3/2.pdf), s. 28–32.

## İlgili konular

- [Alt sözcük sözcükleme ve BPE](./02-1b-alt-sozcuk-sozcukleme-ve-bpe.md)
- [CMP711 ders dizini](./index.md)
