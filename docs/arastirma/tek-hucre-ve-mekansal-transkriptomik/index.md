<script setup>
import LearningProgress from '../../.vitepress/theme/learning-progress.vue'

const firstLesson = '/arastirma/tek-hucre-ve-mekansal-transkriptomik/fare-beyni-orneginden-anndata-ya.html'

const measurement = [
  { id: 'molekuler-biyoloji', title: 'Moleküler biyoloji', term: 'molecular biology' },
  { id: 'transkriptomik', title: 'Transkriptomik', term: 'transcriptomics' },
  { id: 'tek-hucre-verisi', title: 'Tek hücre verisinin oluşumu', link: firstLesson + '#olcumden-sayima' },
]
const analysis = [
  { id: 'anndata', title: 'AnnData', link: firstLesson + '#anndata-yerlesimi' },
  { id: 'on-isleme', title: 'Ön işleme', term: 'preprocessing' },
  { id: 'hvg', title: 'Yüksek değişkenlik gösteren genler', term: 'highly variable genes, HVG' },
  { id: 'pca', title: 'Temel bileşen analizi', term: 'principal component analysis, PCA' },
  { id: 'knn', title: 'K en yakın komşu', term: 'k-nearest neighbors, KNN' },
  { id: 'leiden', title: 'Leiden kümeleme', term: 'Leiden clustering' },
  { id: 'umap', title: 'UMAP', term: 'Uniform Manifold Approximation and Projection' },
]
const interpretation = [
  { id: 'belirtec-genler', title: 'Belirteç genler', term: 'marker genes', link: firstLesson + '#biyolojik-yorum' },
  { id: 'hucre-tipi', title: 'Hücre tipi', term: 'cell type', link: firstLesson + '#biyolojik-yorum' },
  { id: 'hucre-durumu', title: 'Hücre durumu', term: 'cell state' },
  { id: 'diferansiyel-ifade', title: 'Diferansiyel ifade', term: 'differential expression' },
  { id: 'beyin-biyolojisi', title: 'Beyin biyolojisi', term: 'brain biology' },
  { id: 'glioblastoma-biyolojisi', title: 'Glioblastoma biyolojisi', term: 'glioblastoma biology' },
]
const advanced = [
  { id: 'mekansal-transkriptomik', title: 'Mekânsal transkriptomik', term: 'spatial transcriptomics' },
  { id: 'hucreler-arasi-iletisim', title: 'Hücreler arası iletişim', term: 'cell–cell communication' },
  { id: 'ileri-modelleme', title: 'İleri modelleme', term: 'advanced modeling' },
]
</script>

# Tek Hücre ve Mekânsal Transkriptomik

**Doku → Ölçüm → Sayım matrisi → AnnData → Analiz → Biyolojik yorum**

Tek hücre RNA dizilemesinde (single-cell RNA sequencing, scRNA-seq), dokudan gelen RNA ölçümleri hücre ve gen bazında bir sayım matrisine (count matrix) dönüştürülür. AnnData, matrisi hücre ve gen bilgileriyle birlikte tutar. Analiz, hücrelerin gen ifadesindeki (gene expression) örüntüleri ortaya çıkarır. Biyolojik yorum, bu örüntüleri örneğin bağlamı ve mevcut biyoloji bilgisiyle değerlendirir. Mekânsal transkriptomik (spatial transcriptomics), RNA ölçümlerinin doku üzerindeki konumunu da bu değerlendirmeye katar.

[İlk ders · Fare beyni örneğinden AnnData’ya](./fare-beyni-orneginden-anndata-ya)

## Kavramsal öğrenme haritası {#ogrenme-haritasi}

Her konu için kendi öğrenme düzeyini seç. Seçimler bu tarayıcıda saklanır.

### Biyoloji ve ölçüm {#biyoloji-ve-olcum}

<LearningProgress :topics="measurement" />

### Veri ve analiz {#veri-ve-analiz}

<LearningProgress :topics="analysis" />

### Biyolojik yorum {#biyolojik-yorum}

<LearningProgress :topics="interpretation" />

### İleri konular {#ileri-konular}

<LearningProgress :topics="advanced" />

**Eksik kaynak.** 18 aşamalı uygulama planı depoda bulunamadı.

## Sonraki dersler için şablon {#ders-sablonu}

Ders metnini hazırlarken şu soruları sırayla yanıtla. Yanıtları dersin standart başlıklarına aşağıdaki gibi yerleştir.

| Ders başlığı | Yanıtlanacak soru |
| --- | --- |
| Kısa özet | Bu adım hangi soruyu çözüyor? |
| Temel kavramlar | Biyolojik karşılığı ne? |
| Temel kavramlar | Hesaplama ne yapıyor? |
| Çözümlü örnek | Girdi ve çıktı ne? |
| Çözümlü örnek | Sonucu nasıl yorumlarız? |
| İlgili konular | Bir sonraki adım buna nasıl dayanır? |

Çözümlü örnekten sonra **Kendini test et** ve **Kaynaklar** bölümlerini ekle.
