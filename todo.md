# Shop yapılacaklar

Yeni işleri açık kutuyla ekle. Tamamlanan işleri işaretleyip ilgili PR bağlantısıyla birlikte Tamamlananlar bölümüne taşı. Ses yenilemelerini [soundupg.md](soundupg.md) üzerinden takip et.

## Yapılacaklar

Oyun tasarımı için [RULEBOOK.md](RULEBOOK.md) geçerlidir. Aşağıdaki işler ilerlemeyi izler.

### 01 · Modüler müşterilerde ırk, kıyafet ve ekipman çeşitliliği

- [ ] Irkı modüler müşteri sistemine ekle. Müşterileri ırk adlarıyla an. Mevcut Knight karakterinin ırkı Human. Miğfer veya zırh seçimi ırkı değiştirmez.

| Irk | Mevcut karakter | Eklenecek karakter |
| --- | --- | --- |
| Dwarf | Erkek | Henüz belirlenmedi |
| Elf | Kadın | Erkek |
| Human | Erkek (eski adı Knight) | Kadın |
| Orc | — | Erkek |

- [ ] Her müşteri tipi için sade bir temel kıyafet hazırla. Ekipmanları ayrı parçalar olarak ortak iskelete bağla. Renk ve biçim seçenekleriyle aynı tipten farklı müşteriler oluştur.

**Sıradaki model · Elf**

- [ ] Ceketin altında kalacak gövdeyi ve kolları, oyunun dönemine uygun sade, kısa kollu bir tunikle çiz. Yüzü, saçları, kulakları ve vücut oranlarını koru.
- [ ] Aynı Elf'i yalnızca tunikle, ceketle ve deri zırhla dene. Kumaş rengini değiştirirken teni, saçları ve metal parçaları koru.

**Diğer müşteriler**

- [ ] Dwarf için sade gömlek, yelek ve çanta seçeneklerini değerlendir.

**Kontrol**

- [ ] Her müşterinin görünümünü dükkâna girişte bir kez seç. Ziyaret boyunca ve kayıt yeniden açıldığında aynı görünümü koru.
- [ ] Yürüme, raf inceleme, satın alma ve taşıma sırasında iki yönde de katman sırasını, eklem birleşimlerini ve görsel bütünlüğü kontrol et. [Animasyon kurallarını](ANIMATION.md) koru.

### 02 · Goblin işçiler

- [ ] İşçileri küçük boylu Goblin karakterler olarak tasarla.
- [ ] Müşterilerin modüler ırk ve kıyafet sisteminden ayrı tut. İşçiler için 4–5 farklı Goblin görünümü yeterli.

### 03 · Müşteri davranışı ve ekonomi

- [ ] Sınıf ağırlıkları, ekonomik seviye ve uygun ekipman üretimi (01–06).
- [ ] Tezgâhla açılan kalıcı talep, çoklu raf ziyareti ve iki ürün sınırı (07).
- [ ] Ürünü kaldırıp kuşanma ve bulunamayan ürün balonu (07).
- [ ] Sınıf memnuniyeti ve test için defter görünümü (09). Geliş hızını şimdilik koru (10).
- [ ] İlk dört iksirin üretimi ve satışı (08).
- [ ] İleride kasaba kahramanlarının envanterini kalıcı tut (11).

### 04 · Grafik altyapısı

- [ ] İleride PixiJS’i ayrı bir dalda dene. Aynı dükkân sahnesini Canvas 2D ve PixiJS ile iPhone’da karşılaştır. Aydınlatma kalitesini, kalabalık sahnelerde kare hızını ve mevcut iskelet sistemini taşıma maliyetini değerlendir. Geçiş kararını sonuçlara göre ver.

## Tamamlananlar

- [x] Satış raflarında sabit dört ürün, dokunmayla menü açılmaması, zırh tezgâhında yalnızca hammadde çubuğu · [PR #6](https://github.com/seranoglu/shop/pull/6)

- [x] Human erkek kumaş modeli ve dört parçalı plaka zırh denemesi · [PR #5](https://github.com/seranoglu/shop/pull/5)

- [x] [Müşteri ve ekipman kural kitabı](RULEBOOK.md) · [PR #3](https://github.com/seranoglu/shop/pull/3)
