# Karmaşıklık sınıfları ve CLIQUE

## Kısa özet

Hesaplama karmaşıklığı (*computational complexity*), bir problemin girdi büyüdükçe ne kadar kaynak istediğini inceler. Sunum, P, NP, NP-zor (*NP-hard*) ve NP-tam (*NP-complete*) sınıflarını; tam çizge (*clique*) karar problemini; bağımsız kümeden tam çizgeye indirgemeyi ve evrimsel arama bağlantısını açıklar.

## Temel kavramlar

- **P:** Polinom zamanda karar verilebilen problemlerin sınıfı.
- **NP:** Verilen bir olumlu çözüm belgesi polinom zamanda doğrulanabilen karar problemleri. `NP`, “polinom olmayan” anlamına gelmez.
- **Polinom zamanlı indirgeme (*polynomial-time reduction*):** (A\leq_p B), A örneğini polinom zamanda B örneğine çevirip evet/hayır yanıtını korur. Yön önemlidir: bilinen zor A'dan B'ye indirgeme B'nin zorluğunu gösterir.
- **NP-tam:** Hem NP içinde hem NP-zor olan karar problemi.
- **Tam çizge:** Yönsüz bir çizgede her iki düğümü komşu olan düğüm kümesi. En büyük tam çizge (*maximum clique*) ile daha fazla düğüm eklenemeyen maksimal tam çizge (*maximal clique*) farklıdır.

CLIQUE için belge (k) düğümlük kümedir. En çok (k(k-1)/2) çiftin kenarını denetlemek gerekir; komşuluk matrisi varsayımıyla süre (O(k^2))'dir. Bağımsız kümenin (*independent set*) düğümleri arasında kenar yoktur. Bir (G) çizgesinin tamamlayıcısında (*complement graph*) aynı küme tam çizge olur; böylece bağımsız küme kararı CLIQUE kararına indirgenir. Evrimsel yöntemler büyük örneklerde iyi adaylar arayabilir, ancak genel durumda optimalite kanıtı sunmaz.

## Çözümlü örnek

**Sunumdaki bit kodlamasının yeniden hesabı.** Yedi düğümlü örnekte `0111100` kodu (S=\{B,C,D,E\}) kümesini seçer. Bu dört düğümün eksik kenar sayısı (m(S)=0) olduğundan (f(S)=|S|-\lambda m(S)=4) olur. `1111100` kodu A'yı da seçer; sunumdaki çizgede eksik kenar sayısı (2)'dir. (\lambda=1) varsayımıyla (f=5-1\cdot2=3). Uygunluk birimsiz puandır, (\lambda) da birimsizdir. Daha çok düğüm seçmek tek başına daha iyi aday üretmemiştir. Bu puan, geçersiz kümeleri cezalandırır; her parametre seçiminde en iyi puanın gerçekten en büyük tam çizgeyi verdiği ayrıca incelenmelidir.

## Kendini test et

1. CLIQUE neden NP içindedir?
2. Bağımsız kümeden CLIQUE'a indirgemede (k) değişir mi?
3. Maksimal tam çizge neden en büyük tam çizge olmak zorunda değildir?

## Kaynaklar

- `CMP716_4.pdf`, s. 3–4: büyüme hızları; s. 5–13: sınıflar ve indirgeme; s. 15–21: bağımsız küme ve CLIQUE kanıtı; s. 22, 24–25: örnek ve evrimsel arama. PDF bu depoda bulunmaz.

## İlgili konular

- [Evrimsel hesaplamaya giriş](./evrimsel-hesaplamaya-giris)
- [Genetik algoritmalar ve problem gösterimi](./genetik-algoritmalar-ve-problem-gosterimi)
