# Doğal dil işlemeye giriş

Bu sayfa `lec01-introduction.pdf` sunumunu aynı sırayla anlatır. **Örneklerin** cevabı açıktır. **Alıştırmalarda** önce soruyu çöz, sonra cevap kutusunu aç. Konuların toparlandığı [özet](#ozet) sayfanın sonundadır.

## Doğal dil işleme nedir? {#nlp-nedir}

**Doğal dil işleme** (*natural language processing*, NLP), insan dilinde verilen girdiyi bilgisayarla çözümleyip işe yarar bir gösterime dönüştürme sürecidir (s. 2).

- **Birincil amaç:** Bilgisayarlara insan diliyle ilgili yararlı işler yaptırmak. İnsan-makine iletişimini sağlamak, insanlar arası iletişimi geliştirmek, metin ve konuşma işlemek bu işlerdendir.
- **İkincil amaç:** İnsan dilini daha iyi anlamak.

## Doğal dilin biçimleri {#dilin-bicimleri}

Bir NLP sisteminin girdisi ve çıktısı **yazılı metin** veya **konuşma** olabilir. Ders çoğunlukla yazılı metinle ilgilenir (s. 3).

| Girdi | Gerekenler |
| --- | --- |
| Yazılı metin | Sözcük, sözdizim ve anlam bilgisi, söylem bilgisi, dünya bilgisi |
| Konuşma | Yukarıdakilerin tümü, ayrıca konuşma tanıma (*speech recognition*) ve konuşma sentezleme (*speech synthesis*) |

## NLP görevleri {#nlp-gorevi}

İnsan dili hakkında bilgi kullanmayı gerektiren uygulama bir NLP görevidir. Sözcük saymak için neyin sözcük olduğunu bilmek gerekir, bu yüzden **sözcük sayma bir NLP görevidir**. Satır veya bayt sayma değildir (s. 4).

::: tip Alıştırma 1 — Soru
Hangileri dil bilgisi gerektirir?

- (a) Dosya boyutunu bulma
- (b) Cümle sayma
- (c) Satır sayma
- (d) `car` ve `cars` sözcüklerini aynı kökte toplama
:::

::: details Alıştırma 1 — Cevap
**b ve d.** Cümle saymak için noktanın cümle sonu mu, kısaltma mı olduğunu bilmek gerekir. Kök bulmak, sözcüğün yapısını bilmeyi ister. Dosya boyutu ve satır sayısı ise dilden bağımsız bulunur.
:::

Büyük görevler çok daha fazla dil bilgisi ister. Sunum dördünü tanıtır: diyalog sistemleri, makine çevirisi, soru yanıtlama ve bilgi çıkarımı.

### Diyalog sistemleri {#diyalog-sistemleri}

İnsanlarla doğal dilde konuşan programlara **diyalog sistemi** (*dialogue system*) veya konuşma aracısı (*conversational agent*) denir. Sunumun örneği, *2001: A Space Odyssey* filmindeki HAL bilgisayarıdır. Böyle bir sistem şunlara gereksinim duyar (s. 5):

- konuşma tanıma ve sentezleme
- kullanılan sözcüklerin bilgisi
- sözcüklerin nasıl öbek kurduğu ve öbeklerin anlamı
- söylem bilgisi

### Makine çevirisi {#makine-cevirisi}

**Makine çevirisi** (*machine translation*, MT), bir belgeyi bir dilden diğerine otomatik olarak aktarır. Sunum, Stanford Phrasal ve Google Translate çıktılarından sonra ChatGPT ile bir İngilizce-Türkçe çeviri gösterir (s. 6–7).

::: tip Örnek 1 — Soru
Sunumdaki çeviride (s. 7) kaynak cümlenin hangi bilgisi kaybolmuştur?

- **Kaynak:** "The field of NLP is primarily concerned with getting computers to perform useful and interesting tasks with human languages."
- **Çeviri:** "NLP (Doğal Dil İşleme) alanı, bilgisayarların insan dillerini kullanarak faydalı ve ilginç görevleri yerine getirmesini sağlamakla ilgilenir."
:::

::: info Örnek 1 — Cevap
**`primarily` ("öncelikle") çevrilmemiştir.** Kaynak cümle bunun alanın birincil uğraşı olduğunu söyler ve ikincil bir uğraşa yer bırakır. Çeviri akıcıdır ama bu ayrımı taşımaz. Akıcılık ile anlamı eksiksiz aktarmak farklı ölçütlerdir.
:::

### Soru yanıtlama {#soru-yanitlama}

**Soru yanıtlama** (*question answering*, QA), kolaydan zora uzanan sorulara yanıt bulur (s. 8).

| Soru türü | Gereken işlem | Sunumdaki örnek |
| --- | --- | --- |
| Tanım (*definition*) | Anlamı bulma | "Divergent" ne demektir? |
| Olgu (*factoid*) | Tarih, yer gibi tek bir bilgiyi bulma | Abraham Lincoln hangi yıl doğdu? |
| Karmaşık | Bilgi çıkarma, çıkarım (*inference*), birden çok kaynağı özetleme | Bilim insanları insan klonlamanın etiği hakkında ne düşünüyor? |

::: tip Örnek 2 — Soru
"Abraham Lincoln hangi yıl doğdu?" ve "O yıl ABD'de kaç eyalet vardı?" sorularını yanıtla. İkinci soru neden daha zordur? (Sorular s. 8'dedir, sunum yanıtlarını vermez.)
:::

::: info Örnek 2 — Cevap
**1. adım:** Lincoln 1809'da doğdu. Bu, tek bir olguyu bulmaktır.

**2. adım:** "O yıl" ifadesi önceki sorunun yanıtına, 1809'a bağlanır.

**3. adım:** Ohio 1803'te 17. eyalet, Louisiana 1812'de 18. eyalet oldu. 1809 bu iki tarihin arasındadır.

**Sonuç: 17 eyalet.** İkinci soru hem önceki cümleye bağlanmayı hem de tarihler üzerinde çıkarım yapmayı gerektirir.
:::

::: tip Alıştırma 2 — Soru
"18. yüzyılın sonuna kadar İngiltere'ye ne kadar Çin ipeği ihraç edildi?" sorusuna ChatGPT ticaretin büyüdüğünü anlatır. Ayrıca 1780'lerde Britanya'nın Çin'den ithalatının yılda yaklaşık 1 milyon sterlin olduğunu yazar (s. 10). Soru yanıtlanmış mıdır?
:::

::: details Alıştırma 2 — Cevap
**Hayır.** Soru ipeğin miktarını sorar. Verilen sayı Çin'den yapılan **tüm** ithalatın **yıllık değeridir**, ipeğin toplam miktarı değildir. Metin de kesin sayının güç bulunduğunu söyler. Uzun ve konuyla ilgili bir yanıt, sorulanı yanıtlamış olmayabilir.
:::

### NLP problemleri çözüldü mü? {#cozuldu-mu}

Sunum bu soruyu bir ChatGPT örneğiyle sorar (s. 11).

::: tip Örnek 3 — Soru
Kullanıcı şunu soruyor: "Arabamı yıkatmak istiyorum. Yıkama yeri evimden 50 metre ötede. Yürümemi mi, arabayla gitmemi mi önerirsin?" Sistem, mesafe kısa olduğu için **yürümeyi** öneriyor. Yanıt neden yanlıştır?
:::

::: info Örnek 3 — Cevap
**Arabanın da yıkama yerine gitmesi gerekir.** Sistem soruyu yalnızca bir mesafe sorusu gibi ele alır, kullanıcının amacını hesaba katmaz. Eksik olan şey sözcük veya dilbilgisi değil, [dünya bilgisidir](#dil-bilgisi-duzeyleri).
:::

### Bilgi çıkarımı {#bilgi-cikarimi}

**Bilgi çıkarımı** (*information extraction*, IE), doğal dildeki metinden olayları ve özniteliklerini çıkarır (s. 12–13).

::: tip Örnek 4 — Soru
15 Ocak 2012 tarihli, `curriculum meeting` konulu bir e-postada "It will be in Gates 159 tomorrow from 10:00-11:30" yazıyor. Olay kaydını doldur (s. 12).
:::

::: info Örnek 4 — Cevap
![Tarihi 15 Ocak olan e-postadaki yarın ifadesinin 16 Ocak tarihli olay kaydına dönüşmesi](./gorseller/01-01-e-postadan-olay-kaydina.svg)

| Alan | Metindeki ipucu | Değer |
| --- | --- | --- |
| Olay | `curriculum meeting` | Müfredat toplantısı |
| Tarih | `tomorrow` + gönderim tarihi | 15 Ocak + 1 gün = **16 Ocak 2012** |
| Başlangıç | `10:00` | 10:00 |
| Bitiş | `11:30` | 11:30 |
| Yer | `Gates 159` | Gates 159 |

`tomorrow` tek başına bir tarih değildir, gönderim tarihiyle birlikte çözülür.
:::

::: tip Alıştırma 3 — Soru
ChatGPT'ye "We are going to meet tomorrow in the science building room:14 on 15:30 for the curriculum meeting." cümlesi verilince tarih alanına `Tomorrow` yazıyor (s. 13). Neden kesin bir tarih yazmıyor?
:::

::: details Alıştırma 3 — Cevap
Girdide **başvuru tarihi yoktur**. Örnek 4'te e-postanın gönderim tarihi vardı, burada cümlenin ne zaman yazıldığı bilinmiyor. Takvim tarihi uydurmak yerine `Tomorrow` bırakmak daha doğrudur.
:::

## Dil teknolojilerinin durumu {#dil-teknolojileri}

Sunum görevleri zorluklarına göre üç gruba ayırır (s. 14). Aşağıdaki harita bu gruplamayı korur, örnek cümleler bu not için yazılmıştır.

![Dil teknolojilerinin üç zorluk grubu ve her görev için kısa bir örnek](./gorseller/01-02-dil-teknolojileri.svg)

| Görev | Ne yapar? |
| --- | --- |
| İstenmeyen ileti saptama (*spam detection*) | İletiyi istenen veya istenmeyen diye ayırır. |
| Sözcük türü etiketleme (*POS tagging*) | Sözcüğe ad, eylem gibi bir tür verir. |
| Adlandırılmış varlık tanıma (*named entity recognition*, NER) | Kişi, kurum ve yer adlarını bulur. |
| Duygu çözümlemesi (*sentiment analysis*) | Metindeki tutumu olumlu veya olumsuz diye belirler. |
| Eşgönderim çözümleme (*coreference resolution*) | Aynı varlığı gösteren ifadeleri eşleştirir. |
| Sözcük anlamı belirginleştirme (*word sense disambiguation*, WSD) | Sözcüğün bağlamdaki anlamını seçer. |
| Ayrıştırma, makine çevirisi, bilgi çıkarımı | Yapıyı, çeviriyi veya olay kaydını üretir. |
| Soru yanıtlama | Kanıt ve çıkarım isteyen soruları yanıtlar. |
| Başka sözcüklerle anlatım (*paraphrase*) | Aynı anlamı taşıyan cümleleri tanır. |
| Özetleme (*summarization*) | Birden çok bilgiden kısa bir sonuç çıkarır. |
| Diyalog | Konuşmayı amaca uygun sürdürür. |

::: tip Alıştırma 4 — Soru
"Einstein met with UN officials in Princeton" cümlesindeki adlandırılmış varlıkları ve türlerini bul (s. 14).
:::

::: details Alıştırma 4 — Cevap
`Einstein` → kişi (PERSON), `UN` → kurum (ORG), `Princeton` → yer (LOC).
:::

## Dil işlemede kullanılan bilgi {#dil-bilgisi-duzeyleri}

Dil işleme uygulamalarını diğer veri işleme sistemlerinden ayıran şey **dil bilgisi** (*knowledge of language*) kullanmalarıdır (s. 15–16).

| Düzey | Neyi inceler? |
| --- | --- |
| Sesbilim (*phonology*) | Sözcüklerin, onları gerçekleştiren seslerle ilişkisini |
| Biçimbilim (*morphology*) | Sözcüklerin biçimbirimlerden nasıl kurulduğunu |
| Sözdizim (*syntax*) | Sözcüklerin doğru cümleleri nasıl kurduğunu, cümledeki yapısal görevlerini ve hangi öbeğin hangisinin parçası olduğunu |
| Anlambilim (*semantics*) | Sözcük anlamlarını ve bunların cümle anlamına nasıl birleştiğini, bağlamdan bağımsız olarak |
| Söylem (*discourse*) | Önceki cümlelerin sonraki cümlenin yorumunu nasıl etkilediğini |
| Dünya bilgisi (*world knowledge*) | Dünyaya ilişkin genel bilgiyi, konuşanların birbirinin inanç ve amaçları hakkında bilmesi gerekenleri |

**Biçimbirim** (*morpheme*), dilin anlam taşıyan en küçük birimidir.

## NLP neden zordur? {#belirsizlik-turleri}

Doğal dil biçim ve yapı bakımından çok zengindir ve çok **belirsizdir** (*ambiguous*). Anlamın nasıl gösterileceğine ve hangi yapının hangi anlama karşılık geldiğine karar vermek gerekir (s. 17).

- **Bir girdi birçok anlama gelebilir.** Bunun kaynakları şunlardır:
  - **Sözcüksel belirsizlik** (*lexical ambiguity*): Sözcüğün farklı anlamları vardır.
  - **Sözdizimsel belirsizlik** (*syntactic ambiguity*): Cümle farklı biçimlerde ayrıştırılabilir.
  - **Eksik bilgiyi yorumlama:** Adılın kimi veya neyi gösterdiği bulunmalıdır.
  - **Bağlam:** Cümlenin bağlamı anlamını değiştirebilir.
- **Birçok girdi aynı anlama gelebilir.**
- Girdinin parçaları arasındaki etkileşim açık değildir.

::: tip Alıştırma 5 — Soru
Her örnekteki belirsizliğin kaynağını bul.

- (a) "Yüz" sözcüğü
- (b) "Ali Can'a kitabını verdi" cümlesinde kitabın sahibi
- (c) "Genç kadına baktı" cümlesi
:::

::: details Alıştırma 5 — Cevap
- **(a) Sözcüksel:** Sayı, surat veya `yüzmek` eyleminin emir biçimi.
- **(b) Gönderim:** Kitap Ali'nin, Can'ın veya başka birinin olabilir.
- **(c) Sözdizimsel:** [Genç kadına] baktı veya [Genç] [kadına] baktı.
:::

## Belirsizlik {#belirsizlik}

### İngilizce örnek: I made her duck {#i-made-her-duck}

Sunum bu cümlenin kaç yorumu olduğunu ve belirsizliğin nereden geldiğini sorar (s. 18–19).

::: tip Örnek 5 — Soru
`I made her duck.` cümlesi hangi anlamlara gelebilir? Belirsizlik hangi sözcüklerden kaynaklanır?
:::

::: info Örnek 5 — Cevap
**Sunumdaki beş yorum**

1. Ona ördek pişirdim.
2. Ona ait ördeği pişirdim.
3. Onun oyuncak ördeğini yaptım.
4. Onun aniden eğilmesine neden oldum.
5. Büyü yapıp onu ördeğe çevirdim.

**Belirsizliğin kaynakları**

| Sözcük | Belirsizlik | Seçenekler |
| --- | --- | --- |
| `duck` | Biçimbilimsel ve sözdizimsel | Ad (ördek) veya eylem (eğilmek) |
| `her` | Sözdizimsel | Yönelme (ona) veya iyelik (onun) |
| `make` | Anlamsal | Pişirmek veya üretmek |
| `make` | Sözdizimsel | Tek nesne (2), iki nesne (5), nesne ve eylem (4) |
:::

Konuşmada belirsizlik daha da artar, çünkü **sözcük sınırlarını** da bulmak gerekir (s. 18).

::: tip Alıştırma 6 — Soru
`I made her duck` için sunumdaki listede olmayan bir yorum bul.
:::

::: details Alıştırma 6 — Cevap
"Ona bir (oyuncak) ördek yaptım." Burada `make` "üretmek" anlamındadır, `her` ise alıcıdır. 3. yorumdan farkı şudur: 3. yorumda ördek ona aittir, burada ördek onun için yapılmıştır. Sunum da listesini "bazı yorumlar" diye sunar.
:::

### Türkçe örnek: Adamı gördüm {#adami-gordum}

::: tip Örnek 6 — Soru
`Adamı gördüm.` cümlesinin yorumlarını bul. Kaç birleşim kurulabilir, sunum kaçını verir (s. 20)?
:::

::: info Örnek 6 — Cevap
**Biçimbilimsel belirsizlik, 2 çözümleme**

- `adam-ı` → `adam+ACC`: adam, belirtme durumu
- `ada-m-ı` → `ada+P1SG+ACC`: ada, birinci tekil iyelik, belirtme durumu

**Anlamsal belirsizlik, 3 anlam:** `gör-` görmek, ziyaret etmek veya rüşvet vermek olabilir.

**Birleşim sayısı:** $2\cdot 3=6$

| | Görmek | Ziyaret etmek | Rüşvet vermek |
| --- | --- | --- | --- |
| **adam** | Sunumda var | Listede yok, olası | Sunumda var |
| **ada-m** | Sunumda var | Sunumda var | Listede yok, anlamsız |

**Sonuç:** Sunum 6 birleşimin 4'ünü verir. "Kendi adama rüşvet verdim" yorumunu dilbilgisi değil, dünya bilgisi eler.
:::

## Belirsizliği çözme {#belirsizligi-cozme}

Dil bilgisinin her düzeyi, bir belirsizlik çözme bileşeni gibi düşünülebilir. Ders, farklı düzeyler için model ve algoritmalar tanıtır (s. 18, 21).

| Yöntem | Verdiği karar |
| --- | --- |
| Sözcük türü etiketleme (*part-of-speech tagging*) | `duck` ad mı, eylem mi? |
| Sözcük anlamı belirginleştirme (*word-sense disambiguation*) | `make` üretmek mi, pişirmek mi? |
| Olasılıksal ayrıştırma (*probabilistic parsing*) | `her duck` tek öbek mi, iki ayrı öbek mi? |

İlk ikisi birlikte **sözcüksel belirginleştirmenin** (*lexical disambiguation*) iki önemli türüdür.

::: tip Örnek 7 — Soru
`I made her duck` cümlesinin farklı ağaçlarını çiz ve Örnek 5'teki yorumlarla eşleştir (s. 22).
:::

::: info Örnek 7 — Cevap
`her` adıl (PRP) veya belirleyici (DET), `duck` ad (N) veya eylem (V) olabilir. Bu $2\cdot 2=4$ tür dizisi verir.

| `her` | `duck` | Ağaç | Yorumlar |
| --- | --- | --- | --- |
| PRP | N | A | 1 ve 5 |
| DET | N | B | 2 ve 3 |
| PRP | V | C | 4 |
| DET | V | Yok | Belirleyiciden sonra ad beklenir, dizi elenir. |

![I made her duck cümlesinin üç ağacı: iki tümleçli, tek nesneli ve nesne ile eylemli yapı](./gorseller/01-03-i-made-her-duck-agaclari.svg)

**Sonuç:** 3 ağaç 5 yorumu taşır. A veya B seçilse bile iki yorum kalır, bunları `make` eyleminin anlamı ayırır. A ve B sunumdan yeniden çizilmiştir. C, 4. yorumu göstermek için eklenmiştir.
:::

::: tip Alıştırma 7 — Soru
Beş sözcüklü bir cümlede sözcüklerin olası tür sayıları sırasıyla 1, 3, 2, 1 ve 2 olsun. Kaç tür dizisi vardır? Cümleye 4 olası türü olan bir sözcük eklenirse sayı kaç olur?
:::

::: details Alıştırma 7 — Cevap
$1\cdot3\cdot2\cdot1\cdot2=12$ dizi. Yeni sözcükle $12\cdot4=48$ dizi.

Varsayım: Hiçbir dizi baştan elenmez. Sayı her belirsiz sözcükle çarpılarak büyüdüğünden bütün dizileri tek tek denemek uzun cümlelerde pratik değildir.
:::

## Dil bilgisini gösteren modeller {#modeller}

Gerekli dil bilgisi, biçimsel modellerle gösterilir (s. 23).

| Model ailesi | Örnekler |
| --- | --- |
| Durum makineleri (*state machines*) | Sonlu durumlu özdevinir (FSA), sonlu durumlu dönüştürücü (FST), saklı Markov modeli (HMM) |
| Biçimsel kural sistemleri (*formal rule systems*) | Bağlamdan bağımsız dilbilgisi (CFG), olasılıksal CFG |
| Mantık tabanlı gösterimler | Birinci dereceden yüklem mantığı (*first-order predicate logic*), bazı yüksek dereceli mantıklar |
| Belirsizlik modelleri (*models of uncertainty*) | Bayes olasılık kuramı |
| Vektör uzayı modelleri (*vector-space models*) | Sözcük anlamlarını gösteren sözcük gömmeleri (*word embeddings*) |

## Dil bilgisini işleyen algoritmalar {#algoritmalar}

Algoritmalar, istenen davranışı üretmek için bu modeller üzerinde çalışır. Derste incelenenlerin çoğu **dönüştürücü** (*transducer*) veya **ayrıştırıcıdır** (*parser*): Girdiden bir yapı kurarlar. Dil her düzeyde belirsiz olduğu için bu süreçler basit değildir (s. 24).

Kullanılacak algoritmaların çoğu iki gruptan birine girer:

- **Durum uzayı araması** (*state space search*): Olası çözümler arasında arama yapar.
- **Dinamik programlama** (*dynamic programming*): Alt problemlerin sonuçlarını saklayıp yeniden kullanır.

## Dil ve zekâ: Turing testi {#turing-testi}

Turing testinde üç katılımcı vardır (s. 25).

![Hakemin bilgisayar ve insanla yazışarak hangisinin insan olduğunu bulmaya çalıştığı Turing testi düzeni](./gorseller/01-04-turing-testi.svg)

| Katılımcı | Görevi |
| --- | --- |
| İnsan hakem | Bilgisayara ve insana yazılı sorular sorar. |
| Bilgisayar | İnsan gibi davranır. |
| İnsan | Hakemi makine olmadığına inandırmaya çalışır. |

Bilgisayar hakemi kandırabilirse "zeki" sayılır. Böylece zekâ yargısı, sorulara uygun yanıt verme becerisine bağlanır.

## Doğal dil anlama {#dil-anlama-boru-hatti}

**Doğal dil anlama** (*natural language understanding*), sözcüklerden nihai anlam gösterimine dört aşamada ilerler. Her aşama bir öncekinin çıktısını alır (s. 26).

![Sözcüklerden nihai anlam gösterimine giden dört aşamalı dil anlama boru hattı ve her aşamadan bir belirsizlik örneği](./gorseller/01-05-dil-anlama-boru-hatti.svg)

Sunumun kalanı bu aşamaları sırayla açar.

### Biçimbilimsel çözümleme {#bicimbilimsel-cozumleme}

**Biçimbilimsel çözümleme** (*morphological analysis*), sözcüğü biçimbirimlerine ayırır (s. 27).

| Sözcük | Çözümleme |
| --- | --- |
| `cars` | `car+PLU` |
| `giving` | `give+PROG` |
| `geliyordum` | `gel+PROG+PAST+1SG` |

::: tip Örnek 8 — Soru
`flies` ve `adamı` sözcüklerinin bütün çözümlemelerini yaz (s. 27).
:::

::: info Örnek 8 — Cevap
| Sözcük | Çözümleme | Anlam |
| --- | --- | --- |
| `flies` | `fly(VERB)+AOR` | uçar |
| `flies` | `fly(NOUN)+PLU` | sinekler |
| `adamı` | `adam+ACC` | adamı (belirtme durumu) |
| `adamı` | `adam+P3SG` | onun adamı |
| `adamı` | `ada+P1SG+ACC` | benim adamı (belirtme durumu) |
:::

::: tip Alıştırma 8 — Soru
`adamı` için burada üç çözümleme var, fakat Örnek 6'da `Adamı gördüm` için yalnızca ikisini kullandık. `adam+P3SG` neden elendi?
:::

::: details Alıştırma 8 — Cevap
`adam+P3SG` ("onun adamı") yalın durumdadır. `gör-` eyleminin belirtili nesnesi olması için belirtme durumu gerekir, yani `adamını gördüm` denir. Sözcük tek başınayken var olan bir çözümlemeyi **cümle bağlamı** elemiştir.
:::

Biçimbilimsel çözümleme İngilizcede görece kolaydır, Türkçe gibi dillerde daha zordur (s. 28).

::: tip Örnek 9 — Soru
`uygarlaştıramadıklarımızdanmışsınızcasına` sözcüğünü biçimbirimlerine ayır (s. 28).
:::

::: info Örnek 9 — Cevap
| Sıra | Parça | Etiket | Görevi |
| --- | --- | --- | --- |
| 0 | uygar | kök | |
| 1 | -laş | `BEC` | "Olmak" anlamı katar. |
| 2 | -tır | `CAUS` | Ettirgen çatı kurar. |
| 3 | -ama | `NEGABLE` | Yapamama bildirir. |
| 4 | -dık | `PPART` | Geçmiş zaman ortacı kurar. |
| 5 | -lar | `PL` | Çoğul yapar. |
| 6 | -ımız | `P1PL` | Birinci çoğul iyelik ekidir. |
| 7 | -dan | `ABL` | Ayrılma durumu ekidir ("arasından"). |
| 8 | -mış | `PAST` | Geçmiş zaman bildirir. |
| 9 | -sınız | `2PL` | İkinci çoğul kişi ekidir. |
| 10 | -casına | `AsIf` | Çekimli eylemden belirteç türetir. |

**Sonuç:** 1 kök ve 10 ek, toplam **11 biçimbirim**. Anlamı: "uygarlaştıramadığımız kimselerin arasındaymışsınız gibi (davranarak)".
:::

Biçimbilim iki dala ayrılır: **çekim** (*inflectional*) ve **türetim** (*derivational*). Yaygın araç sonlu durumlu dönüştürücülerdir (*finite-state transducer*, FST).

### Sözcük türü etiketleme {#pos-etiketleme}

Her sözcüğün, sınıfını bildiren bir **sözcük türü etiketi** (*part-of-speech tag*, POS) vardır (s. 29).

- **Açık sınıflar** (*open classes*): ad, eylem, sıfat, belirteç
- **Kapalı sınıflar** (*closed classes*): ilgeç, belirleyici, bağlaç, adıl, eylem parçacığı (*particle*)

::: warning Kaynak düzeltmesi
Sunum s. 29'da kapalı sınıflar arasında *participles* (ortaçlar) yazar. Doğrusu *particles* olmalıdır: `turn down` içindeki `down` gibi, eylemle birlikte öbek kuran küçük sözcükler. `lec04-2-PartOfSpeechTagging.pdf`, s. 12 ve kitabın 18. bölümü (s. 2–3) *particle* terimini kullanır.
:::

::: tip Örnek 10 — Soru
`Duck!` ve `Duck is delicious for dinner.` cümlelerinde `duck` hangi türdendir? Biçimbilimsel çözümleyici bu kararı neden veremez (s. 29)?
:::

::: info Örnek 10 — Cevap
İlkinde **eylem** ("Eğil!"), ikincisinde **addır** ("Ördek"). Sözcüğün yazılışı iki cümlede de aynıdır, bu yüzden yalnızca sözcüğe bakan biçimbilimsel çözümleyici ayrım yapamaz. POS etiketleyici **çevredeki sözcüklere** bakar.
:::

### Sözcüksel işleme {#sozcuksel-isleme}

**Sözcüksel işleme** (*lexical processing*), tek tek sözcüklerin anlamını belirler. Temel yöntem, anlamları tutan bir veritabanına, yani **sözlükçeye** (*lexicon*) bakmaktır. Noktalama gibi sözcük olmayan birimler de tanınmalıdır (s. 30).

İngilizcedeki `bank` ve Türkçedeki `yüz` gibi sözcüklerin doğru anlamı yalnızca sözcüğe bakarak seçilemez. İki yol vardır: Belirsizlik mümkünse POS etiketlemeyle hemen çözülür, değilse sonraki düzeye aktarılır.

::: tip Alıştırma 9 — Soru
POS etiketleme şu iki belirsizlikten hangisini çözebilir?

- (a) `yüz`: sayı veya `yüzmek` eylemi
- (b) `bank`: banka veya nehir kıyısı
:::

::: details Alıştırma 9 — Cevap
**Yalnızca (a).** Sayı ile eylem farklı türlerdir, etiket ikisini ayırır. `bank` sözcüğünün iki anlamı da addır ve aynı etiketi alır. Bu belirsizlik anlamsal çözümlemeye aktarılır.
:::

### Sözdizimsel işleme {#sozdizimsel-isleme}

**Ayrıştırma** (*parsing*), düz bir cümleyi, cümledeki anlam birimlerine karşılık gelen hiyerarşik bir yapıya dönüştürür. Çoğu yaklaşımın iki bileşeni vardır (s. 31):

- **Dilbilgisi** (*grammar*): Dildeki cümlelerin sözdizimsel yapısını bildiren tanım.
- **Ayrıştırıcı** (*parser*): Girdiyi çözümleyip dilbilgisine uygun yapıyı veren algoritma.

CFG'ler birçok ayrıştırma yönteminin merkezindedir. Doğal dile daha uygun olmaları için ek özelliklerle desteklenirler.

::: tip Alıştırma 10 — Soru
"I shot an elephant in my pajamas" cümlesinin iki yorumunu öbeklere ayırarak göster. (Kitap, Bölüm 19, s. 10)
:::

::: details Alıştırma 10 — Cevap
- `I [shot [an elephant] [in my pajamas]]`: Pijama konuşanın üzerindedir. Edat öbeği eylem öbeğine bağlanır.
- `I [shot [an elephant [in my pajamas]]]`: Pijama filin üzerindedir. Edat öbeği ad öbeğine bağlanır.

Buna **bağlanma belirsizliği** (*attachment ambiguity*) denir.
:::

### Anlamsal çözümleme {#anlamsal-cozumleme}

**Anlamsal çözümleme** (*semantic analysis*), sözdizimsel çözümlemenin kurduğu yapılara anlam verir. Sözcükleri ve yapıları, dünya bilgimizle tutarlı biçimde ilgili alanın nesnelerine eşler. Mantıksız çözümlemeleri eleyerek yarışan çözümlemeler arasından seçim yapmaya da yardım eder (s. 32).

::: tip Örnek 11 — Soru
`I robbed the bank` cümlesinde `bank` banka mı, nehir kıyısı mıdır? Bunu ne belirler (s. 32)?
:::

::: info Örnek 11 — Cevap
**Banka.** `rob` (soymak) eyleminin nesnesi soyulabilecek bir kişi veya kurum olmalıdır. Nehir kıyısı bu koşulu sağlamaz. İki yorumun sözdizim ağacı aynıdır, ayrımı anlam yapar.
:::

### Bilgi gösterimi {#bilgi-gosterimi}

Anlamın hangi biçimde gösterileceği uygulamaya bağlıdır (s. 33). Seçim yapılırken üç şeye bakılır:

- gösterim çerçevesi
- anlam dağarcığı, yani kavramlar ve aralarındaki ilişkiler (*ontology*)
- hesaplama bakımından etkili olması

Yaygın gösterimler: birinci dereceden yüklem mantığı, kavramsal bağımlılık çizgeleri (*conceptual dependency graphs*), anlamsal ağlar (*semantic networks*), çerçeve tabanlı gösterimler (*frame-based representations*) ve **vektör uzayı modelleri**.

::: tip Alıştırma 11 — Soru
"Mary bought a book" cümlesini birinci dereceden yüklem mantığıyla göster.
:::

::: details Alıştırma 11 — Cevap
$$
\exists x\,\bigl(\mathrm{Book}(x)\land \mathrm{Buy}(\mathrm{Mary},x)\bigr)
$$

"Mary'nin satın aldığı ve kitap olan bir $x$ vardır." Bu gösterim zamanı belirtmez. `bought` içindeki geçmiş zaman gerekiyorsa ayrıca eklenmelidir.
:::

### Söylem {#soylem}

**Söylem** (*discourse*), rastgele değil, birbiriyle tutarlı cümlelerden oluşur. Cümleler gibi hiyerarşik bir yapısı vardır. Yapısı uygulamaya göre değişebilir: tek kişinin konuşması, karşılıklı konuşma veya insan-bilgisayar etkileşimi (s. 34).

**Gönderim çözümleme** (*anaphora resolution*), adıl gibi gönderim yapan ifadelerin neyi gösterdiğini bulur.

::: tip Örnek 12 — Soru
Adıllar neyi gösterir (s. 34)?

- (a) Mary bought a book for Kelly. **She** didn't like **it**.
- (b) Mary had to lie for Kelly. **She** didn't like **it**.
:::

::: info Örnek 12 — Cevap
| | `She` | `it` |
| --- | --- | --- |
| (a) | Büyük olasılıkla Kelly | Kitap |
| (b) | Büyük olasılıkla Mary | Yalan söylemek zorunda kalması |

İkinci cümleler aynıdır, yorumu **önceki cümle** değiştirir. (b)'de `it` bir nesneyi değil, bir olayı gösterir. Sunum yalnızca (a)'yı yanıtlar, (b) bu notun yorumudur.
:::

::: tip Alıştırma 12 — Soru
"The city council denied the demonstrators a permit because **they** …" cümlesi (a) "feared violence" veya (b) "advocated violence" ile bitiyor. Her durumda `they` kimdir? (Kitap, Bölüm 24, s. 3)
:::

::: details Alıştırma 12 — Cevap
**(a)** Belediye meclisi, **(b)** göstericiler. İki cümlenin sözdizimi aynıdır, farkı dünya bilgisi yaratır: Şiddetten korkmak meclise, şiddeti savunmak göstericilere daha uygun görünür. Bu tür sorulara **Winograd şeması** denir.
:::

## Özet {#ozet}

![Doğal dil işlemenin kavram ağacı: görevler, dil bilgisi, belirsizlik türleri ve çözüm araçları](./gorseller/01-06-nlp-kavram-agaci.svg)

- **Tanım:** NLP, insan dilindeki girdiyi işe yarar bir gösterime dönüştürür. Bir görevi NLP görevi yapan şey dil bilgisi gerektirmesidir.
- **Görevler:** Diyalog, çeviri, soru yanıtlama ve bilgi çıkarımı geniş dil bilgisi ister. Akıcı bir yanıt doğru olmayabilir.
- **Bilgi düzeyleri:** Sesbilim, biçimbilim, sözdizim, anlambilim, söylem ve dünya bilgisi.
- **Temel güçlük:** Dil her düzeyde belirsizdir. `I made her duck` ve `Adamı gördüm` aynı anda birkaç düzeyde belirsizdir.
- **Çözüm:** Modeller dil bilgisini gösterir, algoritmalar bu modeller üzerinde arama veya dinamik programlama yapar.

| Aşama | Girdi → çıktı | Çözdüğü örnek belirsizlik |
| --- | --- | --- |
| Biçimbilimsel çözümleme | Sözcük → biçimbirimler | `adamı`: olası çözümlemeleri listeler, seçimi bağlam yapar |
| POS etiketleme | Sözcükler → türler | `duck`: ad veya eylem |
| Sözdizimsel çözümleme | Türler → ağaç | `her duck`: tek öbek veya iki öbek |
| Anlamsal çözümleme | Ağaç → bağlamdan bağımsız anlam | `bank`: banka veya nehir kıyısı |
| Söylem işleme | Cümle anlamı → nihai anlam | `She`: Mary veya Kelly |

## Kaynaklar

- `lec01-introduction.pdf`, s. 2–34. İlgili sayfalar metinde verilmiştir. PDF bu depoda bulunmaz. **Örneklerin** girdileri sunumdan alınmıştır. **Alıştırmalardan** 2, 3 ve 4 sunuma, 10 ve 12 kitaba dayanır, diğerleri bu not için yazılmıştır. Görseller bu not için çizilmiştir, sunumdan görsel kopyalanmamıştır.
- Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı, 19 Ağustos 2026:
  - [Bölüm 2](https://web.stanford.edu/~jurafsky/slp3/2.pdf), s. 5–6: biçimbirimler ve Türkçe gibi eklemeli diller
  - [Bölüm 18](https://web.stanford.edu/~jurafsky/slp3/18.pdf), s. 2–5: sözcük sınıfları ve etiket belirsizliği
  - [Bölüm 19](https://web.stanford.edu/~jurafsky/slp3/19.pdf), s. 9–10: yapısal belirsizlik
  - [Bölüm 24](https://web.stanford.edu/~jurafsky/slp3/24.pdf), s. 2–3: gönderim ve Winograd şemaları
  - [Ek I](https://web.stanford.edu/~jurafsky/slp3/I.pdf), s. 1–2: `bank` ve sözcük anlamları

## İlgili konular

- [CMP711 ders dizini ve sunum sırası](./index.md)
- [Sözlük: Doğal dil işleme](/sozluk/index.md#dogal-dil-isleme)
