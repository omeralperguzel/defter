# Evrimsel hesaplamaya giriş

## Kısa özet

Evrimsel hesaplama (*evolutionary computation*), çözüm adaylarından oluşan bir topluluğu tekrar tekrar değerlendirip değiştirerek arama yapar. Biyolojik evrimdeki kalıtılabilir çeşitlilik ve seçilim fikrinden esinlenir; biyolojik süreçlerin birebir kopyası değildir. Sunum, doğal seçilimden bu arama döngüsüne geçerek gezgin satıcı problemini örnek alır.

## Temel kavramlar

- **Popülasyon (*population*):** Aynı anda ele alınan çözüm adayları.
- **Genotip (*genotype*) ve fenotip (*phenotype*):** Çözümün kodlanmış biçimi ve bu kodun ifade ettiği sonuç.
- **Uygunluk (*fitness*):** Adayın problem hedefi açısından ölçülen kalitesi. Daha düşük maliyetli bir problemde uygunluk dönüşümü ya da doğrudan minimizasyon kullanılabilir.
- **Mutasyon (*mutation*) ve çaprazlama (*crossover*):** Sırasıyla tek adayı değiştiren ve iki adayın parçalarını birleştiren çeşitlilik işleçleri.
- **Seçilim (*selection*):** İyi değerlendirilen adaylara sonraki kuşakta daha fazla katkı şansı verme. Bu olasılıksal süreç en iyi sonucun bulunacağını garanti etmez.

Genel döngü: başlangıç popülasyonunu kur, adayları değerlendir, ebeveynleri seç, yeni adaylar üret, yerine koy ve durma koşuluna dek tekrarla. Arama hem yeni bölgeleri keşfetmeli hem de bulunan iyi bölgeleri kullanmalıdır.

## Çözümlü örnek

**Ek alıştırma; sunumdaki örnekten bağımsızdır.** Dört şehir arasındaki uzaklıklar (AB=2), (AC=5), (AD=4), (BC=3), (BD=6), (CD=2) km olsun. Varsayım: yollar iki yönde aynı uzunlukta ve tur A'dan başlayıp A'da biter. Bir aday tur (A-B-C-D-A) için toplam uzunluk (2+3+2+4=11) km'dir. (A-B-D-C-A) turu ise (2+6+2+5=15) km sürer. Minimizasyon hedefinde ilk tur daha iyidir; örneğin uygunluk (1/L) seçilirse sırasıyla (1/11) ve (1/15) km⁻¹ elde edilir. Bu iki adayın karşılaştırılması küresel en iyi turun kanıtı değildir.

## Kendini test et

1. Rastgele mutasyon kullanılması aramayı neden bütünüyle rastgele yapmaz?
2. Bir turu şehirlerin permütasyonu olarak kodlamak hangi geçerlilik koşulunu otomatik sağlar?
3. Uygunluk değerleri aynı olan iki aday seçilimde her zaman aynı şansa mı sahiptir? Seçilim yöntemine göre düşün.

## Kaynaklar

- `CMP716_1.pdf`, s. 7–8, 14–17: biyolojik esin; s. 24–27, 31–33: evrimsel arama; s. 28–29: gezgin satıcı problemi. PDF bu depoda bulunmaz.

## İlgili konular

- [Genetik algoritmalar ve problem gösterimi](./genetik-algoritmalar-ve-problem-gosterimi)
- [Karmaşıklık sınıfları ve CLIQUE](./karmasiklik-siniflari-ve-clique)
