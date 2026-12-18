# Shop kural kitabı

**17 Aralık 2026 · Müşteriler, ekipman ve dükkân ekonomisi**

Bu belge, Gökay’ın onayladığı oyun tasarımını tanımlar. Bazı kurallar henüz prototipte uygulanmadı. Bir özelliğin geliştirme durumunu [yapılacaklar listesinden](todo.md) ve [değişiklik günlüğünden](CHANGELOG.md) kontrol et.

**Karar sırası.** Gökay’ın en son açık kararı geçerlidir. Bu belgenin kapsadığı konularda eski tasarım notlarıyla veya mevcut kodla çelişki varsa burada yazan hedefi esas al. Yeni bir kararı aynı değişiklikte buraya işle. Çözülmemiş bir çelişki tasarımı etkiliyorsa yalnızca o noktayı sor.

**Kapsam.** “İleride” olarak işaretlenen işler mevcut sürüme kendiliğinden girmez. “Açık” konular henüz karara bağlanmadı. Örnekler ve test değerleri yeni kural oluşturmaz.

## 01 · Irklar ve fiziksel özellikler

Müşterileri ırklarıyla adlandır. Irk, sınıf, ekonomik seviye ve kalıcılık ayrı özelliklerdir. Eski çizimlerdeki Knight karakterinin ırkı **Human**. **Knight** aynı zamanda beş sınıftan biridir. Bir Human’ın sınıfını miğferinden veya eski görsel adından çıkarma.

| Irk | İlk kapsam | Vücut yapısı | Human’a göre hedef boy |
| --- | --- | --- | ---: |
| Dwarf | Erkek | Kısa, geniş | %75 |
| Elf | Kadın ve erkek | İnce | %105 |
| Human | Erkek ve kadın | Orta | %100 |
| Orc | Erkek | İri, kaslı | %120 |

Boylar tasarım referansıdır. Mevcut sprite ölçüleri farklı olabilir. Irklara özgü adım, zemin teması ve eklem ayarlarını [animasyon belgesinde](ANIMATION.md) tut.

## 02 · Sınıflar ve renkler

Irk, sınıf olasılığını etkiler. Dwarf daha sık Warrior olur. Orc Mage nadirdir ama mümkündür. Sınıf alışveriş tercihlerinde ırktan daha belirleyicidir. Kesin dağılımlar açık. Elf için konuşulan Ranger eğilimi, o sınıf ileride eklenirse değerlendirilecek.

| Başlangıç sınıfı | Baskın renkler |
| --- | --- |
| Warrior | Kahverengi, bordo, koyu kırmızı |
| Knight | Gri, gümüş, kırmızı |
| Mage | Mor, mavi, lacivert |
| Rogue | Siyah, koyu yeşil, antrasit |
| Priest | Krem, beyaz, altın sarısı |

Renkler ağırlıklı tercihleri gösterir. Mage’i özellikle zırhsızken tanınır kıl. Diğer sınıflarda mor ve maviyi seyrek kullan. Her sınıfa zorunlu bir üniforma verme.

## 03 · Modüler karakterler

- Sade temel kıyafet üzerine bağımsız parçalar yerleştir. Renk ve biçim çeşitliliği aynı iskeleti kullanabilmeli.
- Elf için kısa kollu sade tunik, ceket ve deri zırh seçenekleriyle başla. Human miğfersiz veya kısmi zırhlı görünebilir.
- Kıyafetin rengini değiştirirken teni, saçı ve metal dokusunu koru. Yeni parçaları özgün yüz, ışık, gölge ve çizim tarzıyla eşleştir.
- Müşterinin görünümü ziyaret boyunca ve kayıt yeniden açıldığında tutarlı kalsın. Giydiği yeni eşya ilgili görünümü değiştirebilir.

## 04 · Ekipman yuvaları

| Yuva | Görünürlük ve kullanım |
| --- | --- |
| Baş, gövde, bot, eldiven (Gauntlets) | Dört ayrı görünür zırh yuvası. Eldiven çifti tek ürün ve tek yuva kullanır. |
| Ana el, ikinci el | İki ayrı görünür yuva. Çift elli silah ikisini de kaplar. |
| Kolye, yüzük | İleride eşya olarak eklenebilir. Görsel katman gerekmez. |

İkinci el seçenekleri sınıfa göre değişebilir. Ayrıntıları ilgili ürün eklenirken belirle. İki silah kullanabilmekle bir ziyarette iki silah satın almak ayrı kurallardır.

**Plaka zırhın görünümü.** Miğfer, gövde, bot ve eldiven ayrı üretilir, satılır ve kuşanılır. Gövde ile eldiven birlikteyken kollar dirsekler dahil kapanır. Gövde ile bot birlikteyken dizler ve üst bacaklar da kapanır. Dört parça tam plaka görünümü verir. Geçiş parçaları ek eşya gerektirmez. Eldiven ana el ve ikinci el yuvalarını işgal etmez. Metal kullanım tablosu bu dört parça için de geçerlidir.

**Deri takımı.** Aynı dört yuvada deri başlık, gövde zırhı, bot ve eldiven bulunur. Bu dört ürün zırh tezgâhının Deri sekmesinde üretilir. Demir ürünlerle ayrı raflarda satılır. Alt bölümdeki deri kısıtlaması dört parçayı da kapsar.

## 05 · Silah ve zırh kullanımı

Tablolar uygunluğu gösterir. Uygun ürünlerin satın alma ağırlıkları farklı olabilir.

| Sınıf | Kısa kılıç | Uzun kılıç | Çift elli kılıç | Mızrak |
| --- | --- | --- | --- | --- |
| Warrior | Evet | Evet | Evet | Evet |
| Knight | Evet | Evet | Evet | Evet |
| Mage | Hayır | Hayır | Hayır | Hayır |
| Rogue | Evet | Evet | Hayır | Evet |
| Priest | Hayır | Hayır | Hayır | Hayır |

| Sınıf | Kumaş | Deri | Metal |
| --- | --- | --- | --- |
| Warrior | Evet | Evet | Evet |
| Knight | Evet | Hayır | Evet |
| Mage | Evet | Hayır | Hayır |
| Rogue | Evet | Evet | Hayır |
| Priest | Evet | Evet | Evet |

Mage ve Priest için silah tablosundaki boşluk gelecekteki silahları kapsamaz. Asa, topuz, balta ve diğer yeni grupların kullanımını ürün tasarlanırken Gökay’a sor.

## 06 · Ekonomik seviye ve kalite

- Seviyeler **Yoksul, Orta hâlli, Zengin, Çok zengin**. Çok zengin müşteriler nadir gelir.
- Ekonomik seviye bütçeyi ve kalite beklentisini etkiler. Başlangıçtaki ekipman sayısını belirlemez. Boş yuvaları olan zengin bir müşteri gelebilir.
- Beklentinin altındaki kalite daha düşük olasılıkla kabul edilebilir. Bütçe sınırı geçerlidir. Pazarlık yoktur.
- Kusurlu, Sıradan, Kaliteli ve Üstün için standart görünüm kullan. Usta işi eşyalara ince bordür ve hafif ışık hüzmesi ekle. Efsanevi eşyalarda ikisini daha belirgin yap.
- Son iki kalitede ekipmanla dükkâna gelen müşteriler zengin kesimden olmalı. Bu kural başlangıç ekipmanıyla ilgilidir.

## 07 · Talep ve satın alma

**Satış birimleri.** Her satış birimi dört sabit ürün satar. Oyuncu ürün atamaz. Silah rafı Kısa Kılıç, Uzun Kılıç, Çift Elli Kılıç ve Mızrak satar. Demir zırh standı yalnızca dört demir parçayı, deri zırh standı yalnızca dört deri parçayı satar. Satış birimine dokunmak bir menü açmaz. Basılı tutup taşıma sürer.

**Talebin açılması.** İlgili üretim tezgâhının dükkâna ilk yerleştirilmesi o gruba talep açar. Ürünün daha önce üretilmesi gerekmez. Tezgâh kaldırılırsa talep açık kalır. Satış rafında stok bulunması ayrı bir konudur.

**İhtiyaç.** Ayrı bir sabit alışveriş listesi tutma. Sınıf, mevcut ekipman, boş yuvalar, kalite ve bütçeden ihtiyacı değerlendir. Eksik parçayı tamamlamak yükseltmeden önce gelir. Az ekipmanla gelen müşterinin satın alma olasılığı ayrıca biraz artar.

**Ziyaret.** Bir müşteri birden fazla satış tezgâhını inceleyebilir. Ziyaretin tamamında en fazla **iki ürün** alır. Her alımda kalan bütçeyi ve güncel yuvaları yeniden değerlendir. İkinci ürün gerçek bir ikinci ihtiyacı karşılamalıdır.

| Durum | Karar |
| --- | --- |
| Ekipman ve iksir | İki ihtiyaç varsa mümkün. İkinci alışveriş çoğunlukla iksirdir. |
| Tek elli kılıç ve kalkan | İki el boşsa ve sınıf uygunsa mümkün. |
| İki farklı eksik zırh parçası | Farklı yuvalar için mümkün. |
| İki farklı iksir | Düşük olasılıkla mümkün. |
| İki silah veya aynı yuva için iki ekipman | Yasak. Bu sınır farklı raflarda da geçerli. |
| Çift elli silah ve kalkan | İkinci el dolacağı için birlikte kullanılamaz. |

**Geri bildirim.** Ödeme satış tezgâhında yapılır. Satın alınan ürün önce kaldırılır. Altın tutarı ve sesiyle ödeme gösterilir. Ekipman ardından giyilir veya kuşanılır. Değiştirilen eski eşya kaybolur. Müşteri yeni görünümüyle çıkar. Kayıt yüklemek ödemeyi tekrarlamaz.

Müşteri aradığı ürünü alamadan raftan uzaklaşırken kısa bir olumsuz balonda eksik ürünün simgesini göster. Şimdilik başka alışveriş balonları ekleme.

## 08 · İksirler

İksirler tüm sınıflara hitap eder. Ekipman bulamayan müşteri iksir alabilir. Bu satış eksik ekipman ihtiyacını karşılamaz.

| İksir | Renk | İşlev |
| --- | --- | --- |
| Health | Kırmızı | Can yeniler. |
| Mana | Mavi | Mana yeniler. |
| Shield | Beyaz | Koruma sağlar. |
| Poison | Yeşil | Düşmana fırlatılır ve zaman içinde hasar verir. Silaha sürülmez. |

Poison’ı herkes kullanabilir. Mage ve Rogue daha sık tercih eder.

## 09 · Sınıf memnuniyeti

Her sınıf 0–100 aralığında **50** ile başlar. Ziyaretin sonucunu bir kez değerlendir. İki ihtiyaç karşılandığında ayrıca tek ürün puanları ekleme.

| Ziyaret sonucu | Temel değişim |
| --- | ---: |
| İki ihtiyacını karşıladı | +4 |
| Aradığı ekipmanı aldı | +2 |
| Daha düşük kaliteli alternatifi aldı | +1 |
| Yalnızca iksire ihtiyacı vardı ve aldı | +1 |
| Ekipmanı bulamadı, yalnızca iksir aldı | −1 |
| Eli boş çıktı | −2 |

Çok düşük memnuniyette başarılı satışlarla toparlanma kolaylaşır. Eşik ve ek kazanım miktarı açık. Puanlar kendiliğinden normale dönmez. Test sırasında defterde göster. Nihai sürümde gizleme eğilimi var, karar testten sonra verilecek.

## 10 · Müşteri gelişi

Şimdilik sabit geliş hızını koru. İleride memnuniyet öncelikle sınıfların ziyaretçi dağılımını, daha az ölçüde toplam trafiği etkilesin. Bir sınıfın gelme olasılığı çok düşebilir fakat sıfıra inmez. Tüm sınıfları memnun eden dükkân daha fazla müşteri çeksin.

İtibar, dükkân büyüklüğü ve ürün çeşitliliğinin etkileri ileride dengelenecek. Eski zaman, nüfus ve ekonomi fikirleri [tasarım notlarında](DESIGN.md) duruyor. Kesin katsayılar açık.

## 11 · Kalıcılık ve kahramanlar

Çoğu müşteri geçicidir. Ziyareti bittikten sonra silinir. Kasaba sistemiyle gelecek kahramanların kimliği, görünümü ve envanteri ziyaretler arasında korunur. Kahramanlık bir müşteri türüdür. Irk veya sınıf değildir. Her iki grup da ortak modüler görünümü kullanır.

## 12 · Goblin işçiler

İşçiler küçük boylu Goblinler olacak. Human boyunun yaklaşık %55’i görsel referanstır. Dört veya beş görünüm yeterlidir. İşçileri müşterilerin modüler ırk, sınıf ve kıyafet üretiminden ayrı tut.

## Ses efektlerinin takibi

Oyuna eklenen her basit veya geçici ses efektini aynı değişiklikte [soundupg.md](soundupg.md) tablosuna kaydet. Kodla üretilen efektler de bu kapsamdadır. Her satırda sesin hangi olayda çaldığını, dosyasını veya kod kaynağını, durumunu ve iyileştirme hedefini belirt. Efekt yenilendiğinde eski kaydı koruyarak durumunu güncelle.

## Değişiklik kontrolü

- Basit veya geçici bir ses eklediysen PR öncesinde her yeni efektin [soundupg.md](soundupg.md) içinde bir satırı olduğunu doğrula.

- İlgili bölümleri öneri hazırlarken ve kodu değiştirirken kontrol et. Karar değiştiğinde bölümle birlikte bağlantılı tabloları ve örnekleri de güncelle.
- Yeni sınıf eklerken renk, ırk ağırlıkları, zırh, silah, iksir ve memnuniyet kurallarını birlikte incele. Açık bırakılan değerleri onaylanmış gibi sunma.
- Yeni ürün eklerken üretim tezgâhı, talep, yuva, sınıf uygunluğu ve ikinci alışveriş sınırını kontrol et.
- Örnek kontroller — Rogue uzun kılıç veya mızrak alabilir ama aynı ziyarette ikisini birden alamaz. Knight deri giyemez. Priest metal giyebilir. Yalnızca iksir alan müşterinin sonucu, ekipman ihtiyacı karşılanmadıysa −1, yalnızca iksir arandıysa +1 olur.
