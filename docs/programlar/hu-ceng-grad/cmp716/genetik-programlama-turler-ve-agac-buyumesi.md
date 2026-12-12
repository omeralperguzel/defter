# Genetik programlama: türler ve ağaç büyümesi

## Kısa özet

Ağaç biçimindeki programları değiştirmek için yeni ağacın tür bakımından geçerli ve güvenle çalıştırılabilir olması gerekir. Ayrıca ağaçlar kalite artışı olmadan büyüyebilir. Sunum, kapanış (*closure*), güçlü türlendirme (*strongly typed GP*) ve gereksiz büyümeyi (*bloat*) sınırlama yollarını tartışır.

## Temel kavramlar

- **Tür tutarlılığı (*type consistency*):** Bir düğümün çıktısı, bağlandığı girişin beklediği türde olmalıdır. Örneğin `bool` döndüren `xor`, `float` bekleyen çarpma girişine bağlanamaz.
- **Değerlendirme güvenliği (*evaluation safety*):** Üretilen her program tanımlı biçimde çalışmalıdır. Korunmuş bölme (*protected division*) sıfıra bölmede önceden belirlenen bir değer döndürebilir.
- **Gereksiz büyüme:** Ağaç düğümü sayısı artarken uygunluk kayda değer ölçüde iyileşmez. Etkisiz kod parçaları ve işleçlerin büyük dalları koruması buna katkıda bulunabilir.
- **Sadelik baskısı (*parsimony pressure*):** Maksimize edilen uygunluktan boyut cezası çıkarılır: (f'(x)=f(x)-c\,l(x)). Burada (l(x)) düğüm sayısıdır; (c), uygunluk birimi/düğüm birimindedir.

Diğer önlemler: derinlik sınırı, benzer konumlardaki alt ağaçları değiştiren homolog çaprazlama (*homologous crossover*), küçültme mutasyonu (*shrink mutation*) ve kalite ile boyutu ayrı hedefler olarak değerlendirme. Sabit bir program iskeleti biliniyorsa yalnızca değişken alt ağaçlar evriltilebilir.

## Çözümlü örnek

**Sunumdaki sadelik cezasının yeniden hesabı.** Varsayım: uygunluk birimsiz ve büyük değer daha iyi; (c=0{,}002) puan/düğüm. A programının (f=0{,}90) ve (l=40) olması durumunda (f'=0{,}90-0{,}002\cdot40=0{,}820). B programında (f=0{,}88), (l=12) olduğundan (f'=0{,}88-0{,}002\cdot12=0{,}856). Ham uygunlukta A önde olsa da seçilim puanında B öndedir. Durdurma eşiği ham uygunluğa dayanıyorsa ceza eklenmiş puanla karıştırılmamalıdır.

## Kendini test et

1. `float` döndüren bir dal `bool` bekleyen koşul girişine takılırsa ne olur?
2. Derinlik sınırı ağaç büyümesini neden tümüyle ortadan kaldırmayabilir?
3. (c) çok büyük seçilirse arama hangi yönde sapabilir?

## Kaynaklar

- `CMP716_Lecture5_Genetic_Programming_7_2.pdf`, s. 5–10: çaprazlama, tür ve güvenlik; s. 12–18: gereksiz büyüme ve sınırlama yöntemleri. PDF bu depoda bulunmaz.

## İlgili konular

- [Genetik programlama: ağaçlar ve işleçler](./genetik-programlama-agaclar-ve-islecler)
- [Genetik algoritmalar ve problem gösterimi](./genetik-algoritmalar-ve-problem-gosterimi)
