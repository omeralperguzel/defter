# İstatistiksel ayrıştırma

Bu sayfa `lec13-2-StatisticalParsing.pdf` sunumunu aynı sırayla anlatır.

**Sorun:** Bir cümlenin birden çok [ayrıştırması](./13-1-sozdizimsel-ayristirma.md) varsa doğru anlama karşılık gelen nasıl seçilir? Kurallara olasılık verilir ve en olası ağaç seçilir (s. 2).

## Olasılıksal CFG {#pcfg}

**Olasılıksal bağlamdan bağımsız dilbilgisi** (*probabilistic context-free grammar*, PCFG), her kurala koşullu olasılık ekler: $A\to\beta\;[p]$. $p$, $A$'nın $\beta$ olarak açılma olasılığıdır (s. 3):

$$
p=P(A\to\beta\mid A),\qquad\sum_\beta P(A\to\beta)=1
$$

Olasılıklar bir **ağaç derleminden** (*treebank*) sayılarak bulunur (s. 4):

$$
P(C\to\alpha_i\mid C)=\frac{\text{count}(C\to\alpha_i)}{\sum_j\text{count}(C\to\alpha_j)}=\frac{\text{count}(C\to\alpha_i)}{\text{count}(C)}
$$

::: tip Alıştırma 1 — Soru
Bir derlemde VP 2.000 kez geçiyor: 1.100 kez `VP → Verb`, 800 kez `VP → Verb NP`, 100 kez `VP → Verb NP NP`. Kural olasılıklarını bul.
:::

::: details Alıştırma 1 — Cevap
0,55; 0,40; 0,05. Toplam 1. Sunumun 5. sayfasındaki değerlerle aynıdır.
:::

### Ağacın olasılığı {#agac-olasiligi}

Bir öbeğin olasılığının, ağaçta bulunduğu yerden bağımsız olduğu varsayılır. Ağacın olasılığı, kullanılan **bütün kuralların** olasılıklarının çarpımıdır (s. 6):

$$
P(T)=\prod_{i=1}^{n}P(A_i\to\beta_i\mid A_i)
$$

::: tip Örnek 1 — Soru
"book book" cümlesinin iki ağacından hangisi daha olasıdır (s. 7–8)?

```text
S → NP VP [0,6]     VP → Verb    [0,3]     Noun → book [0,2]
S → VP    [0,4]     VP → Verb NP [0,7]     Verb → book [0,1]
NP → Noun [1,0]
```
:::

::: info Örnek 1 — Cevap
- **[S [NP [Noun book]] [VP [Verb book]]]** ("kitap ayırtır"): $0{,}6\cdot(1{,}0\cdot0{,}2)\cdot(0{,}3\cdot0{,}1)=\mathbf{0{,}0036}$
- **[S [VP [Verb book] [NP [Noun book]]]]** ("kitap ayırt"): $0{,}4\cdot0{,}7\cdot0{,}1\cdot(1{,}0\cdot0{,}2)=\mathbf{0{,}0056}$

İkincisi, yani **emir cümlesi** seçilir.
:::

::: tip Örnek 2 — Soru
"Book the dinner flight" cümlesinin iki ağacını karşılaştır (s. 9–11).
:::

::: info Örnek 2 — Cevap
![Cümlenin anlamlı ve anlamsız iki ağacı](./gorseller/13-2-01-book-the-dinner-flight.svg)

| Kural | Sol ağaç | Sağ ağaç |
| --- | --- | --- |
| S → VP | 0,05 | 0,05 |
| VP → Verb NP / Verb NP NP | 0,20 | 0,10 |
| NP → Det Nominal | 0,20 | 0,20 |
| NP → Nominal | – | 0,15 |
| Nominal → Nominal Noun | 0,20 | – |
| Nominal → Noun | 0,75 | 0,75 · 0,75 |
| Verb → book | 0,30 | 0,30 |
| Det → the | 0,60 | 0,60 |
| Noun → dinner | 0,10 | 0,10 |
| Noun → flight | 0,40 | 0,40 |
| **Çarpım** | $\mathbf{2{,}2\cdot10^{-6}}$ | $\mathbf{6{,}1\cdot10^{-7}}$ |

Sol ağaç yaklaşık 3,6 kat daha olasıdır. **Anlamlı okuma seçilir:** "Yemek servisi olan uçuşu ayırt".
:::

::: warning Kaynak düzeltmesi
Sunumda iki tutarsızlık vardır:

- 9. sayfadaki dilbilgisinde `VP → Verb NP NP` olasılığı **0,05**, 11. sayfadaki hesapta **0,10**'dur (0,10 değeri `VP → Verb NP PP` kuralınındır). Aynı tutarsızlık kitabın Ek E, s. 3–4'te de bulunur. 0,05 ile sağ ağaç $3{,}0\cdot10^{-7}$ olur, sol ağaç 7,1 kat öne geçer. Karar değişmez.
- 9. sayfadaki sözlükte `flight` iki kez (0,30 ve 0,40) geçer. Kitaba göre 0,30 değeri `trip` sözcüğünündür.
:::

::: tip Alıştırma 2 — Soru
Kurallar: S → NP VP [1,0]; NP → NP PP [0,2]; NP → ad [0,8]; VP → V NP [0,6]; VP → V NP PP [0,4]; PP → P NP [1,0]. Sözcük olasılıklarını yok say. "V NP PP" dizisinde PP eyleme mi ada mı bağlanır?
:::

::: details Alıştırma 2 — Cevap
İki ağaçta ortak kısımlar (S, özne, PP, içteki adlar) aynıdır. Farklı kurallar:

- Eyleme bağlama: VP → V NP PP = $\mathbf{0{,}4}$
- Ada bağlama: VP → V NP · NP → NP PP = $0{,}6\cdot0{,}2=\mathbf{0{,}12}$

**Eyleme** bağlanır. Dikkat: Bu karar sözcüklere **hiç bakmaz**, bu dilbilgisiyle her cümlede aynıdır.
:::

## PCFG'nin sorunları {#pcfg-sorunlari}

### Zayıf bağımsızlık varsayımı {#bagimsizlik}

Kural olasılığı öbeğin yerine bağlı değildir. Oysa Switchboard derleminde (s. 12):

| | Adıl | Adıl değil |
| --- | --- | --- |
| **Özne** | %91 | %9 |
| **Nesne** | %34 | %66 |

`NP → Pronoun` için özne konumunda 0,91, nesne konumunda 0,34 gerekir. PCFG tek bir değer tutabilir.

### Sözcüklere duyarsızlık {#sozcuklere-duyarsizlik}

Sözcükler yalnızca kendi türlerinden üretilirken hesaba girer, **yapı kararına** katılmaz (s. 13).

**PP bağlama belirsizliği** (s. 14): "Workers dumped sacks into a bin".

![into a bin öbeğinin eyleme veya ada bağlanması](./gorseller/13-2-02-pp-baglama.svg)

Doğrusu eyleme bağlamadır: Çuvallar kutunun **içine atılmıştır**. PCFG, kural olasılıklarına göre **her zaman** aynı tarafı seçer. İngilizcede ada bağlama biraz daha sık olduğundan bu cümlede yanılabilir. Oysa `dumped` ile `into` arasındaki güçlü ilişki ipucudur.

**Bağlaç belirsizliği** (s. 15): "dogs in houses and cats". Doğru okuma [dogs in houses] and [cats], yanlış okuma dogs in [houses and cats]'tir. İki ağaç **tam olarak aynı kuralları** kullanır, PCFG aynı olasılığı verir ve ayıramaz.

::: tip Alıştırma 3 — Soru
"ate pizza with a fork" ve "ate pizza with olives" cümlelerinde doğru bağlama nedir? Yalın PCFG ikisini de doğru çözebilir mi?
:::

::: details Alıştırma 3 — Cevap
- `with a fork`: eyleme bağlanır (araç).
- `with olives`: ada bağlanır (pizzanın özelliği).

Sözcük türü dizileri tanımlık dışında aynıdır ve bağlama kararı aynı iki kural kümesinin karşılaştırmasıdır. PCFG ikisinde de **aynı bağlamayı** seçer, en az birinde yanılır.
:::

## Uç olmayanları bölme {#bolme}

**Ebeveyn işaretlemesi** (*parent annotation*): Her düğüme ebeveyninin adı eklenir (s. 16–17). Özne `NP^S`, nesne `NP^VP` olur. Artık `NP^S → PRP` ve `NP^VP → PRP` ayrı olasılıklar alır.

![Aynı cümlenin yalın ve ebeveyn işaretli ağaçları](./gorseller/13-2-03-ebeveyn-isaretleme.svg)

**Sözcük türü düğümlerini bölme** (s. 18): Belirteçler ebeveynine göre değişir: ADVP altında `also`, `now`; VP altında `not`; NP altında `only`, `just`. `RB^ADVP`, `RB^VP`, `RB^NP` bunu yakalar. Sunumun örneğinde "to see if advertising works", yalnızca öbekler işaretlenince yanlış ayrıştırılır. `if` için `IN^SBAR` ayrımı yapılınca doğru ağaç bulunur.

::: tip Alıştırma 4 — Soru
Ebeveyn işaretlemesinin bedeli nedir? 10 uç olmayan simge varsa en çok kaç işaretli simge oluşur?
:::

::: details Alıştırma 4 — Cevap
En çok $10\cdot10=\mathbf{100}$. Dilbilgisi büyür, her kurala düşen örnek azalır: **veri seyrekliği** artar. Bölmenin ne kadar yapılacağı bir dengedir.
:::

## Sözcükselleştirilmiş PCFG {#sozcuksellestirilmis}

Her öbeğin bir **baş sözcüğü** (*lexical head*) vardır. **Sözcükselleştirilmiş** dilbilgisinde simgeler baş sözcükle işaretlenir (s. 19–20). Sol tarafın başı, sağ taraftaki öğelerden birinin başıdır:

`VP(dumped) → VBD(dumped) NP(sacks) PP(into)`

![Baş sözcüklerin ağaçta yukarı taşınması](./gorseller/13-2-04-sozcuksellestirilmis-agac.svg)

Başın **türü** de eklenebilir (s. 21–22): `VP(dumped,VBD) → VBD(dumped,VBD) NP(sacks,NNS) PP(into,P)`.

### Olasılıkları bulma {#olasiliklari-bulma}

Doğrudan sayma işe yaramaz (s. 23): "dumped … sacks … into" üçlüsü hiçbir derlemde yeterince geçmez. Bağımsızlık varsayımı gerekir. En yalını, kuralın yalnızca **kendi başına** bağlı olmasıdır (s. 24):

$$
P(r\mid VP(dumped))=\frac{\text{count}(r,\;dumped)}{\text{count}(VP(dumped))}
$$

$r$, `VP → VBD NP PP` gibi sözcüksüz kuraldır. **Collins ayrıştırıcısı** daha gelişmiş varsayımlar kullanır.

::: tip Örnek 3 — Soru
Kurgusal sayımlar: `dumped` başlı 10 VP'nin 7'si VBD NP PP, 3'ü VBD NP; `ate` başlı 200 VP'nin 20'si VBD NP PP, 180'i VBD NP. NP → NP PP = 0,2 ise "dumped sacks into a bin" ve "ate …" için PP nereye bağlanır?
:::

::: info Örnek 3 — Cevap
| Baş | Eyleme: P(VBD NP PP) | Ada: P(VBD NP) · 0,2 | Karar |
| --- | --- | --- | --- |
| dumped | 0,70 | $0{,}30\cdot0{,}2=0{,}06$ | **Eylem** |
| ate | 0,10 | $0{,}90\cdot0{,}2=0{,}18$ | **Ad** |

Karar artık eyleme göre değişir. Yalın PCFG bunu yapamazdı.
:::

::: tip Alıştırma 5 — Soru
Bu yalın bağımsızlık varsayımı "ate pizza with a fork" ile "ate pizza with olives" cümlelerini ayırabilir mi?
:::

::: details Alıştırma 5 — Cevap
**Hayır.** Kural yalnızca `ate` başına bağlıdır, iki cümlede de aynıdır. PP'nin içindeki ada (`fork`, `olives`) bakan daha zengin bir model gerekir.
:::

## Özet {#ozet}

- PCFG her kurala olasılık verir, ağacın olasılığı kuralların çarpımıdır, en olası ağaç seçilir.
- İki zayıflığı vardır: konumdan bağımsız kurallar ve sözcüklere duyarsızlık.

| Çözüm | Eklediği bilgi | Örnek simge | Giderdiği |
| --- | --- | --- | --- |
| Ebeveyn işaretlemesi | Üst düğüm | `NP^S` | Özne-nesne farkı |
| Tür düğümünü bölme | Üst düğüm | `RB^VP` | Belirteç ve bağlaç davranışı |
| Sözcükselleştirme | Baş sözcük | `VP(dumped)` | PP bağlama |

- Bilgi arttıkça veri seyrekleşir, bağımsızlık varsayımı ve düzleştirme gerekir.

## Kaynaklar

- `lec13-2-StatisticalParsing.pdf`, s. 2–25. PDF bu depoda bulunmaz. Örnek 1 ve 2 sunumdandır, yeniden hesaplanmıştır. Örnek 3 ve alıştırmalar bu not için yazılmıştır, sayıları kurgusaldır (Alıştırma 1'in oranları sunumdandır).
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Ek E](https://web.stanford.edu/~jurafsky/slp3/E.pdf), s. 1–17.

## İlgili konular

- [Sözdizimsel ayrıştırma](./13-1-sozdizimsel-ayristirma.md)
- [Dil modellerinde düzleştirme](./03b-dil-modellerinde-duzlestirme.md)
- [CMP711 ders dizini](./index.md)
