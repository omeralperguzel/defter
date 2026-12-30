# Sözdizimsel ayrıştırma

Bu sayfa `lec13-1-SyntacticParsing.pdf` sunumunu aynı sırayla anlatır.

## Sözdizimi ve öbekler {#sozdizimi}

**Sözdizimi** (*syntax*), sözcüklerin cümle parçalarını, parçaların da cümleyi nasıl kurduğunu inceler. Tek birim gibi davranan sözcük grubuna **öbek** (*constituent*) denir: ad öbeği (NP), eylem öbeği (VP), ilgeç öbeği (PP) (s. 3).

Öbek olmanın kanıtı ortak davranıştır (s. 4):

- NP'ler aynı yerlerde geçer: "**three parties from Brooklyn** arrive", "**they** arrive". Parçası tek başına geçemez: \* "from arrive".
- PP bütün hâlinde yer değiştirir: "**On September seventh** I'd like to fly…", "I'd like to fly **on September seventh**…"

## Bağlamdan bağımsız dilbilgisi {#cfg}

**Bağlamdan bağımsız dilbilgisi** (*context-free grammar*, CFG), öbek yapısını ve sırayı anlatır. Uyum, eylemin tümleç seçimi ve sözcükler arası bağımlılık için ek bilgi gerekir (s. 5).

Neden CFG (s. 6)? Düzenli dilbilgisi **çok zayıftır**, bağlama duyarlı dilbilgisi ve Turing makinesi **gereğinden güçlüdür**. Zayıf biçimlerin algoritmaları daha verimlidir.

**Bileşenler** (s. 7): uç simgeler (sözcükler), uç olmayan simgeler (NP, VP…), $A\to\alpha$ kuralları ve başlangıç simgesi $S$.

**Türetme** (*derivation*): $A\to\alpha$ kuralıyla $\beta A\gamma\Rightarrow\beta\alpha\gamma$. Dilbilgisinin dili, $S$'den türetilebilen bütün dizilerdir: $L_G=\{w\mid S\Rightarrow^*w\}$ (s. 9). Türetme bir **ayrıştırma ağacıyla** (*parse tree*) gösterilir. Diziden ağaca gitmeye **ayrıştırma** (*parsing*) denir.

::: tip Örnek 1 — Soru
Aşağıdaki dilbilgisiyle "I prefer a morning flight" cümlesini türet (s. 8–10).

```text
S → NP VP                        Pronoun → I | they
NP → Pronoun | NOM | Det NOM     Noun → flight | morning | evening
NOM → Noun | Noun NOM            Verb → prefer
VP → Verb NP                     Det → a | the | that
```
:::

::: info Örnek 1 — Cevap
S ⇒ NP VP ⇒ Pronoun VP ⇒ I VP ⇒ I Verb NP ⇒ I prefer NP ⇒ I prefer Det NOM ⇒ I prefer a NOM ⇒ I prefer a Noun NOM ⇒ I prefer a morning NOM ⇒ I prefer a morning Noun ⇒ **I prefer a morning flight**

![Cümlenin ayrıştırma ağacı](./gorseller/13-1-01-agac-morning-flight.svg)
:::

::: tip Alıştırma 1 — Soru
Aynı dilbilgisi şunları üretir mi: (a) "they prefer the evening flight" (b) "I prefer" (c) "flight prefer I"?
:::

::: details Alıştırma 1 — Cevap
- (a) **Evet.** NP → Pronoun, NP → Det NOM, NOM → Noun NOM.
- (b) **Hayır.** Tek VP kuralı Verb NP'dir, nesne gerekir.
- (c) **Evet!** NP → NOM → Noun = flight, nesne NP → Pronoun = I. Dilbilgisi uyumu ve adıl durumunu denetlemediği için **fazla üretir** (*overgeneration*).
:::

## Dilbilgisi geliştirme {#dilbilgisi-gelistirme}

**Cümle türleri** (s. 12):

| Tür | Kural | Örnek |
| --- | --- | --- |
| Bildirme | S → NP VP | He left |
| Emir | S → VP | Get out! |
| Evet-hayır sorusu | S → Aux NP VP | Did you decide? |
| WH sorusu | S → WH-Word Aux NP VP | What did you decide? |

**Ad öbeği:** Bir baş ad (*head noun*) ile önündeki ve arkasındaki niteleyicilerden oluşur (s. 13–14).

- Öndekiler: `NP → (PreDet) (Det) (Card) (Ord) (Quan) (AP) NOM`. Örnek: "all the flights", "the last flight", "the least expensive fare".
- Arkadakiler: PP ("flights **from Ankara**"), çekimsiz yan cümle ("flight **arriving after 5 p.m.**"), ilgi yan cümlesi ("a flight **that serves dinner**").

**Bağlama** (s. 15): `NP → NP and NP`, `VP → VP and VP`, `S → S and S`.

**Özyineleme** (s. 16): `NP → NP PP` ve `VP → VP PP` sınırsız uzayan öbekler kurar: "Flights to Ankara from Istanbul in March on Friday under $100 with lunch".

### Güçlükler {#guclukler}

- **Uyum** (*agreement*): "he flies" doğru, \* "he fly" yanlış. Tekil ve çoğul için ayrı kural yazmak dilbilgisini iki katına çıkarır. Daha iyi yol, simgeleri **özellik yapılarıyla** (*feature structures*) parametrelemektir (s. 17–18).
- **Alt ulamlama** (*subcategorization*): Her eylem her tümleci almaz: \* "I disappeared the cat" (s. 19–20).

| Çerçeve | Eylem | Örnek |
| --- | --- | --- |
| ∅ | eat, sleep | I want to eat |
| NP | prefer | I prefer a morning flight |
| NP NP | show | Show me all flights from Ankara |
| PP(from) PP(to) | fly | I would like to fly from Ankara to Istanbul |
| NP PP(with) | help | Can you help me with a flight |
| VP(to) | prefer | I would prefer to go by THY |
| S | mean | This means THY has a hub in Istanbul |

::: tip Alıştırma 2 — Soru
Alt ulamlama çerçevesi hangisi: (a) "She gave him a book" (b) "He said it rained" (c) "The baby laughed"?
:::

::: details Alıştırma 2 — Cevap
(a) NP NP (b) S (c) ∅ (geçişsiz)
:::

## Ayrıştırma {#ayristirma}

Ayrıştırıcı, yaprakları tam olarak girdiyi kapsayan ve dilbilgisine uyan ağaçları arar (s. 22). "Dilbilgisine uygun", "doğru anlam" demek değildir. Bu bir **arama** problemidir.

![Aynı ağaca iki yönden ulaşma](./gorseller/13-1-02-ayristirma-yonleri.svg)

| | Yukarıdan aşağıya (*top-down*) | Aşağıdan yukarıya (*bottom-up*) |
| --- | --- | --- |
| Başlangıç | $S$ | Sözcükler |
| Güçlü yan | S'ye varamayacak ağaçlarla uğraşmaz | Girdiye dayanmayan ağaç önermez |
| Zayıf yan | Girdiyle uyuşmayan ağaçları dener | S'ye varamayacak ağaçları kurar |

Kaynak: s. 24–29. İkisi de tek başına doğal dil için yeterli değildir.

::: tip Örnek 2 — Soru
"Book that flight" için iki yöntem hangi gereksiz işi yapar (s. 25–28)?
:::

::: info Örnek 2 — Cevap
- **Yukarıdan aşağıya:** `S → NP VP` ve `S → Aux NP VP` de açılır. Oysa ilk sözcük `book` ne Det, ne özel ad, ne Aux'tur.
- **Aşağıdan yukarıya:** `book` hem Noun hem Verb sayılır. Noun okumasından NOM kurulur ama hiçbir S'ye ulaşamaz.

İki yöntem de sonunda `S → VP → Verb NP` ağacını bulur.
:::

### Yalın yukarıdan aşağıya ayrıştırmanın sorunları {#sorunlar}

**1. Sol özyineleme** (*left recursion*, s. 31): $A\Rightarrow^*A\alpha$ ise (örnek: NP → NP PP) derinlik öncelikli ayrıştırıcı sonsuz döngüye girer. Dönüşüm:

$$
A\to A\beta\mid\alpha\quad\Longrightarrow\quad A\to\alpha A',\qquad A'\to\beta A'\mid\varepsilon
$$

Bu, dili korur ama ağaçların doğallığını bozar.

::: tip Alıştırma 3 — Soru
`NP → NP PP | Det Noun` kuralından sol özyinelemeyi kaldır.
:::

::: details Alıştırma 3 — Cevap
$\beta=$ PP, $\alpha=$ Det Noun:

```text
NP  → Det Noun NP'
NP' → PP NP' | ε
```

"the flight from Ankara" artık sola değil sağa dallanan bir ağaç alır.
:::

**2. Belirsizlik** (*ambiguity*, s. 32): Yerel belirsizlik geri dönüşlere, genel belirsizlik birden çok geçerli ağaca yol açar. "Show me the meal on flight 286 from Ankara to Istanbul" için sunum 14 ayrıştırma tahmin eder. PP sayısıyla ağaç sayısı üstel büyür:

| PP sayısı | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- |
| NP ayrıştırması | 2 | 5 | 14 | **42** | **132** |

::: warning Kaynak düzeltmesi
Sunumun 33. sayfası 5 ve 6 PP için 132 ve 469 yazar. `NP → NP PP` ve `PP → Prep NP` ile ağaç sayısı **Catalan sayısıdır**: $C_n=\frac{1}{n+1}\binom{2n}{n}$ = 1, 2, 5, 14, 42, 132, 429. Doğru değerler 5 için 42, 6 için 132'dir.
:::

**3. Alt ağaçları yeniden kurma** (s. 34–36): "a flight from Ankara to Istanbul on THY" ayrıştırılırken geri dönüşler yüzünden `a flight` 4 kez, `from Ankara` 3 kez, `to Istanbul` 2 kez yeniden kurulur.

**Çözüm** dinamik programlamadır (s. 37): Alt problemler tabloya bir kez yazılır, sol özyineleme sorun çıkarmaz, üstel problem $O(N^3)$ zamanda çözülür.

## Earley algoritması {#earley}

**Earley algoritması** girdiyi bir kez gezerek $N+1$ girişli bir **çizelge** (*chart*) doldurur. Girişler sözcükler arasındaki boşluklardır (s. 39).

**Durum** (*state*), noktalı bir kural ve iki konumdur: `A → α • β [i, j]`. Noktanın solu bulunmuş, sağı beklenmektedir. Öbek $i$'de başlar, nokta $j$'dedir (s. 40–42).

![Tahmin, süren ve tamamlanmış durumların konumları](./gorseller/13-1-03-earley-durumlari.svg)

| Durum | Anlamı |
| --- | --- |
| `S → • VP [0,0]` | Tahmin: 0'da başlayan bir S bekleniyor |
| `NP → Det • NOM [1,2]` | Sürüyor: Det bulundu, NOM bekleniyor |
| `VP → Verb NP • [0,3]` | Tamamlandı: VP 0–3 arasını kapsıyor |

**Üç işlem** (s. 50–54):

| İşlem | Ne zaman? | Ne yapar? |
| --- | --- | --- |
| **Tahminci** (*Predictor*) | Noktadan sonra sözcük türü olmayan bir simge $B$ | Her $B\to\gamma$ için `B → • γ [j,j]` ekler |
| **Tarayıcı** (*Scanner*) | Noktadan sonra sözcük türü | Sonraki sözcük uyarsa `B → sözcük • [j,j+1]` ekler |
| **Tamamlayıcı** (*Completer*) | Nokta sonda, `B → γ • [j,k]` | $j$'de $B$ bekleyen her durumun noktasını ilerletir ve $k$'ye ekler |

Aynı durum çizelgeye ikinci kez eklenmez. Bu, sol özyinelemenin sonsuz döngüsünü önler.

```text
earley(sözcükler, dilbilgisi):
  chart[0]'a γ → • S [0,0] ekle
  i = 0 … N:
    chart[i]'deki her durum için:
      nokta sonda değil ve sıradaki simge sözcük türü değilse: TAHMİNCİ
      nokta sonda değil ve sıradaki simge sözcük türüyse:      TARAYICI
      nokta sondaysa:                                          TAMAMLAYICI
  chart döndür
```

`γ → • S` yapay başlangıç durumudur.

::: tip Örnek 3 — Soru
"book that flight" için çizelgeyi doldur (s. 45–49, 57–60).

```text
S → NP VP | Aux NP VP | VP       Det → that | this | a | the
NP → Det NOM | ProperNoun        Noun → flight | meal | money
NOM → Noun | Noun NOM            Verb → book | include | prefer
VP → Verb | Verb NP              Aux → does     ProperNoun → Houston | TWA
```
:::

::: info Örnek 3 — Cevap
Son sütun, tamamlayıcının kullandığı durumlardır. Ağaç bu işaretçilerle kurulur.

| No | Durum | Konum | İşlem | Kaynak |
| --- | --- | --- | --- | --- |
| **Chart[0]** | | | | |
| S0 | γ → • S | [0,0] | Başlangıç | |
| S1 | S → • NP VP | [0,0] | Tahminci | |
| S2 | NP → • Det NOM | [0,0] | Tahminci | |
| S3 | NP → • ProperNoun | [0,0] | Tahminci | |
| S4 | S → • Aux NP VP | [0,0] | Tahminci | |
| S5 | S → • VP | [0,0] | Tahminci | |
| S6 | VP → • Verb | [0,0] | Tahminci | |
| S7 | VP → • Verb NP | [0,0] | Tahminci | |
| **Chart[1]** | | | | |
| S8 | Verb → book • | [0,1] | Tarayıcı | |
| S9 | VP → Verb • | [0,1] | Tamamlayıcı | S8 |
| S10 | S → VP • | [0,1] | Tamamlayıcı | S9 |
| S11 | VP → Verb • NP | [0,1] | Tamamlayıcı | S8 |
| S12 | NP → • Det NOM | [1,1] | Tahminci | |
| S13 | NP → • ProperNoun | [1,1] | Tahminci | |
| **Chart[2]** | | | | |
| S14 | Det → that • | [1,2] | Tarayıcı | |
| S15 | NP → Det • NOM | [1,2] | Tamamlayıcı | S14 |
| S16 | NOM → • Noun | [2,2] | Tahminci | |
| S17 | NOM → • Noun NOM | [2,2] | Tahminci | |
| **Chart[3]** | | | | |
| S18 | Noun → flight • | [2,3] | Tarayıcı | |
| S19 | NOM → Noun • | [2,3] | Tamamlayıcı | S18 |
| S20 | NOM → Noun • NOM | [2,3] | Tamamlayıcı | S18 |
| S21 | NP → Det NOM • | [1,3] | Tamamlayıcı | S14, S19 |
| S22 | VP → Verb NP • | [0,3] | Tamamlayıcı | S8, S21 |
| **S23** | **S → VP •** | **[0,3]** | Tamamlayıcı | S22 |
| S24 | NOM → • Noun | [3,3] | Tahminci | |
| S25 | NOM → • Noun NOM | [3,3] | Tahminci | |

S23 bütün girdiyi kapsayan tamamlanmış bir S'dir: **cümle kabul edilir**. Geriye izleme: S23 → S22 → S8 (book), S21 → S14 (that), S19 → S18 (flight).

Kod harfiyen uygulanırsa Chart[1] ve Chart[3]'e `γ → S •` durumları da eklenir. Sunum bunları göstermez, sonuç değişmez.
:::

::: tip Alıştırma 4 — Soru
Aynı dilbilgisiyle "include Houston" için Chart[1] ve Chart[2]'yi doldur (`γ → S •` hariç).
:::

::: details Alıştırma 4 — Cevap
Chart[1], Örnek 3'tekiyle aynıdır, yalnızca S8 `Verb → include • [0,1]` olur. Chart[2]:

| Durum | Konum | İşlem |
| --- | --- | --- |
| ProperNoun → Houston • | [1,2] | Tarayıcı |
| NP → ProperNoun • | [1,2] | Tamamlayıcı |
| VP → Verb NP • | [0,2] | Tamamlayıcı |
| **S → VP •** | [0,2] | Tamamlayıcı |

Cümle kabul edilir.
:::

::: tip Alıştırma 5 — Soru
Örnek 3'te sözlüğe `Noun → book` eklense Chart[1]'e `Noun → book •` girer mi?
:::

::: details Alıştırma 5 — Cevap
**Hayır.** Tarayıcı yalnızca noktadan sonra **beklenen** sözcük türlerini tarar. 0 konumunda beklenenler Det, ProperNoun, Aux ve Verb'dür, Noun beklenmez. Yukarıdan aşağıya tahmin, gereksiz okumayı böyle eler.
:::

**Genel belirsizlik** (s. 61): Dilbilgisi `S → Verb` ve `S → Noun` ise "book" için Chart[1]'de iki tamamlanmış S bulunur: `S → Verb •` ve `S → Noun •`. Earley ikisini de saklar, **hangisinin doğru olduğunu söylemez**. Seçim için [olasılıksal modeller](./13-2-istatistiksel-ayristirma.md) gerekir.

## Özet {#ozet}

- CFG öbekleri ve sırayı anlatır. Uyum ve alt ulamlama ek mekanizma ister.
- Yalın yukarıdan aşağıya ayrıştırma sol özyineleme, belirsizlik ve tekrar sorunları yaşar.
- PP sayısı arttıkça ağaç sayısı Catalan sayılarıyla, yani üstel büyür.
- Earley üç işlemle çizelge doldurur: tahmin et, tara, tamamla. $O(N^3)$ zamanda bütün ayrıştırmaları tek tabloda saklar.
- Kabul koşulu: Son girişte `S → α • [0,N]`.

## Kaynaklar

- `lec13-1-SyntacticParsing.pdf`, s. 3–62. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır. Earley çizelgeleri kodla yeniden üretilmiştir. Alıştırmalar bu not için yazılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026: [Bölüm 19](https://web.stanford.edu/~jurafsky/slp3/19.pdf), s. 2–16; [Ek F](https://web.stanford.edu/~jurafsky/slp3/F.pdf), s. 2–20. Taslak, dinamik programlama için Earley yerine CKY algoritmasını anlatır.

## İlgili konular

- [İstatistiksel ayrıştırma](./13-2-istatistiksel-ayristirma.md)
- [Sözcük türü etiketleme](./04-2-sozcuk-turu-etiketleme.md)
- [CMP711 ders dizini](./index.md)
