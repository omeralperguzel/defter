# CMP711 — Doğal Dil İşleme

Hacettepe Bilgisayar Mühendisliği

## Not durumu

Notlar var. 16 sunumun tamamı işlendi.

## Konular

Konu adının altında sunumun numarası ve İngilizce başlığı yer alır. Kitap sütunu, *Speech and Language Processing* kitabının 19 Ağustos 2026 taslağındaki en yakın bölümü gösterir.

| Konu | Neler anlatılıyor? | Kitap |
| --- | --- | --- |
| **[Doğal dil işlemeye giriş](./01-dogal-dil-islemeye-giris.md)**<br>*01 · Introduction* | NLP görevleri, dilin neden belirsiz olduğu, dil bilgisini gösteren modeller ve biçimbilimden söyleme uzanan anlama adımları | Bölüm 2, 18, 19, 24, Ek I |
| **[Düzenli ifadeler ve metin normalleştirme](./02-1a-duzenli-ifadeler-ve-metin-normallestirme.md)**<br>*02-1 · Basic Text Processing* | Düzenli ifade yazımı ve özdevinirlerle ilişkisi, sözcükleme, kök biçime indirgeme, gövdeleme ve cümle bölütleme | Bölüm 2 |
| **[Alt sözcük sözcükleme ve BPE](./02-1b-alt-sozcuk-sozcukleme-ve-bpe.md)**<br>*02-1 · Basic Text Processing* | BPE’nin birleştirmeleri nasıl öğrendiği, yeni metni nasıl böldüğü, UTF-8 baytları ve büyük dil modellerindeki kullanımı | Bölüm 2 |
| **[En küçük düzenleme uzaklığı](./02-2-en-kucuk-duzenleme-uzakligi.md)**<br>*02-2 · Minimum Edit Distance* | İki dizi arasındaki uzaklığı dinamik programlamayla hesaplama, geri izlemeyle hizalama ve karmaşıklık | Bölüm 2 |
| **[N-gram dil modelleri](./03a-n-gram-dil-modelleri.md)**<br>*03 · Language Models* | Zincir kuralı ve Markov varsayımı, n-gram olasılıklarını sayımdan tahmin etme, şaşkınlık ve modelden cümle örnekleme | Bölüm 3 |
| **[Dil modellerinde düzleştirme](./03b-dil-modellerinde-duzlestirme.md)**<br>*03 · Language Models* | Bilinmeyen sözcükler ve sıfır olasılıklar, Laplace ve k ekleme, geri çekilme ve ara değerleme | Bölüm 3, Ek C |
| **[Yazım düzeltme ve gürültülü kanal](./04-1-yazim-duzeltme-ve-gurultulu-kanal.md)**<br>*04-1 · Spelling Correction* | Hata türleri, gürültülü kanal modeli, karışıklık matrisleri, *acress* örneği ve gerçek sözcük hataları | Ek D |
| **[Sözcük türü etiketleme](./04-2-sozcuk-turu-etiketleme.md)**<br>*04-2 · Part-of-Speech Tagging* | Açık ve kapalı sözcük sınıfları, etiket kümeleri, Markov zinciri, saklı Markov modeli ve Viterbi algoritması | Bölüm 18, Ek A |
| **[Metin sınıflandırma ve Naive Bayes](./05-metin-siniflandirma-ve-naive-bayes.md)**<br>*05 · Text Classification and Naive Bayes* | Sözcük torbası, Naive Bayes’in eğitimi ve karar kuralı, duygu çözümlemesi, kesinlik, duyarlılık, F ölçüsü ve çapraz doğrulama | Ek B, Bölüm 4 |
| **[Lojistik regresyon](./06-lojistik-regresyon.md)**<br>*06 · Logistic Regression* | Sigmoid ve softmax, çapraz entropi kaybı, stokastik gradyan inişi, mini yığınlar ve düzenlileştirme | Bölüm 4 |
| **[Sözcük anlamı ve sayım vektörleri](./07a-sozcuk-anlami-ve-sayim-vektorleri.md)**<br>*07 · Vector Semantics and Word2vec* | Anlam ilişkileri, terim-belge ve sözcük-sözcük matrisleri, kosinüs benzerliği, TF-IDF ve PPMI | Bölüm 5, Ek J |
| **[Word2vec ve gömmeler](./07b-word2vec-ve-gommeler.md)**<br>*07 · Vector Semantics and Word2vec* | Seyrek ve yoğun vektör farkı, skip-gram ve negatif örnekleme, benzeşim, anlam değişimi ve gömmeleri değerlendirme | Bölüm 5 |
| **[Yapay sinir ağları](./08a-yapay-sinir-aglari.md)**<br>*08 · Neural Networks and Neural Language Models* | Birim ve aktivasyon fonksiyonları, XOR problemi, ileri beslemeli ağlar, hesaplama çizgeleri ve geri yayılım | Bölüm 6 |
| **[İleri beslemeli sinirsel dil modeli](./08b-ileri-beslemeli-sinirsel-dil-modeli.md)**<br>*08 · Neural Networks and Neural Language Models* | N-gram modelinin eksikleri, gömmelerle sonraki sözcüğü tahmin etme ve modelin eğitimi | Bölüm 6 |
| **[Tekrarlayan sinir ağları](./09a-tekrarlayan-sinir-aglari.md)**<br>*09 · RNNs and LSTMs* | Yalın RNN, RNN ile dil modelleme ve eğitim, dizi etiketleme ve sınıflandırma, yığılmış ve çift yönlü RNN | Bölüm 14 |
| **[LSTM, kodlayıcı-çözücü ve dikkat](./09b-lstm-ve-kodlayici-cozucu.md)**<br>*09 · RNNs and LSTMs* | RNN’in uzun bağlamdaki eksikleri, LSTM kapıları, kodlayıcı-çözücü modeli ve dikkat | Bölüm 13, 14 |
| **[Transformer mimarisi](./10a-transformer-mimarisi.md)**<br>*10 · Transformers and LLMs* | Sorgu, anahtar ve değerle öz-dikkat, çok başlı dikkat, Transformer bloğu, konum gömmeleri ve dil modelleme başı | Bölüm 7 |
| **[Büyük dil modelleri](./10b-buyuk-dil-modelleri.md)**<br>*10 · Transformers and LLMs* | Görevleri sözcük tahminine çevirme, çözme ve örnekleme yöntemleri, eğitim, ölçek ve olası zararlar | Bölüm 7 |
| **[Çift yönlü kodlayıcılar ve BERT](./11-cift-yonlu-kodlayicilar-ve-bert.md)**<br>*11 · Bidirectional Transformer Encoders* | Çift yönlü öz-dikkat, BERT’in boyutları, maskeli dil modelleme, sonraki cümle tahmini ve ince ayar | Bölüm 9 |
| **[Biçimbilimsel işleme](./12-bicimbilimsel-isleme.md)**<br>*12 · Morphological Processing* | Çekim ve türetim, biçimbirim dizilimi, iki düzeyli biçimbilim, sonlu durumlu dönüştürücüler (FST) ve Foma ile Türkçe | Bölüm 2 (temel kavramlar) |
| **[Sözdizimsel ayrıştırma](./13-1-sozdizimsel-ayristirma.md)**<br>*13-1 · Syntactic Parsing* | Öbekler, bağlamdan bağımsız dilbilgisi (CFG), ayrıştırma yönleri ve Earley algoritması | Bölüm 19, Ek F |
| **[İstatistiksel ayrıştırma](./13-2-istatistiksel-ayristirma.md)**<br>*13-2 · Statistical Parsing* | Olasılıksal CFG ile ağaç seçme, bağımsızlık varsayımının sorunları, uç olmayanları bölme ve sözcükselleştirilmiş PCFG | Ek E |

Sunum dosyaları bu depoda tutulmaz.

## Kaynak kitap

Daniel Jurafsky ve James H. Martin, [*Speech and Language Processing*](https://web.stanford.edu/~jurafsky/slp3/), 3. baskı taslağı.
