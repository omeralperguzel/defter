# Fare beyni örneğinden AnnData’ya

## Kısa özet {#kisa-ozet}

Fare beyni dokusundan geldiğini varsaydığımız bir ölçümü kullanarak tek hücre RNA dizilemesi (single-cell RNA sequencing, scRNA-seq) çıktısını okuyacağız. Altı hücre ve beş genin sayımlarını AnnData’ya yerleştirip hangi genlerin hangi hücrelerde birlikte yüksek sayıldığını inceleyeceğiz.

## Temel kavramlar {#temel-kavramlar}

### Ölçümden sayıma {#olcumden-sayima}

Bir tek hücre RNA dizilemesi deneyinde hücreye bağlanan bir barkod (cell barcode), dizileme okumalarının (sequencing reads) hangi gözleme ait olduğunu belirlemeye yardım eder. Gözlem ve gen başına bir değer hesaplanarak sayım matrisi (count matrix) oluşturulur. Protokole göre değerler okuma sayısı veya eşsiz moleküler tanımlayıcılar (unique molecular identifiers, UMI) üzerinden hesaplanan molekül sayımı olabilir.

Bu örnekte her satır bir hücreyi, her sütun bir geni temsil eder. Bir kesişimdeki değer aynı satırdaki hücre için aynı sütundaki gene yazılan ham sayımdır (raw count). Sıfır, bu ölçümde o hücre ve gen için sayım elde edilmediğini gösterir. Sınırlı RNA yakalama veya dizileme derinliği nedeniyle ifade edilen bir gen de sıfır sayım alabilir.

### AnnData’da matrisin yeri {#anndata-yerlesimi}

AnnData, gözlemleri (observations) satırlarda ve değişkenleri (variables) sütunlarda tutar. Bu örnekte hücreler gözlem, genler değişkendir.

| AnnData alanı | Bu örnekteki karşılığı |
| --- | --- |
| `adata.X` | Tablodaki 30 sayısal değer, aynı sıra ile 6 × 5 matris olarak. |
| `adata.obs` | Hücrelere ait üstveri (metadata). Satır kimlikleri `adata.obs_names` üzerinden `Cell 1` ile `Cell 6` arasında, tablodaki sırada görünür. |
| `adata.var` | Genlere ait üstveri. Sütun kimlikleri `adata.var_names` üzerinden `RBFOX3`, `SNAP25`, `GFAP`, `AQP4`, `P2RY12` olarak sıralanır. |

Elde edilen nesnenin boyutu `adata.shape == (6, 5)` olur. Ön işleme (preprocessing) sırasında `X` dönüştürülecekse, ham sayımlar önceden `adata.layers["counts"]` alanına kopyalanabilir. Bu katman (layer), `X` ile aynı hücre ve gen eksenlerine hizalanır.

## Çözümlü örnek {#cozumlu-ornek}

**Temsili veri · 6 × 5 gen ifadesi sayım matrisi.** Sayılar öğretim amacıyla oluşturulmuştur. Tablo gerçek deney ölçümü içermez. Okuma veya UMI protokolü belirtilmediği için örnekte birim **sayım** olarak kullanılır.

| Hücre | RBFOX3 | SNAP25 | GFAP | AQP4 | P2RY12 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Cell 1 | 34 | 52 | 0 | 1 | 0 |
| Cell 2 | 41 | 48 | 1 | 0 | 0 |
| Cell 3 | 0 | 2 | 45 | 36 | 0 |
| Cell 4 | 1 | 0 | 38 | 42 | 0 |
| Cell 5 | 0 | 1 | 0 | 1 | 46 |
| Cell 6 | 0 | 0 | 2 | 0 | 39 |

`Cell 1` ile `SNAP25` kesişimindeki değer **52 sayım**dır. Bu hücrenin tabloda gösterilen beş gendeki toplamı **34 + 52 + 0 + 1 + 0 = 87 sayım**dır. Pozitif değerleri sayınca bu beş genden üçünün tespit edildiğini görürüz. Her iki özet de yalnızca tablodaki genleri kapsar.

### Biyolojik yorum {#biyolojik-yorum}

Belirteç genler (marker genes), ifadesi belirli hücre tipleriyle (cell types) ilişkilendirilen genlerdir. Bu tablodaki örüntüler şu hücre tipi hipotezlerini düşündürebilir.

| Hücreler | Tablodaki örüntü | Olası hücre tipi |
| --- | --- | --- |
| Cell 1 ve Cell 2 | RBFOX3 ve SNAP25 sayımları öne çıkıyor. | Nöron (neuron) |
| Cell 3 ve Cell 4 | GFAP ve AQP4 sayımları öne çıkıyor. | Astrosit (astrocyte) |
| Cell 5 ve Cell 6 | P2RY12 sayımı öne çıkıyor. | Mikroglia (microglia) |

Tablo, ham sayımları ve birlikte görülen örüntüleri okumaya yeter. Gerçek veride hücre tipi ataması için kalite kontrolü (quality control), daha geniş belirteç listeleri ve uygun bir referans veri kümesi gerekir. Bu temsili tabloyla fare beynindeki hücre tipi oranları, diferansiyel ifade (differential expression) veya hücrelerin dokudaki konumu belirlenemez.

## Kendini test et {#kendini-test-et}

**Alıştırma.** `Cell 4` için beş genin toplam sayımını ve sayımı sıfırdan büyük olan genlerin sayısını hesapla.

::: details Alıştırmanın çözümü
Toplam **1 + 0 + 38 + 42 + 0 = 81 sayım**. RBFOX3, GFAP ve AQP4 pozitif olduğu için **3 gen** tespit edilmiş görünüyor.
:::

1. Bir satır ile bir sütun neyi temsil eder? Bunların adlarına AnnData’da hangi alanlardan erişirsin?
2. `Cell 1` için `GFAP` sayımının sıfır olması biyolojik olarak neden birden fazla şekilde açıklanabilir?
3. `Cell 5` ve `Cell 6` için hangi hücre tipi hipotezi kurulabilir? Gerçek veride bu hipotezi değerlendirmek için hangi ek kanıtları ararsın?

## Kaynaklar {#kaynaklar}

- Kullanıcının paylaştığı, öğretim amacıyla hazırlanmış 6 × 5 gen ifadesi sayım tablosu.
- Ölçümden sayım matrisine geçiş ve sayım türleri [Luecken ve Theis, *Current best practices in single-cell RNA-seq analysis*](https://pmc.ncbi.nlm.nih.gov/articles/PMC6582955/).
- Matris yönü ve açıklama alanları [AnnData API belgeleri](https://anndata.readthedocs.io/en/stable/generated/anndata.AnnData.html).
- Fare beyninde hücre tipi belirteçlerine örnekler [*A single-cell transcriptomic atlas of all cell types in the brain of 5xFAD Alzheimer mice*, Şekil 2 ve 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC12065180/).

## İlgili konular {#ilgili-konular}

- [Veri ve analiz haritası](./#veri-ve-analiz). Ön işleme, AnnData’daki ham sayımlardan hücre başına toplam sayım ve tespit edilen gen sayısı gibi kalite ölçütleri türetir.
- [Sözlükte transkriptomik](/sozluk/#transkriptomik).
