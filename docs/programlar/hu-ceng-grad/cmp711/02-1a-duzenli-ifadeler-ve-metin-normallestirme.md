# Düzenli ifadeler ve metin normalleştirme

Bu sayfa `lec02-1-BasicTextProcessing.pdf` sunumunun 1–36. sayfalarını aynı sırayla anlatır. Sunumun kalanı [alt sözcük sözcükleme ve BPE](./02-1b-alt-sozcuk-sozcukleme-ve-bpe.md) sayfasındadır.

## Düzenli ifadeler {#duzenli-ifadeler}

**Düzenli ifade** (*regular expression*, RE), belirli bir kalıba uyan dizilerin kümesini gösterir. NLP'de metinden parça bulmak ve metni ön işlemek için kullanılır (s. 3–4). **Metin normalleştirme** (*text normalization*), metni daha kullanışlı, standart bir biçime çevirir ve şu işleri kapsar:

| İş | Ne yapar? | Örnek |
| --- | --- | --- |
| Sözcükleme (*tokenization*) | Metni birimlere ayırır. | `:)` ve `#nlproc` tek birim kalmalıdır. |
| Kök biçime indirgeme (*lemmatization*) | Sözcüklerin aynı köke ait olduğunu bulur. | `sang`, `sung` → `sing`; `kitabım`, `kitaplar` → `kitap` |
| Gövdeleme (*stemming*) | Çoğunlukla sondaki ekleri keser, daha kabadır. | `motoring` → `motor` |
| Cümle bölütleme (*sentence segmentation*) | Metni cümlelere ayırır. | |

### Biçimsel tanım {#re-tanimi}

$\Sigma$ alfabesi üzerinde düzenli ifadeler şöyle kurulur (s. 4):

- Boş dizi $\varepsilon$ ve her $a\in\Sigma$ birer düzenli ifadedir.
- $E_1$ ve $E_2$ düzenli ifadeyse $E_1|E_2$ (veya) ve $E_1E_2$ (ardışıklık) de öyledir.
- $E$ düzenli ifadeyse $E^*$ (sıfır veya daha çok) ve $E^+$ (bir veya daha çok) de öyledir.

### Python'da kalıplar {#python-kaliplari}

Python'da kalıp `r"..."` biçiminde yazılır. En basit kalıp düz karakter dizisidir. `r"woodchuck"` büyük harfle başlayan `Woodchuck` ile **eşleşmez** (s. 5).

| Kalıp | Anlamı | Örnek |
| --- | --- | --- |
| `[wW]` | Ayraç içindekilerden biri | `r"[wW]oodchuck"` |
| `[A-Z]`, `[0-9]` | Aralıktan bir karakter | Büyük harf, rakam |
| `[^a-z]` | Aralıkta **olmayan** bir karakter | `^` yalnızca başta olumsuzlar |
| `a\|b` | a veya b | `r"woodchuck\|groundhog"` |
| `*` | Öncekinden sıfır veya daha çok | `r"ba*"`: b, ba, baa |
| `+` | Öncekinden bir veya daha çok | `r"ba+"`: ba, baa |
| `?` | Önceki isteğe bağlı | `r"colou?r"`: color, colour |
| `{m,n}` | m ile n arası yineleme | `r"b{2,3}"`: bb, bbb |
| `.` | Satır sonu dışında herhangi bir karakter | `r"beg.n"`: begin, begun |
| `^`, `$` | Dizinin başı, sonu | `r"^The dog\.$"` |

Kaynak: s. 6–11.

::: tip Örnek 1 — Soru
`r"[^Ss]"`, `r"[e^]"` ve `r"a^b"` kalıplarında `^` işaretinin görevi nedir?
:::

::: info Örnek 1 — Cevap
- `[^Ss]`: `^` ayracın **ilk** karakteridir, olumsuzlar. S ve s dışındaki bir karakterle eşleşir.
- `[e^]`: `^` başta değildir, sıradan bir karakterdir. e veya ^ ile eşleşir.
- `a^b`: Sunum bunu düz `a^b` kalıbı olarak verir (s. 7). Python'da ayraç dışındaki `^` **satır başı çapasıdır**, bu yüzden düz işareti aramak için `r"a\^b"` yazılmalıdır.
:::

### İşleç önceliği {#oncelik}

En yüksekten en düşüğe (s. 12): parantez `()` → sayaçlar `* + ? {}` → ardışıklık ve çapalar → veya `|`.

::: tip Alıştırma 1 — Soru
`r"the*"` kalıbı `theeee` ve `thethe` dizilerinin tamamıyla eşleşir mi? `thethe` için nasıl bir kalıp gerekir?
:::

::: details Alıştırma 1 — Cevap
`theeee` ile eşleşir, `thethe` ile eşleşmez. `*` ardışıklıktan önceliklidir, yalnızca `e` harfine uygulanır. Bütün sözcüğü yinelemek için parantez gerekir: `r"(the)*"`.
:::

### Kısaltmalar ve kaçış {#kisaltmalar}

| Kalıp | Açılımı |
| --- | --- |
| `\d`, `\D` | Rakam `[0-9]`, rakam olmayan |
| `\w`, `\W` | Sözcük karakteri `[a-zA-Z0-9_]`, olmayan |
| `\s`, `\S` | Boşluk karakteri, olmayan |
| `\b`, `\B` | Sözcük sınırı, sınır olmayan konum |
| `\.`, `\*`, `\?` | Özel karakterin kendisi |

Kaynak: s. 13–14. Açılımlar ASCII içindir. Python 3'te `str` kalıplarında `\w`, `ş` ve `ğ` gibi harfleri de kapsar.

::: tip Örnek 2 — Soru
Aşağıdaki cümlede yalnızca İngilizce belirteç olan `the` sözcüklerini bul (s. 15).

`The book and the other book are not theology books. We breathe the air.`
:::

::: info Örnek 2 — Cevap
| Kalıp | Eşleşme | Sorun |
| --- | --- | --- |
| `the` | 5 | `The` kaçar, `other`, `theology`, `breathe` yanlışlıkla gelir. |
| `[tT]he` | 6 | `The` bulunur, yanlış eşleşmeler sürer. |
| `[tT]he\b` | 4 | `breathe` hâlâ eşleşir. |
| `\b[tT]he` | 4 | `theology` hâlâ eşleşir. |
| `\b[tT]he\b` | **3** | Doğru sonuç: `The`, `the`, `the` |

İki tür hata azaltılır: gerekeni kaçırmak (*false negative*) ve gerekmeyeni almak (*false positive*).
:::

::: tip Alıştırma 2 — Soru
`27/09/2019` ve `03.11.2021` gibi gün ve ayı iki haneli yazılmış tarihleri bulan bir kalıp yaz. Kalıbın sınırı nedir?
:::

::: details Alıştırma 2 — Cevap
`r"\b\d{2}[./]\d{2}[./]\d{4}\b"`

`1.5.2020` bulunmaz, bunun için `\d{1,2}` gerekir. Kalıp `99/99/2019` gibi geçersiz tarihleri de kabul eder. Biçimi denetler, takvimi denetlemez.
:::

### Düzenli ifadeler ve özdevinirler {#fsa}

Her düzenli ifade bir **sonlu durumlu özdevinirle** (*finite-state automaton*, FSA) gerçekleştirilebilir. Belirlenimci (*deterministic*, DFA) ve belirlenimci olmayan (*non-deterministic*, NFA) türleri vardır, her NFA bir DFA'ya dönüştürülebilir. Düzenli ifadeler, sonlu özdevinirler ve düzenli diller (*regular languages*) aynı dil sınıfını tanımlar (s. 16).

Bir FSA beş bileşenden oluşur (s. 18): sonlu durum kümesi $Q$, girdi alfabesi $\Sigma$, başlangıç durumu $q_0$, kabul durumları $F$ ve geçiş işlevi $\delta(q,i)$. DFA'da her durumdan her simge için tam bir ok çıkar ve boş dizi geçişi yoktur.

![Sondan ikinci karakteri 1 olan dizileri kabul eden dört durumlu DFA](./gorseller/02-1-01-dfa-sondan-ikinci-bir.svg)

::: tip Örnek 3 — Soru
Yukarıdaki DFA, sondan ikinci karakteri 1 olan dizileri kabul eder. Düzenli ifadesi `(0|1)*1(0|1)` biçimindedir (s. 17). `0110` ve `101` kabul edilir mi?
:::

::: info Örnek 3 — Cevap
- `0110`: $q_0\xrightarrow{0}q_0\xrightarrow{1}q_1\xrightarrow{1}q_2\xrightarrow{0}q_3$. $q_3\in F$, **kabul**.
- `101`: $q_0\xrightarrow{1}q_1\xrightarrow{0}q_3\xrightarrow{1}q_1$. $q_1\notin F$, **ret**.

Durumlar okunan son iki karakteri hatırlar: $q_0$ → 00, $q_1$ → 01, $q_2$ → 11, $q_3$ → 10. Başlangıçta eksik karakterler 0 sayılır.
:::

## Metin normalleştirme {#metin-normallestirme}

Neredeyse her NLP görevi üç adımla başlar: sözcükleri ayırma, sözcük biçimlerini standartlaştırma, cümleleri ayırma (s. 20).

### Sözcük nedir? {#sozcuk-nedir}

Yanıt göreve göre değişir (s. 21–22). Noktalama ayrı sözcük sayılabilir. `The` ile `the` aynı sayılabilir ama `US` ile `us` farklıdır.

- **Kök biçim** (*lemma*): Aynı gövdeyi, temel sözcük türünü ve anlamı paylaşan biçimlerin ortak adı. `cat` ve `cats` aynı kök biçimdedir.
- **Sözcük biçimi** (*wordform*): Sözcüğün çekimlenmiş veya türetilmiş hâli. `cat` ve `cats` farklı biçimlerdir.
- **Sözcük türü örneği, tip** (*type*): Derlemdeki farklı sözcüklerden her biri. Sayısı $|V|$, yani sözlük büyüklüğüdür.
- **Sözcükbirim** (*token*): Metindeki her geçiş. Sayısı $N$'dir.

| Derlem | $N$ | $\lvert V\rvert$ |
| --- | --- | --- |
| Shakespeare | 884 bin | 31 bin |
| Switchboard telefon konuşmaları | 2,4 milyon | 20 bin |
| Brown | 1 milyon | 38 bin |
| Google N-grams | 1 trilyon | 13 milyon |

Kaynak: s. 23. Konuşma dilinde sözcük çeşitliliği daha azdır: Switchboard, Brown'dan büyüktür ama sözlüğü daha küçüktür.

::: tip Örnek 4 — Soru
"He stepped out into the hall, was delighted to encounter a water brother." cümlesinde kaç sözcükbirim vardır (s. 21)?
:::

::: info Örnek 4 — Cevap
Noktalama sayılmazsa **13**. Virgül ve nokta da sayılırsa **15**.
:::

::: tip Alıştırma 3 — Soru
"Kedi kediyi gördü, kedi kaçtı." cümlesinde noktalama sayılmadan ve küçük harfe çevrilerek $N$ ve $|V|$ kaçtır? Kök biçim kullanılırsa $|V|$ kaç olur?
:::

::: details Alıştırma 3 — Cevap
Sözcükbirimler: kedi, kediyi, gördü, kedi, kaçtı. $N=5$. Tipler: kedi, kediyi, gördü, kaçtı. $|V|=4$.

Kök biçimle `kediyi` → `kedi` olur ve **$|V|=3$** (kedi, gör, kaç). Türkçe gibi zengin çekimli dillerde bu fark büyüktür.
:::

### Sözcükleme {#sozcukleme}

Sözcükleme her şeyden önce çalışır, bu yüzden hızlı olmalıdır. Genellikle verimli özdevinirlere derlenen düzenli ifadelerle yapılır (s. 25). Başlıca kararlar (s. 26):

- **Noktalama ayrılır:** `apple, orange` → `apple` `,` `orange`
- **Bazen içeride kalır:** `m.p.h.`, `Ph.D.`, `AT&T`, `$43.55`, `27/09/2019`, URL'ler, `#nlproc`
- **Kısaltılmış ekler açılabilir:** `we're` → `we` `are`
- **Çok sözcüklü ifadeler birleşebilir:** `New York` tek birim olabilir.

### Python'da sözcükleme {#python-sozcukleme}

`re.findall(kalıp, metin)` çakışmayan eşleşmeleri soldan sağa döndürür. Sonuç, kalıptaki **yakalayan grup** (*capturing group*) sayısına bağlıdır: Grup yoksa tüm eşleşme, bir grup varsa o grup, birden çok grup varsa demet listesi gelir. `(?:...)` gruplar ama yakalamaz (s. 27–28).

::: tip Örnek 5 — Soru
`"the evening shows start at 7:00pm and 10:15pm. the morning show at 9:00."` metninde aşağıdaki dört kalıp ne döndürür (s. 28)?
:::

::: info Örnek 5 — Cevap
| Kalıp | Yakalanan | Sonuç |
| --- | --- | --- |
| `(\d\d?:\d\d)(am\|pm)?` | İki grup | `[('7:00','pm'), ('10:15','pm'), ('9:00','')]` |
| `(?:\d\d?:\d\d)(am\|pm)?` | Yalnızca am/pm | `['pm', 'pm', '']` |
| `(\d\d?:\d\d)(?:am\|pm)?` | Yalnızca saat | `['7:00', '10:15', '9:00']` |
| `(?:\d\d?:\d\d)(?:am\|pm)?` | Grup yok, tüm eşleşme | `['7:00pm', '10:15pm', '9:00']` |
:::

::: tip Örnek 6 — Soru
`That U.S.A. poster-print costs $12.40...` cümlesini `\w+`, `\S+` ve aşağıdaki ayrıntılı kalıpla sözcükle (s. 29).

```python
pattern = r"""(?x)
    (?:[A-Z]\.)+          # kısaltmalar
  | \w+(?:-\w+)*          # içinde tire olabilen sözcükler
  | \$?\d+(?:\.\d+)?%?    # para ve yüzde
  | \.\.\.                # üç nokta
  | [][.,;\"\'?():_-]     # tek karakterlik birimler
"""
```
:::

::: info Örnek 6 — Cevap
| Kalıp | Sonuç |
| --- | --- |
| `\w+` | `That` `U` `S` `A` `poster` `print` `costs` `12` `40` |
| `\S+` | `That` `U.S.A.` `poster-print` `costs` `$12.40...` |
| Ayrıntılı | `That` `U.S.A.` `poster-print` `costs` `$12.40` `...` |

`\w+` kısaltmayı ve fiyatı böler. `\S+` üç noktayı fiyata yapıştırır. Ayrıntılı kalıp ikisini de çözer.
:::

::: warning Kaynak düzeltmesi
Sunum (s. 29) ayrıntılı kalıbın `'$', '12.40'` ürettiğini yazar. Kod çalıştırıldığında `$12.40` **tek** birim çıkar, çünkü `\$?\d+(?:\.\d+)?%?` seçeneği dolar işaretiyle birlikte eşleşir. `'$', '12.40'` çıktısı aynı slayttaki `nltk.word_tokenize` sonucuna aittir.
:::

::: tip Alıştırma 4 — Soru
Aynı ayrıntılı kalıp `costs 12.40 or 45%` metnini nasıl böler? Sorunu gider.
:::

::: details Alıştırma 4 — Cevap
`costs` `12` `.` `40` `or` `45` çıkar, `%` kaybolur. Seçenekler soldan sağa denenir ve `\w+` rakamları sayı kalıbından **önce** yakalar. Sayı satırını sözcük satırının önüne taşımak yeterlidir: `costs` `12.40` `or` `45%`.
:::

### Dile özgü sorunlar {#dile-ozgu}

- **Fransızca:** `L'ensemble` iki sözcüğe ayrılabilir.
- **Almanca:** Birleşik adlar bitişik yazılır (`Lebensversicherungsgesellschaftsangestellter`), birleşik sözcük ayırıcı gerekir.
- **Çince ve Japonca:** Sözcükler arasında boşluk yoktur (s. 30).

Çincede temel yöntem **en uzun eşleşmedir** (*maximum matching*): İşaretçiden başlayan en uzun sözlük sözcüğünü al, işaretçiyi sonuna taşı, yinele (s. 31). Bir Çince sözcük ortalama 2,4 karakterdir.

::: tip Örnek 7 — Soru
En uzun eşleşmeyi `thetabledownthere` dizisine uygula. Sözlük: `the, theta, table, bled, down, own, there` (s. 32).
:::

::: info Örnek 7 — Cevap
1. Baştaki en uzun eşleşme `the` değil **`theta`** olur.
2. Kalan `bledownthere` → **`bled`**
3. Kalan `ownthere` → **`own`**, sonra **`there`**

Sonuç: `theta bled own there`. Doğrusu `the table down there` olmalıydı. Yöntem açgözlüdür (*greedy*) ve geri dönmez. İngilizcede genellikle başarısız, kısa sözcüklü Çincede başarılıdır. Olasılıksal yöntemler daha iyidir.
:::

### Sözcük normalleştirme {#sozcuk-normallestirme}

Birden çok biçim tek biçime indirgenir: `USA` ve `US` gibi. Bilgi erişiminde (*information retrieval*) `US` sorgusunun `USA` geçen belgeyi bulması istenir. **Küçük harfe çevirme** (*case folding*) aramada yararlıdır, çeviri ve bilgi çıkarımında büyük harf bilgi taşıyabilir (`US` ile `us`) (s. 33).

### Kök biçime indirgeme ve gövdeleme {#lemma-stem}

**Kök biçime indirgeme** doğru sözlük biçimini bulur: `am, are, is` → `be`. En gelişmiş yöntemler tam biçimbilimsel ayrıştırma yapar. Biçimbirimler ikiye ayrılır: ana anlamı veren **gövde** (*stem*) ve ek anlam katan **ekler** (*affix*) (s. 34).

**Gövdeleme** yalnızca sondaki ekleri keser. Yaygın Porter gövdeleyicisi, her geçişin çıktısını sonrakine veren yeniden yazma kuralları kullanır (s. 35):

| Kural | Örnek |
| --- | --- |
| `ATIONAL` → `ATE` | `relational` → `relate` |
| `ING` → $\varepsilon$, gövdede ünlü varsa | `motoring` → `motor` |
| `SSES` → `SS` | `grasses` → `grass` |

::: tip Alıştırma 5 — Soru
`ING` kuralındaki "gövdede ünlü varsa" koşulu neden gerekir? `sing` ve `singing` ile göster.
:::

::: details Alıştırma 5 — Cevap
`singing` → `sing`: kalan `sing` ünlü içerir, kural uygulanır. `sing` → `s`: kalan `s` ünlü içermez, kural **uygulanmaz**. Koşul olmasaydı `sing` yanlışlıkla `s` olurdu.
:::

### Cümle bölütleme {#cumle-bolutleme}

`?` ve `!` görece açık cümle sonu işaretleridir. Nokta belirsizdir: `Inc.`, `Dr.`, `.02%`, `4.3`. Çözüm, her nokta için "cümle sonu / değil" kararı veren ikili bir sınıflandırıcıdır. Elle yazılmış kurallar, düzenli ifadeler veya makine öğrenmesi kullanılabilir (s. 36).

::: tip Alıştırma 6 — Soru
"Dr. Ayşe 3.5 saat bekledi. Sonra gitti." metninde kaç nokta, kaç cümle sonu vardır? "Noktadan sonra boşluk ve büyük harf geliyorsa cümle biter" kuralı doğru çalışır mı?
:::

::: details Alıştırma 6 — Cevap
4 nokta, **2 cümle sonu**. Kural `Dr. Ayşe` arasında yanlışlıkla cümle bitirir. `3.5` için doğru davranır. Metin sonundaki noktayı ise ayrıca ele almak gerekir. Bir kısaltma listesi ilk hatayı giderir.
:::

## Özet {#ozet}

- Düzenli ifadeler metin kalıplarını tanımlar ve sonlu özdevinirlerle aynı gücü taşır.
- Öncelik sırası parantez, sayaç, ardışıklık, veya biçimindedir. Yanlış eşleşmelerin çoğu öncelikten, eksik `\b` sınırından veya seçeneklerin sırasından doğar.
- Normalleştirme üç iştir: sözcükleme, sözcük biçimini standartlaştırma, cümle bölütleme.

| Karşılaştırma | Birincisi | İkincisi |
| --- | --- | --- |
| Sözcükbirim / tip | Her geçiş ($N$) | Farklı sözcük ($\lvert V\rvert$) |
| Sözcük biçimi / kök biçim | `cats` | `cat` |
| Kök biçime indirgeme / gövdeleme | Doğru sözlük biçimi, karmaşık | Ek kesme, hızlı ve kaba |
| `(...)` / `(?:...)` | Gruplar ve yakalar | Yalnızca gruplar |

## Kaynaklar

- `lec02-1-BasicTextProcessing.pdf`, s. 1–36. PDF bu depoda bulunmaz. Örneklerin girdileri sunumdandır, alıştırmaların çoğu bu not için yazılmıştır. Kod çıktıları Python'un `re` kitaplığıyla yeniden üretilmiştir. `nltk.word_tokenize` çıktısı sunumdan aktarılmıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026, [Bölüm 2](https://web.stanford.edu/~jurafsky/slp3/2.pdf): s. 2–6 (sözcük ve biçimbirim), s. 16–23 (düzenli ifadeler), s. 25–27 (kural tabanlı sözcükleme ve cümle bölütleme).

## İlgili konular

- [Doğal dil işlemeye giriş](./01-dogal-dil-islemeye-giris.md)
- [Alt sözcük sözcükleme ve BPE](./02-1b-alt-sozcuk-sozcukleme-ve-bpe.md)
- [CMP711 ders dizini](./index.md)
