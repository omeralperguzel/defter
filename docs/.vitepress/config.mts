import { defineConfig } from 'vitepress'
import { writeLegacyRedirects } from './redirects.mts'

const programs = '/programlar/'
const tedu = { text: 'TEDÜ Bilgisayar Mühendisliği', link: programs + 'tedu-cmpe-ug/' }
const hacettepe = { text: 'Hacettepe Bilgisayar Mühendisliği', link: programs + 'hu-ceng-grad/' }
const cmp634 = hacettepe.link + 'cmp634/'
const cmp711 = hacettepe.link + 'cmp711/'
const cmp716 = hacettepe.link + 'cmp716/'
const cmp784 = hacettepe.link + 'cmp784/'
const trainings = '/egitimler/'
const chip = trainings + 'cip-tasarimi/'
const research = '/arastirma/'
const transcriptomics = research + 'tek-hucre-ve-mekansal-transkriptomik/'
const transcriptomicsTitle = 'Tek Hücre ve Mekânsal Transkriptomik'
const glossary = '/sozluk/'

function courseLinks(directory: string, codes: string[]) {
  return codes.map((code) => ({
    text: code,
    link: directory + code.replace(' ', '').toLowerCase() + '/',
  }))
}

export default defineConfig({
  lang: 'tr',
  title: 'Defter',
  description: 'Üniversite ders notları, çip tasarımı ve araştırma için Türkçe teknik wiki.',
  base: '/defter/',
  markdown: { math: true },
  buildEnd: writeLegacyRedirects,
  themeConfig: {
    nav: [
      { text: 'Programlar', link: programs, activeMatch: '^/programlar/' },
      { text: 'Eğitimler', link: trainings, activeMatch: '^/egitimler/' },
      {
        text: 'Araştırma',
        activeMatch: '^/arastirma/',
        items: [{ text: transcriptomicsTitle, link: transcriptomics }],
      },
      { text: 'Sözlük', link: glossary },
    ],
    sidebar: {
      [programs]: [
        { text: 'Programlar', link: programs },
        {
          text: 'Lisans',
          items: [
            tedu,
            { text: 'Grafik Tasarımı', link: programs + 'gra-ug/' },
            { text: 'Siyaset Bilimi ve Uluslararası İlişkiler', link: programs + 'psir-ug/' },
          ],
        },
        { text: 'Lisansüstü', items: [hacettepe] },
      ],
      [tedu.link]: [
        { text: 'Programlar', link: programs },
        {
          ...tedu,
          items: courseLinks(tedu.link, [
            'CMPE 113', 'CMPE 114', 'CMPE 223', 'CMPE 224', 'CMPE 232',
            'CMPE 252', 'CMPE 327', 'CMPE 361', 'CMPE 382', 'CMPE 421',
            'CMPE 453', 'CMPE 472', 'SENG 214',
          ]),
        },
      ],
      [hacettepe.link]: [
        { text: 'Programlar', link: programs },
        {
          ...hacettepe,
          items: [
            {
              text: 'CMP634',
              link: cmp634,
              collapsed: false,
              items: [
                { text: 'Önbellek Mimarisi ve Adres Bitleri', link: cmp634 + 'onbellek-mimarisi-ve-adres-bitleri' },
                { text: 'Cache Performansı ve AMAT', link: cmp634 + 'cache-performansi-ve-amat' },
                { text: 'Sanal Bellek ve TLB', link: cmp634 + 'sanal-bellek-ve-tlb' },
                { text: 'MIPS Adresleme ve Bellek Erişimi', link: cmp634 + 'mips-adresleme-ve-bellek-erisimi' },
                { text: 'Komut Boru Hattı ve Tehlikeler', link: cmp634 + 'komut-boru-hatti-ve-tehlikeler' },
              ],
            },
            ...courseLinks(hacettepe.link, ['CMP642', 'CMP674']),
            {
              text: 'CMP711',
              link: cmp711,
              collapsed: false,
              items: [
                { text: 'Doğal dil işlemeye giriş', link: cmp711 + '01-dogal-dil-islemeye-giris' },
                { text: 'Düzenli ifadeler ve metin normalleştirme', link: cmp711 + '02-1a-duzenli-ifadeler-ve-metin-normallestirme' },
                { text: 'Alt sözcük sözcükleme ve BPE', link: cmp711 + '02-1b-alt-sozcuk-sozcukleme-ve-bpe' },
                { text: 'En küçük düzenleme uzaklığı', link: cmp711 + '02-2-en-kucuk-duzenleme-uzakligi' },
                { text: 'N-gram dil modelleri', link: cmp711 + '03a-n-gram-dil-modelleri' },
                { text: 'Dil modellerinde düzleştirme', link: cmp711 + '03b-dil-modellerinde-duzlestirme' },
                { text: 'Yazım düzeltme ve gürültülü kanal', link: cmp711 + '04-1-yazim-duzeltme-ve-gurultulu-kanal' },
                { text: 'Sözcük türü etiketleme', link: cmp711 + '04-2-sozcuk-turu-etiketleme' },
                { text: 'Metin sınıflandırma ve Naive Bayes', link: cmp711 + '05-metin-siniflandirma-ve-naive-bayes' },
                { text: 'Lojistik regresyon', link: cmp711 + '06-lojistik-regresyon' },
                { text: 'Sözcük anlamı ve sayım vektörleri', link: cmp711 + '07a-sozcuk-anlami-ve-sayim-vektorleri' },
                { text: 'Word2vec ve gömmeler', link: cmp711 + '07b-word2vec-ve-gommeler' },
                { text: 'Yapay sinir ağları', link: cmp711 + '08a-yapay-sinir-aglari' },
                { text: 'İleri beslemeli sinirsel dil modeli', link: cmp711 + '08b-ileri-beslemeli-sinirsel-dil-modeli' },
                { text: 'Tekrarlayan sinir ağları', link: cmp711 + '09a-tekrarlayan-sinir-aglari' },
                { text: 'LSTM, kodlayıcı-çözücü ve dikkat', link: cmp711 + '09b-lstm-ve-kodlayici-cozucu' },
                { text: 'Transformer mimarisi', link: cmp711 + '10a-transformer-mimarisi' },
                { text: 'Büyük dil modelleri', link: cmp711 + '10b-buyuk-dil-modelleri' },
                { text: 'Çift yönlü kodlayıcılar ve BERT', link: cmp711 + '11-cift-yonlu-kodlayicilar-ve-bert' },
                { text: 'Biçimbilimsel işleme', link: cmp711 + '12-bicimbilimsel-isleme' },
                { text: 'Sözdizimsel ayrıştırma', link: cmp711 + '13-1-sozdizimsel-ayristirma' },
                { text: 'İstatistiksel ayrıştırma', link: cmp711 + '13-2-istatistiksel-ayristirma' },
              ],
            },
            ...courseLinks(hacettepe.link, ['CMP712']),
            {
              text: 'CMP716',
              link: cmp716,
              collapsed: false,
              items: [
                { text: 'Evrimsel hesaplamaya giriş', link: cmp716 + 'evrimsel-hesaplamaya-giris' },
                { text: 'Genetik algoritmalar ve problem gösterimi', link: cmp716 + 'genetik-algoritmalar-ve-problem-gosterimi' },
                { text: 'Karmaşıklık sınıfları ve CLIQUE', link: cmp716 + 'karmasiklik-siniflari-ve-clique' },
                { text: 'Genetik programlama: ağaçlar ve işleçler', link: cmp716 + 'genetik-programlama-agaclar-ve-islecler' },
                { text: 'Genetik programlama: türler ve ağaç büyümesi', link: cmp716 + 'genetik-programlama-turler-ve-agac-buyumesi' },
              ],
            },
            ...courseLinks(hacettepe.link, ['CMP720', 'CMP741']),
            {
              text: 'CMP784',
              link: cmp784,
              collapsed: false,
              items: [
                {
                  text: 'Temeller',
                  collapsed: true,
                  items: [
                    { text: 'Doğrusal cebir', link: cmp784 + '00a-dogrusal-cebir' },
                    { text: 'Olasılık ve bilgi kuramı', link: cmp784 + '00b-olasilik-ve-bilgi-kurami' },
                    { text: 'Sayısal hesaplama', link: cmp784 + '00c-sayisal-hesaplama' },
                    { text: 'Öğrenme, kapasite ve kestirim', link: cmp784 + '00d-ogrenme-kapasite-ve-kestirim' },
                    { text: 'Olabilirlik ve Bayesçi öğrenme', link: cmp784 + '00e-olabilirlik-ve-bayesci-ogrenme' },
                    { text: 'Öğrenme algoritmaları ve derin öğrenmeye geçiş', link: cmp784 + '00f-ogrenme-algoritmalari-ve-derin-ogrenmeye-gecis' },
                  ],
                },
                { text: '1. Derin öğrenmeye giriş', link: cmp784 + '01-derin-ogrenmeye-giris' },
                {
                  text: '2. Makine öğrenmesine genel bakış',
                  collapsed: true,
                  items: [
                    { text: 'Öğrenme ve doğrusal sınıflandırma', link: cmp784 + '02a-ogrenme-ve-dogrusal-siniflandirma' },
                    { text: 'Regresyon, genelleme ve MLE', link: cmp784 + '02b-regresyon-genelleme-ve-mle' },
                  ],
                },
                {
                  text: '3. Çok katmanlı algılayıcılar',
                  collapsed: true,
                  items: [
                    { text: 'Algılayıcı ve çok katmanlı ağlar', link: cmp784 + '03a-algilayici-ve-mlp' },
                    { text: 'Otomatik türev ve geri yayılım', link: cmp784 + '03b-otomatik-turev-ve-geri-yayilim' },
                    { text: 'Word2vec', link: cmp784 + '03c-word2vec' },
                  ],
                },
                {
                  text: '4. Derin sinir ağlarını eğitmek',
                  collapsed: true,
                  items: [
                    { text: 'Aktivasyon, başlatma ve normalleştirme', link: cmp784 + '04a-aktivasyon-baslatma-ve-normallestirme' },
                    { text: 'Düzenlileştirme', link: cmp784 + '04b-duzenlilestirme' },
                    { text: 'Eniyileme', link: cmp784 + '04c-eniyileme' },
                    { text: 'Eğitimi izleme ve üst parametreler', link: cmp784 + '04d-egitimi-izleme-ve-ust-parametreler' },
                  ],
                },
                {
                  text: '5. Evrişimli sinir ağları',
                  collapsed: true,
                  items: [
                    { text: 'Evrişim katmanı', link: cmp784 + '05a-evrisim-katmani' },
                    { text: 'CNN mimarileri', link: cmp784 + '05b-cnn-mimarileri' },
                    { text: 'Aktarımla öğrenme', link: cmp784 + '05c-aktarimla-ogrenme' },
                    { text: 'Anlamsal bölütleme', link: cmp784 + '05d-anlamsal-bolutleme' },
                    { text: 'Nesne tespiti', link: cmp784 + '05e-nesne-tespiti' },
                  ],
                },
                {
                  text: '6. CNN’leri anlama ve görselleştirme',
                  collapsed: true,
                  items: [
                    { text: 'CNN’leri anlama ve görselleştirme', link: cmp784 + '06a-cnn-gorsellestirme' },
                    { text: 'Çekişmeli örnekler', link: cmp784 + '06b-cekismeli-ornekler' },
                  ],
                },
                {
                  text: '7. Tekrarlayan sinir ağları',
                  collapsed: true,
                  items: [
                    { text: 'RNN ve uygulamaları', link: cmp784 + '07a-rnn-ve-uygulamalari' },
                    { text: 'RNN eğitimi', link: cmp784 + '07b-rnn-egitimi' },
                    { text: 'LSTM ve GRU', link: cmp784 + '07c-lstm-ve-gru' },
                  ],
                },
                {
                  text: '8. Dikkat, Transformer ve bellek',
                  collapsed: true,
                  items: [
                    { text: 'Dikkat mekanizmaları', link: cmp784 + '08a-dikkat-mekanizmalari' },
                    { text: 'Transformer ve doğrusal dikkat', link: cmp784 + '08b-transformer-ve-dogrusal-dikkat' },
                    { text: 'Görü Transformer’ları', link: cmp784 + '08c-goru-transformerlari' },
                  ],
                },
                {
                  text: '9. Derin üretici modeller 1',
                  collapsed: true,
                  items: [
                    { text: 'Üretici modeller ve otokodlayıcılar', link: cmp784 + '09a-otokodlayicilar' },
                    { text: 'Özbağlanımlı modeller', link: cmp784 + '09b-ozbaglanimli-modeller' },
                  ],
                },
                {
                  text: '10. Derin üretici modeller 2',
                  collapsed: true,
                  items: [
                    { text: 'GAN temelleri', link: cmp784 + '10a-gan-temelleri' },
                    { text: 'GAN uygulamaları', link: cmp784 + '10b-gan-uygulamalari' },
                  ],
                },
                {
                  text: '11. Derin üretici modeller 3',
                  collapsed: true,
                  items: [
                    { text: 'Değişimsel otokodlayıcı (VAE)', link: cmp784 + '11a-vae' },
                    { text: 'VQ-VAE', link: cmp784 + '11b-vq-vae' },
                    { text: 'Difüzyon modelleri', link: cmp784 + '11c-difuzyon-modelleri' },
                  ],
                },
                {
                  text: '12. Öz denetimli öğrenme',
                  collapsed: true,
                  items: [
                    { text: 'Öz-denetimli öğrenme', link: cmp784 + '12a-oz-denetimli-ogrenme' },
                    { text: 'Karşıtsal öğrenme, MAE ve CLIP', link: cmp784 + '12b-karsitsal-ogrenme-mae-ve-clip' },
                  ],
                },
                {
                  text: 'Makaleler',
                  collapsed: true,
                  items: [
                    { text: 'Vadiler boyunca daha iyi en küçükler', link: cmp784 + 'makaleler/01-landscapes-along-valleys' },
                    { text: 'ShiftwiseConv', link: cmp784 + 'makaleler/02-shiftwiseconv' },
                    { text: 'DiffCAM', link: cmp784 + 'makaleler/03-diffcam' },
                    { text: 'Partial Ring Scan', link: cmp784 + 'makaleler/04-partial-ring-scan' },
                    { text: 'Affine-Scaled Attention', link: cmp784 + 'makaleler/05-affine-scaled-attention' },
                    { text: 'NFIG', link: cmp784 + 'makaleler/06-nfig' },
                    { text: 'DPAR', link: cmp784 + 'makaleler/07-dpar' },
                    { text: 'GAT', link: cmp784 + 'makaleler/08-gat' },
                    { text: 'Sparse Guidance', link: cmp784 + 'makaleler/09-sparse-guidance' },
                  ],
                },
                { text: 'Formül özeti', link: cmp784 + 'formul-ozeti' },
              ],
            },
          ],
        },
      ],
      [trainings]: [
        { text: 'Eğitimler', link: trainings },
        {
          text: 'Çip Tasarımı Eğitimi',
          link: chip,
          items: [
            { text: 'Sayısal tasarım temelleri', link: chip + '#sayisal-tasarim' },
            { text: 'HDL ve RTL tasarımı', link: chip + '#hdl-ve-rtl' },
            { text: 'Simülasyon ve doğrulama', link: chip + '#simulasyon-ve-dogrulama' },
            { text: 'Sentez ve zamanlama analizi', link: chip + '#sentez-ve-zamanlama' },
            { text: 'Fiziksel tasarım ve RTL’den GDSII’ye akış', link: chip + '#fiziksel-tasarim' },
          ],
        },
      ],
      [transcriptomics]: [
        {
          text: transcriptomicsTitle,
          link: transcriptomics,
          items: [
            { text: 'Kavramsal öğrenme haritası', link: transcriptomics + '#ogrenme-haritasi' },
            { text: 'Fare beyni örneğinden AnnData’ya', link: transcriptomics + 'fare-beyni-orneginden-anndata-ya' },
          ],
        },
      ],
      [glossary]: [
        {
          text: 'Sözlük',
          link: glossary,
          items: [
            { text: 'Önbellek ve performans', link: glossary + '#onbellek-ve-performans' },
            { text: 'Sanal bellek', link: glossary + '#sanal-bellek' },
            { text: 'Sayısal tasarım', link: glossary + '#sayisal-tasarim' },
            { text: 'Transkriptomik', link: glossary + '#transkriptomik' },
            { text: 'Evrimsel hesaplama', link: glossary + '#evrimsel-hesaplama' },
            { text: 'Doğal dil işleme', link: glossary + '#dogal-dil-isleme' },
            { text: 'Derin öğrenme', link: glossary + '#derin-ogrenme' },
          ],
        },
      ],
    },
    outline: { level: [2, 3], label: 'Bu sayfada' },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Ara', buttonAriaLabel: 'Defter’de ara' },
              modal: {
                displayDetails: 'Ayrıntıları göster',
                resetButtonTitle: 'Aramayı temizle',
                backButtonTitle: 'Aramayı kapat',
                noResultsText: 'Sonuç bulunamadı',
                footer: {
                  selectText: 'seç',
                  selectKeyAriaLabel: 'Enter',
                  navigateText: 'gezin',
                  navigateUpKeyAriaLabel: 'Yukarı ok',
                  navigateDownKeyAriaLabel: 'Aşağı ok',
                  closeText: 'kapat',
                  closeKeyAriaLabel: 'Esc',
                },
              },
            },
          },
        },
      },
    },
    docFooter: { prev: 'Önceki sayfa', next: 'Sonraki sayfa' },
    darkModeSwitchLabel: 'Görünüm',
    lightModeSwitchTitle: 'Açık temaya geç',
    darkModeSwitchTitle: 'Koyu temaya geç',
    sidebarMenuLabel: 'Menü',
    returnToTopLabel: 'Başa dön',
    skipToContentLabel: 'İçeriğe geç',
  },
})
