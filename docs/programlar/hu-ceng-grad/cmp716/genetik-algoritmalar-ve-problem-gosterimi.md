# Genetik algoritmalar ve problem gösterimi

## Kısa özet

Genetik algoritma (*genetic algorithm*, GA), evrimsel aramayı çözüm kodlaması, uygunluk hesabı, ebeveyn seçimi, çaprazlama, mutasyon ve yerine koyma adımlarına ayırır. Sunum, yerel arama (*local search*) ile farkını, ayrık optimizasyon problemlerini ve ikili diziler üzerindeki bir GA döngüsünü inceler.

## Temel kavramlar

- **Kromozom (*chromosome*):** Bir çözümün genlerden oluşan kodu. Kodlama, geçerli çözümleri nasıl temsil ettiğini belirler.
- **Uygunluk manzarası (*fitness landscape*):** Komşu adaylarla kalite değerleri arasındaki ilişki. Yerel arama tek bir çevrede ilerlerken GA bir popülasyonla farklı bölgeleri yoklayabilir.
- **Rulet seçimi (*roulette wheel selection*):** Negatif olmayan uygunluklarda seçilme olasılığı (p_i=f_i/\sum_j f_j). Uygunluk birimsiz puansa (p_i) birimsizdir; sıfır veya negatif değerler için doğrudan uygulanamaz.
- **Yerine koyma (*replacement*):** Kuşaklı GA tüm popülasyonu yeniler; durağan durumlu GA (*steady-state GA*) yalnızca bir bölümünü değiştirir.
- **Kısıt yönetimi:** Çoklu sırt çantası probleminde bir gen eşyanın hangi çantaya gittiğini gösterebilir. Kapasite aşımı ceza, onarım veya geçerliliği koruyan işleçlerle ele alınmalıdır.

## Çözümlü örnek

**Sunumdaki Max 1s örneğinin yeniden hesabı.** On bitlik altı adayın uygunluğu, birlerin sayısıdır; birim, `1` biti sayısıdır. `1111010101`, `0111000101`, `1110110101`, `0100010011`, `1110111101`, `0100110000` dizilerinin puanları sırasıyla (7,5,7,4,8,3) olur. Toplam (34) olduğundan rulet seçiminde beşinci adayın olasılığı (8/34=4/17\approx0{,}2353), altıncı adayın olasılığı (3/34\approx0{,}0882)'dir. Varsayım: uygunluklar negatif değil ve her çekiliş bağımsızdır. Seçimden sonra mutasyonla bitler değişebilir; yeni kuşak mutlaka yeniden değerlendirilir.

## Kendini test et

1. Çoklu sırt çantası kodunda `0` gen değerinin anlamı nedir?
2. Rulet seçimini doğrudan bir minimizasyon maliyetine uygulamak neden sakıncalıdır?
3. Kuşaklı ve durağan durumlu yerine koyma çeşitliliği nasıl farklı etkileyebilir?

## Kaynaklar

- `CMP716_2_3.pdf`, s. 6–10: arama yöntemleri; s. 12–24: problem türleri; s. 26–38: GA bileşenleri ve Max 1s örneği; s. 41–43: çoklu sırt çantası ve yerine koyma. PDF bu depoda bulunmaz.

## İlgili konular

- [Evrimsel hesaplamaya giriş](./evrimsel-hesaplamaya-giris)
- [Karmaşıklık sınıfları ve CLIQUE](./karmasiklik-siniflari-ve-clique)
- [Genetik programlama: ağaçlar ve işleçler](./genetik-programlama-agaclar-ve-islecler)
