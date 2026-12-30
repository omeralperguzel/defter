# Sözcük türü etiketleme

Bu sayfa `lec04-2-PartOfSpeechTagging.pdf` sunumunu aynı sırayla anlatır.

## Sözcük türleri {#sozcuk-turleri}

**Sözcük türü** (*part of speech*, POS), sözcüğün ait olduğu sınıftır. Sınıflar anlam benzerliğine değil, **biçimbilimsel ve dağılımsal** benzerliğe dayanır: hangi ekleri aldığı ve hangi sözcüklerin yanında geçtiği (s. 3).

Etiket, komşular hakkında da bilgi verir. İyelik belirleyicisinden (`my`, `her`) sonra büyük olasılıkla ad, kişi adılından (`I`, `she`) sonra eylem gelir (s. 4).

| | Açık sınıf (*open class*) | Kapalı sınıf (*closed class*) |
| --- | --- | --- |
| Yeni üye | Kolayca girer | Nadiren girer |
| Türler | Ad, eylem, sıfat, belirteç | İlgeç, belirleyici, adıl, bağlaç, eylem parçacığı, sayı, yardımcı eylem |
| Özellik | İçerik taşır | Çoğu kısa ve sık işlev sözcüğüdür (*function word*) |

Her dilde en az ad ve eylem sınıfları vardır (s. 5).

### Açık sınıflar {#acik-siniflar}

- **Ad** (*noun*): Özel ad (*proper*: Ankara) veya cins ad. Cins adlar sayılabilir (`chair`) veya kütle adıdır (`snow`). Kütle adları `a/an` ve çoğul almaz (s. 6).
- **Eylem** (*verb*): Eylem ve süreç bildirir. `eat, eats, eating, ate, eaten` biçimlerini alır. Yardımcı eylemler (`be`, `have`, `can`, `should`) **kapalı** sınıftadır (s. 7).
- **Sıfat** (*adjective*): Özellik bildirir. Türkçede sıfatlar ad gibi de kullanılabilir: "kırmızı kitap", "kırmızı**yı**" (s. 8).
- **Belirteç** (*adverb*): Yer (`here`), derece (`very`), tarz (`slowly`), zaman (`yesterday`) bildirir. Dağınık bir sınıftır, `Friday` gibi bazıları ad olarak da etiketlenir (s. 9).

### Kapalı sınıflar {#kapali-siniflar}

| Sınıf | Örnek | Not |
| --- | --- | --- |
| İlgeç (*preposition*) | on, under, from | Ad öbeğinden önce gelir |
| Belirleyici (*determiner*) | a, an, the | |
| Adıl (*pronoun*) | she, my, who | Kişi, iyelik, soru |
| Bağlaç (*conjunction*) | and, but / that, if | Eş düzeyli / yan cümle bağlayan |
| Eylem parçacığı (*particle*) | up, down, off | `turn off` gibi öbek eylem kurar |
| Sayı (*numeral*) | one, first | |

Kaynak: s. 10–15.

::: warning Kaynak düzeltmesi
Sunumun 10. sayfasında `up, down, on, off` sınıfı *participles* (ortaçlar) diye adlandırılmıştır. Doğrusu *particles* olmalıdır. 12. sayfa aynı sözcükler için doğru terimi kullanır.
:::

::: tip Örnek 1 — Soru
16 milyon sözcüklük COBUILD derleminde `the` 1.071.676, `a` 413.887, `an` 59.359 kez geçer. Tanımlıklar (*article*) derlemin yüzde kaçıdır (s. 13)?
:::

::: info Örnek 1 — Cevap
$1.071.676+413.887+59.359$ $=1.544.922$ ve $1.544.922/16.000.000\approx\%9{,}66$. Sunumdaki "neredeyse %10" ifadesiyle uyuşur. Üç sözcük, metnin onda birini oluşturur.
:::

### Etiket kümeleri {#etiket-kumeleri}

Küçük küme genel, büyük küme ayrıntılı etiket verir. Penn Treebank 45, Brown 87, C7 146 etiket içerir (s. 16). Penn Treebank ile etiketlenmiş bir cümle (s. 17):

```text
The/DT grand/JJ jury/NN commented/VBD on/IN a/DT number/NN of/IN other/JJ topics/NNS ./.
```

`DT` belirleyici, `JJ` sıfat, `NN` tekil ad, `NNS` çoğul ad, `NNP` özel ad, `VB` yalın eylem, `VBD` geçmiş zaman, `MD` kip eylemi, `IN` ilgeç, `RB` belirteçtir.

## Etiketleme problemi {#etiketleme}

**Sözcük türü etiketleme**, metindeki her sözcüğe bağlamına uygun etiketi verir. Bir belirsizlik çözme görevidir: "book that flight" (eylem), "hand me that book" (ad) (s. 19).

### Ne kadar zor? {#zorluk}

| | WSJ | Brown |
| --- | --- | --- |
| **Tip:** tek etiketli | 44.432 (%86) | 45.799 (%85) |
| **Tip:** çok etiketli | 7.025 (%14) | 8.050 (%15) |
| **Sözcükbirim:** tek etiketli | 577.421 (%45) | 384.349 (%33) |
| **Sözcükbirim:** çok etiketli | 711.780 (%55) | 786.646 (%67) |

Kaynak: s. 20.

::: tip Örnek 2 — Soru
Sözcük tiplerinin yalnızca %14–15'i belirsizken metindeki sözcüklerin nasıl %55–67'si belirsiz olabilir?
:::

::: info Örnek 2 — Cevap
Belirsiz tipler azdır ama **çok sıktır**: `can`, `that`, `back` gibi. Tip sayımında her sözcük bir kez, sözcükbirim sayımında her geçiş sayılır.
:::

**Temel karşılaştırma:** Her sözcüğe eğitimde en sık aldığı etiketi vermek WSJ'de %92 doğruluk sağlar. En iyi yöntemler %97'yi geçer (s. 21). Yeni bir etiketleyici en az bu temelle karşılaştırılmalıdır.

::: tip Alıştırma 1 — Soru
Cümleler ortalama 20 sözcük olsun ve hatalar bağımsız sayılsın. %92 ve %97 doğrulukla bir cümlenin **tamamının** doğru etiketlenme olasılığı kaçtır?
:::

::: details Alıştırma 1 — Cevap
$0{,}92^{20}\approx0{,}189$ ve $0{,}97^{20}\approx0{,}544$. Beş puanlık fark, hatasız cümle oranını yaklaşık 2,9 katına çıkarır.
:::

## Markov zinciri {#markov-zinciri}

**Markov zinciri**, durum dizilerinin olasılığını verir. Geleceği tahmin etmek için yalnızca şimdiki durum yeterlidir (s. 23): $P(q_i\mid q_1\dots q_{i-1})=P(q_i\mid q_{i-1})$.

Bileşenleri (s. 24): durumlar $Q$, geçiş matrisi $A$ (her satır 1'e toplanır), başlangıç dağılımı $\pi$ (toplamı 1).

![Sıcak, soğuk ve ılık durumları arasındaki geçiş olasılıkları](./gorseller/04-2-01-hava-durumu-markov-zinciri.svg)

::: tip Örnek 3 — Soru
$\pi=[0{,}1;\,0{,}7;\,0{,}2]$ (sıcak, soğuk, ılık) ile "soğuk sıcak sıcak ılık" dizisinin olasılığı kaçtır (s. 25)?
:::

::: info Örnek 3 — Cevap
$$
\pi_{C}\cdot P(H\mid C)\cdot P(H\mid H)\cdot P(W\mid H)=0{,}7\cdot0{,}1\cdot0{,}6\cdot0{,}3=\mathbf{0{,}0126}
$$

$H$ sıcak (*hot*), $C$ soğuk (*cold*), $W$ ılık (*warm*). Sunum çarpımı verir, sonucu yazmaz.
:::

::: tip Alıştırma 2 — Soru
Aynı zincirde "ılık ılık soğuk soğuk" dizisinin olasılığını bul.
:::

::: details Alıştırma 2 — Cevap
$0{,}2\cdot0{,}6\cdot0{,}1\cdot0{,}8=\mathbf{0{,}0096}$
:::

## Saklı Markov modeli {#hmm}

Etiketleri görmeyiz, sözcükleri görürüz. **Saklı Markov modeli** (*hidden Markov model*, HMM) hem gözlenen (sözcük) hem saklı (etiket) olayları modeller (s. 26–27).

| Bileşen | POS etiketlemede | Tahmin |
| --- | --- | --- |
| Durumlar $Q$ | Etiketler | |
| Geçişler $A$ | $P(b\mid a)$ | $C(a\,b)/C(a)$ |
| Gözlemler $O$ | Sözcükler | |
| Salımlar $B$ (*emission*) | $P(w\mid a)$ | $C(a,w)/C(a)$ |
| Başlangıç $\pi$ | İlk etiketin $a$ olma olasılığı | $a$ ile başlayan cümle / tüm cümleler |

Tablodaki $a$ ve $b$ etiketleri, $w$ sözcüğü gösterir.

**İki varsayım** (s. 28):

1. Markov: Durum yalnızca önceki duruma bağlıdır.
2. Çıktı bağımsızlığı: Gözlem yalnızca kendi durumuna bağlıdır, $P(o_i\mid q_1\dots q_n,o_1\dots o_n)=P(o_i\mid q_i)$.

::: tip Alıştırma 3 — Soru
Derlemde `MD` 13.000 kez, `MD VB` dizisi 10.400 kez, `will/MD` 4.000 kez geçiyor. $P(\text{VB}\mid\text{MD})$ ve $P(\text{will}\mid\text{MD})$ kaçtır? $P(\text{will}\mid\text{MD})$ neyi söyler?
:::

::: details Alıştırma 3 — Cevap
$10.400/13.000=\mathbf{0{,}80}$ ve $4.000/13.000\approx\mathbf{0{,}308}$.

$P(\text{will}\mid\text{MD})$, "`will` görülünce etiketinin MD olma olasılığı" **değildir**. Kip eylemi üretilecekse bunun `will` olma olasılığıdır.
:::

### Çözme olarak etiketleme {#cozme}

Gözlemlere karşılık gelen en olası saklı diziyi bulmaya **çözme** (*decoding*) denir (s. 31). Bayes kuralı ve iki varsayımla (s. 32–34):

$$
\begin{aligned}
\hat T&=\arg\max_T P(T\mid W)=\arg\max_T P(W\mid T)P(T) \\[4pt]
&\approx\arg\max_{T}\prod_{i=1}^{n}P(w_i\mid t_i)\,P(t_i\mid t_{i-1})
\end{aligned}
$$

İlk çarpan salım, ikincisi geçiş olasılığıdır.

## Viterbi algoritması {#viterbi}

**Viterbi**, bu en iyi diziyi dinamik programlamayla bulur (s. 35–38). $v_t(s)$, ilk $t$ sözcük için $s$ etiketiyle biten en iyi yolun olasılığıdır:

$$
v_1(s)=\pi_s\,b_s(o_1),\qquad v_t(s)=\max_{s'}\;v_{t-1}(s')\,a_{s',s}\,b_s(o_t)
$$

Her hücrede en iyi önceki durum **geri işaretçi** (*backpointer*) olarak saklanır. Son sütundaki en büyük değerden başlanıp işaretçiler geriye izlenir. [Düzenleme uzaklığındaki](./02-2-en-kucuk-duzenleme-uzakligi.md#geri-izleme) geri izlemeyle aynı düşüncedir.

::: tip Örnek 4 — Soru
"Janet will back the bill" cümlesini aşağıdaki olasılıklarla etiketle (s. 40–53).

**Geçişler** (satır: önceki etiket, sütun: sonraki etiket):

| | NNP | MD | VB | JJ | NN | RB | DT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **`<s>`** | 0,2767 | 0,0006 | 0,0031 | 0,0453 | 0,0449 | 0,0510 | 0,2026 |
| **NNP** | 0,3777 | 0,0110 | 0,0009 | 0,0084 | 0,0584 | 0,0090 | 0,0025 |
| **MD** | 0,0008 | 0,0002 | 0,7968 | 0,0005 | 0,0008 | 0,1698 | 0,0041 |
| **VB** | 0,0322 | 0,0005 | 0,0050 | 0,0837 | 0,0615 | 0,0514 | 0,2231 |
| **JJ** | 0,0366 | 0,0004 | 0,0001 | 0,0733 | 0,4509 | 0,0036 | 0,0036 |
| **NN** | 0,0096 | 0,0176 | 0,0014 | 0,0086 | 0,1216 | 0,0177 | 0,0068 |
| **RB** | 0,0068 | 0,0102 | 0,1011 | 0,1012 | 0,0120 | 0,0728 | 0,0479 |
| **DT** | 0,1147 | 0,0021 | 0,0002 | 0,2157 | 0,4744 | 0,0102 | 0,0017 |

**Salımlar** $P(w\mid t)$, yazılmayanlar 0:

| Janet | will | back | the | bill |
| --- | --- | --- | --- | --- |
| NNP 0,000032 | MD 0,308431 | VB 0,000672 | DT 0,506099 | NN 0,002337 |
| | VB 0,000028 | JJ 0,000340 | NNP 0,000048 | VB 0,000028 |
| | NN 0,000200 | NN 0,000223 | | |
| | | RB 0,010446 | | |
:::

::: info Örnek 4 — Cevap
**1. Janet:** $v(\text{NNP})$ $=0{,}2767\cdot0{,}000032$ $=8{,}854\cdot10^{-6}$. Diğer etiketlerin salımı 0'dır.

**2. will:** Tek önceki durum NNP'dir.
- MD: $8{,}854\cdot10^{-6}\cdot0{,}0110\cdot0{,}308431$ $=3{,}004\cdot10^{-8}$
- VB: $8{,}854\cdot10^{-6}\cdot0{,}0009\cdot0{,}000028$ $=2{,}231\cdot10^{-13}$
- NN: $8{,}854\cdot10^{-6}\cdot0{,}0584\cdot0{,}0002$ $=1{,}034\cdot10^{-10}$

**3. back,** VB için üç aday:

$$
\max\begin{cases}
\text{NN: }1{,}034\cdot10^{-10}\cdot0{,}0014\\
\text{VB: }2{,}231\cdot10^{-13}\cdot0{,}0050\\
\text{MD: }3{,}004\cdot10^{-8}\cdot0{,}7968
\end{cases}\cdot0{,}000672=1{,}609\cdot10^{-11}\ (\text{MD'den})
$$

**4–5.** Kalan hücreler aynı biçimde dolar:

![Janet will back the bill cümlesinin Viterbi kafesi, değerleri ve en iyi yolu](./gorseller/04-2-02-viterbi-kafesi.svg)

**Geri izleme:** NN ($2{,}014\cdot10^{-15}$) ← DT ← VB ← MD ← NNP

**Sonuç: Janet/NNP will/MD back/VB the/DT bill/NN**

**Dikkat:** `back` sütununda en büyük değer RB'nindir ($5{,}328\cdot10^{-11}$), ama en iyi yol VB'den geçer. Sütun sütun en büyüğü seçmek yanlış sonuç verir.
:::

::: tip Alıştırma 4 — Soru
İki etiketli (N, V) bir HMM: $\pi=(0{,}6;\,0{,}4)$. Geçişler: N→N 0,3; N→V 0,7; V→N 0,8; V→V 0,2. Salımlar: P(fish|N)=0,2; P(fish|V)=0,3; P(sleep|N)=0,1; P(sleep|V)=0,4. "fish sleep" dizisini etiketle.
:::

::: details Alıştırma 4 — Cevap
**fish:** N: $0{,}6\cdot0{,}2=0{,}12$. V: $0{,}4\cdot0{,}3=0{,}12$. Eşittir.

**sleep:**
- N: $\max(0{,}12\cdot0{,}3;\;0{,}12\cdot0{,}8)\cdot0{,}1$ $=0{,}0096$ (V'den)
- V: $\max(0{,}12\cdot0{,}7;\;0{,}12\cdot0{,}2)\cdot0{,}4$ $=0{,}0336$ (N'den)

En büyük V, geri işaretçi N: **fish/N sleep/V**. İlk sütundaki eşitliği sonraki sözcük bozar.
:::

## Uygulamada HMM etiketleme {#uygulamada}

- **Trigram etiketleyici:** $P(t_i\mid t_{i-1},t_{i-2})$ kullanılır, durum sayısı büyür (s. 54).
- **Karmaşıklık:** Viterbi $O(N^2T)$'dir. $N$ durum, $T$ sözcük sayısıdır.
- **Işın araması** (*beam search*): Her adımda yalnızca en iyi birkaç durum taşınır. Hızlıdır ama en iyi yolu bulma güvencesi yoktur.
- **Bilinmeyen sözcükler:** Yüksek doğruluk için ayrı bir model gerekir.

::: tip Alıştırma 5 — Soru
Örnek 4'te her sütunda yalnızca **en iyi 1** durum taşınsaydı (ışın genişliği 1) `back` için ne seçilirdi? Genişlik 2 yeterli midir?
:::

::: details Alıştırma 5 — Cevap
Genişlik 1: `back` sütununda **RB** ($5{,}328\cdot10^{-11}$) tutulur, VB atılır. Doğru yol kaybedilir.

Genişlik 2: RB ve VB tutulur. `the` için VB'den gelen yol $1{,}609\cdot10^{-11}\cdot0{,}2231$, RB'den gelen $5{,}328\cdot10^{-11}\cdot0{,}0479$'dan büyüktür. Doğru yol **bulunur**.
:::

### Diğer diller {#diger-diller}

Zengin çekimli dillerde durum, kişi gibi bilgiler sözcüğün içindedir. Etiket tek bir simge değil, bir biçimbilimsel etiket dizisidir. Türkçe için örnekler (s. 55): `Noun+A3sg+Pnon+Gen`, `Noun+A3sg+P2sg+Nom`, `Noun+A3sg+Pnon+Nom`. İngilizce etiket kümeleri 40–200, Türkçe kümeler 1000'den çok etiket içerebilir (s. 56).

::: tip Alıştırma 6 — Soru
`evin` sözcüğü sunumdaki Türkçe etiketlerden hangilerini alabilir? Birer örnek cümle ver.
:::

::: details Alıştırma 6 — Cevap
- `Noun+A3sg+Pnon+Gen`: tamlayan durumu. "**Evin** kapısı açık."
- `Noun+A3sg+P2sg+Nom`: ikinci tekil iyelik, yalın. "Senin **evin** güzel."

`Pnon+Nom` ise yalın `ev` biçimidir, `evin` bunu almaz.
:::

## Özet {#ozet}

- Etiketleme bir belirsizlik çözme görevidir. Temel yöntem WSJ'de %92, iyi yöntemler %97'nin üzerindedir.
- HMM iki tabloya dayanır: geçiş $P(t_i\mid t_{i-1})$ ve salım $P(w_i\mid t_i)$. İkisi de etiketli derlemden MLE ile tahmin edilir.
- Viterbi her hücrede en iyi önceki durumu saklar, sonunda geri izler.
- Yerel olarak en iyi etiket, en iyi dizinin parçası olmayabilir (`back`: RB yerine VB).
- **MEMM** (*maximum entropy Markov model*) etiketleyiciler ise sözcük, bağlam ve önceki etiketlerden çıkarılan özniteliklerle lojistik regresyon eğitir (s. 56).

## Kaynaklar

- `lec04-2-PartOfSpeechTagging.pdf`, s. 3–56. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır. Viterbi tablosu kodla yeniden hesaplanmıştır ve sunumla uyuşur. Alıştırmalar bu not için yazılmıştır, Alıştırma 3 ve 4'ün sayıları kurgusaldır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026: [Bölüm 18](https://web.stanford.edu/~jurafsky/slp3/18.pdf), s. 2–15 ve 21; [Ek A](https://web.stanford.edu/~jurafsky/slp3/A.pdf), s. 1–4 ve 8–10.

## İlgili konular

- [N-gram dil modelleri](./03a-n-gram-dil-modelleri.md)
- [Doğal dil işlemeye giriş](./01-dogal-dil-islemeye-giris.md#pos-etiketleme)
- [CMP711 ders dizini](./index.md)
