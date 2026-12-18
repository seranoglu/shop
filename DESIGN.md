# shop tasarım notları

Müşteri, sınıf, ekipman ve ekonomi kararları için [RULEBOOK.md](RULEBOOK.md) esas alınır. Aşağıdaki prototip açıklamaları ve tarihsel önerilerle farklılık olduğunda kural kitabını izle.

Aşağıdaki belge erken prototipi anlatır. Güncel sürüm zırh üretimini de içerir.

# Fantastik Orta Çağ dükkânı
Tasarım kararları · 16 Aralık 2026 · Sürüm 0.13

## İlk oynanabilir sürüm
İlk prototip yalnızca silah kategorisini kapsar. Zırh ve iksir sonraki sürümlerde açılır. Normal hızda her ürünün üretimi 5–15 saniye sürer. Karakter enerji, açlık veya uyku sınırı olmadan çalışır.

Oyuncu öğreticide temel işleyişi öğrenmeye yetecek kadar altın ve hammaddeyle başlar. Kısa süre içinde yeni hammadde alması gerekir. Başlangıçta yalnızca kasabadaki üreticilerden ve dükkâna gelen tüccarlardan alışveriş yapılır. Dükkân ekranında market simgesi bulunmaz.

## Kasaba ekranı
Dükkândan çıkınca ayrı bir kasaba ekranı açılır. Kasabada zaman akar ve sergilenen ürünlerin satışı sürer. Oyuncu dönene kadar üretim ve stok yenileme yapılamaz. İlk sürümde oyuncu kasaba içinde yürümeden doğrudan mekânlara dokunarak işlem yapar. Maden, keresteci ve çiçekçi örnek tedarik noktalarıdır. Bankadan faizli borç alınabilir. Faiz oranı, vade ve geri ödeme kuralları daha sonra belirlenecek.

## İlk dükkân
Oyuncu küçük ve sade bir dükkânda tek başına başlar. İlk karede yalnızca oyuncu karakteri görünür. Müşteri, çalışan veya başka bir NPC bulunmaz.

Dükkânda başlangıçta bir demirci örsü (silah tezgâhı), bir sergileme ünitesi, bir envanter kasası ve bir hammadde sandığı bulunur. Oyuncu zırh ve iksir tezgâhlarını ileride kendisi üretir. Hammadde satın alma, üretim ve stok yönetimi ilk aşamada tek kişinin sorumluluğundadır. Müşteriler sergilenen ürünleri seçip otomatik ödeme yapar. Satış, karakterin üretimini kesmez.

## Dokunma kontrolleri
Üretim veya satış tezgâhına kısa dokunuş ilgili iş emirlerini açar. Boş zemine dokunulduğunda karakter o noktaya yürür. Dükkân çıkışı kasaba ekranına açılır.

## Üretim sırası
- Karakter işleri tezgâhlar arasında seçim sırasına göre tek tek yürütür. İlgili tezgâha gider ve üretim bitene kadar orada çalışır.
- Her tezgâhın başlangıç kuyruk kapasitesi aktif iş dahil iki üründür. Kapasite her tezgâh için bağımsız hesaplanır. Örste bir kılıç üretilirken bir kılıç daha bekleyebilir. Aynı anda iksir tezgâhında iki iksir bekleyebilir. Tezgâh geliştikçe kapasite artar.
- Üretimdeki ürünün simgesi karakterin başının üzerinde görünür. Simge ilerleme oranına göre aşağıdan yukarı dolar.
- Bekleyen her ürünün simgesi ait olduğu tezgâhın üzerinde görünür. Simgeye dokunmak yalnızca o bekleyen işi iptal eder. Diğer işlerin sırası korunur.
- Sıraya alınan işin hammaddeleri ayrılır ve kullanılabilir miktar azalır. Bekleyen iş iptal edilirse tamamı serbest kalır. Üretim başlayınca ayrılan malzeme tüketilir ve iş artık iptal edilemez.

## Sergileme ve satış
Satış tezgâhı, silah rafı gibi sergileme ünitelerinin genel adıdır. Müşteri ürünü doğrudan üniteden satın alır. Ödeme için ayrı bir kasa bulunmaz. Oyuncu yeni üniteler üretebilir. Her zemin karesi dört ürün yeri sağlar. Örneğin 2×1 ünite sekiz ürün alır.

**18 Aralık 2026 kararı.** Satış ünitelerinin dört yuvası sabittir ve oyuncu ürün atamaz. Silah rafı dört silahı, demir standı dört demir parçayı, deri standı dört deri parçayı satar. Satış ünitesine dokunmak menü açmaz. Basılı tutup taşıma sürer. Her yuva kendi ürününün tüm kalite seviyelerini kabul eder.

Boş yerde silah rafı ürünün yarı saydam simgesini gösterir. Zırh standında boş yerde ahşap görünür. Üretimi tamamlanan ürün eşleşen boş yere doğrudan gider. Uygun yer yoksa ürün envanterine aktarılır. Eski kayıtlardaki ürünler kendi yerlerine taşınır. Fazla ürünler kasaya döner.

*Önceki karar:* Ünitenin yuvalarına oyuncu ürün atıyordu. Aynı ürün birden fazla yuvaya atanabiliyordu.

## Üretim tezgâhının dolması
Uygun sergileme yeri ve kasada boş alan yoksa üretim tamamlanır ve ürün tezgâhta kalır. Yalnız o tezgâhta bekleyen tüm işler iptal edilir ve ayrılan hammaddeler serbest kalır. Diğer tezgâhlardaki işler sıralarını korur. Ürün uygun bir yuvaya veya kasaya aktarılana kadar bu tezgâh yeni iş kabul etmez.

## Envanter ve iş önceliği
Oyuncu ürün envanterine dükkândaki fiziksel kasadan erişir. Kapasite sınırlıdır ve kasa büyütülebilir. Hammadde deposu ayrı, daha geniş ve yine sınırlıdır.

Satılan ürünün yedeği kasada varsa karakter devam eden işi bitirir, kasadan ürünü alıp boş yeri doldurur ve ardından bekleyen üretime geçer. Boştaysa hemen stok yeniler. Yedek yoksa simge silik kalır. İlk aşamada otomatik üretim emri verilmez.

## Fiyatlar ve tüccarlık
Başlangıçta fiyatları kasaba ekonomisi ve arz talep belirler. Oyuncu elle fiyat girmez. Tüccarlık XP’si satış ustalığını geliştirir ve zamanla yeni seçenekler açar. İleride üç fiyat seçeneği sunulur. Önerilen adlar ucuz, normal ve pahalıdır. Ekonomi formülü ve açılma koşulları daha sonra belirlenecek.

## Ustalık ve kalite
Her tamamlanan üretim iki ayrı ustalığa XP verir. Silah, zırh ve iksir ana dalları yavaş, bunlara bağlı alt dallar daha hızlı gelişir. Örneğin herhangi bir balta üretmek Silah ve Balta ustalıklarını ilerletir. Balta ustalığı tüm balta tiplerinde geçerlidir. Her model için ayrı XP tutulmaz.

Hammadde ve tezgâh kaliteye sabit katkı sağlar. Ustalık yükseldikçe daha yüksek kalite elde etme olasılığı artar. Ürün özellikleri malzeme, kalite, nadirlik, dayanıklılık ve satış fiyatıdır.

Yeni ürünler ustalık kazanarak, tarif satın alarak veya araştırma yaparak açılabilir. Her ürün için hangi yöntemin geçerli olacağı ayrıca belirlenir.

| Kalite | Renk |
|---|---|
| Kusurlu | Gri |
| Sıradan | Beyaz |
| Kaliteli | Yeşil |
| Üstün | Mavi |
| Usta işi | Mor |
| Efsanevi | Altın |

Sıradan kalitenin üzerine çıkmak uzun sürecek. Daha yüksek kalite elde etme olasılığı zaman içinde kademeli artacak.

## Zaman ve gün döngüsü
Eşya yerleştirme ve detaylı yönetim ekranları zamanı otomatik durdurur. Normal üretim ve satış menülerinde zaman akar.

Normal hızda bir oyun günü 6 dakika sürer. Gündüz 4 dakika, gece 2 dakikadır. Dükkân 24 saat açıktır. Gece bitince gün sayacı artar. Üretim, satışlar ve müşteri hareketleri gün geçişinde kesilmez. Oyuncu zamanı durdurabilir ve hızlandırabilir. İlk sürümde oyun kapalıyken her şey durur. Zorluk dengelidir. Yanlış kararların ekonomik sonuçları olur.

## Müşteriler ve itibar

Aşağıdakiler önceki tasarım fikirleridir. Güncel ziyaret sınırı, sınıf memnuniyeti ve geliş hızı için kural kitabının 07, 09 ve 10. bölümlerine bak.

- Gece daha az müşteri gelir. Gelenler arasında kahramanların ve satın alma niyeti daha güçlü müşterilerin payı yükselir.
- Müşteri sıklığını günün saati, kasaba nüfusu, dükkânın itibarı, satılan ürün çeşitliliği ve kasaba ekonomisi etkiler. Ürünlere olan talep ekonomik koşullara göre değişir.
- Her müşterinin mesleği, bütçesi, ihtiyaçları ve tercihleri vardır. Müşteri tipine ve bütçesine göre aynı ziyarette birden fazla ürün satın alabilir.
- Dükkânın itibarı her müşteri grubunda ayrı izlenir. Dükkânın zaman içinde sattığı ürünler, hangi grupların burayı daha sık tercih edeceğini etkiler.

## İleri aşamalar
- Mevsimler, gece ve gündüze özgü daha ayrıntılı müşteri davranışları, büyük olaylar ve kasaba yaşamı ileride geliştirilecek.
- Oyun kapalıyken de ilerleme sağlayan sistem ileride tasarlanacak.
- Satış görevlileri satın alma olasılığını ve satış miktarını bir miktar artırabilir.
- Başının üzerinde ünlem bulunan özel müşterilerle oyuncu karakteri konuşabilir ve özel seçeneklere erişebilir.
- Oyunun orta ve ileri aşamalarında çalışanlar eksilen ürünleri yeniden üreterek stokları otomatik tamamlayabilir. İlk sürüm tek kişilik işletmeye odaklanır.

## Kasaba ve uzun vadeli gelişim
Elflerin, cücelerin ve orkların yaşadığı, büyünün var olduğu bir dünyada amaç dükkânı süresiz yönetmek ve servet biriktirmektir.

- Ekonomi dinamiktir. Başlangıçta küçük miktarlarda alışveriş yapan oyuncu fiyat hareketlerinden az etkilenir.
- Oyuncu dükkâna uğrayan tüccarlardan hammadde alabilir veya kasabadaki üreticileri ziyaret edip tedarik anlaşmaları yapabilir.
- Zamanla çalışanlar işe alabilir, dükkânın yerleşimini kapsamlı biçimde değiştirebilir ve büyük bir üretim ve ticaret merkezi kurabilir.
- Kasabada kendi hammadde üretim tesislerini kurarak yerel ekonomiye katılabilir.
- Müşteriler arasından kahramanlar seçip ekibine katabilir. Onları donatıp kasabanın zindanına göndererek ganimet toplayabilir.

## Ekran ve platform
2D oyun, dikey telefon ekranının tamamını kaplar. Kamera yukarıdan eğimli bakar. Zemin geniş görünürken karakter yüzleri ve mobilyaların ön yüzleri de seçilir. Kenarlarda küçük simgeler yer alır. Paneller ihtiyaç duyulduğunda açılır.

Oyun tarayıcıda ve iOS uygulaması olarak çalışacak. Uzun vadeli hedef App Store’da ticari yayın.

## Görsel tarz ve yerleşim
F tarzı ve son dikey konseptteki kamera mesafesi, karakter ölçeği ve ekran yerleşimi onaylandı. Ayrıntılı el çizimi çevre içinde piksel sanatı karakterler ve ürünler kullanılır. Karakterler F örneğindeki vücut oranlarını korur ve ekranda biraz daha küçük görünür. Kamera sabittir. Yakınlaştırma, uzaklaştırma ve döndürme yoktur.

Başlangıç için önerilen ölçü 12 satır × 8 sütundur. Dükkânın tamamı ekrana sığar. 96 karelik yerleşim ızgarası normal oyun sırasında görünmez. Zemin sade ahşap döşemedir. Dekoratif görseller yalnızca duvarlarda bulunur. Zemine yerleştirilen her eşyanın oyun içinde bir işlevi vardır.

## Eşya taşıma
1. Uzun basınca eşya seçilir. Izgara açılır ve eşyanın üzerinde küçük döndürme, iptal (×) ve onay (✓) düğmeleri belirir.
2. Döndürme yalnızca yatay ve dikey yönler arasında geçiş yapar. Geçerli alanlar yeşil, geçersiz alanlar kırmızı görünür.
3. Yeşil bir konum seçilene kadar ✓ pasiftir. Konum veya yön değiştiğinde uygunluk tekrar kontrol edilir.
4. ✓ yeni konumu ve yönü kaydeder. × eşyayı önceki konumuna ve yönüne döndürür. Her ikisi de taşıma modunu kapatır ve ızgarayı gizler.

## Başlangıç eşyaları
| Eşya | Genişlik × derinlik | Kapasite |
|---|---|---|
| Demirci örsü | 2×2 | Aktif iş dahil 2 üretim |
| Silah sergileme ünitesi | 1×1 | 4 ürün |
| Ürün kasası | 1×1 | 12 ürün |
| Hammadde sandığı | 1×1 | 100 birim |

## Eşya geliştirmeleri
Örs, satış rafı, ürün kasası ve hammadde sandığı geliştikçe kapasiteleri artar ve görünümleri değişir. Üst seviyelerin kapasite değerleri daha sonra belirlenecek.

1. B seti — Rustik ahşap, kırmızı ve demir detaylar
2. A seti — Mavi ve altın işlemeler
3. C seti — Yeşil, bakır ve yaprak motifleri

## Ana karakter
Onaylanan referans B seçeneğinin yoğun kırçıllı kirli sakallı son çizimidir. Orta yaşlı dükkân sahibinin geriye taranmış koyu saçları, beyaz şakakları ve güler yüzü korunur. Kolları sıvalı zeytin yeşili gömlek, kahverengi deri askılar, kısa koyu önlük, kemer çantası ve kahverengi botlar giyer. Animasyonlarda aynı yüz, kıyafet ve vücut oranları kullanılır. Diğer çizimler müşteri veya kahraman adayı olarak saklanır.

## Görsel katmanlar
Boş dükkân arka planı, şeffaf mobilyalar, karakter animasyonları, müşteriler, ürün simgeleri, ışıklandırma ve arayüz ayrı hazırlanır. Başlangıç arka planı olarak B seçeneğinin açık meşe zeminli dikey sürümü onaylandı. Krem sıvalı duvarlar, koyu ahşap kirişler, iki kemerli pencere ve mavi sancak korunur.

## Açık kararlar
Prototipte yürüme emri aktif iş ve öncelikli stok yenilemesi bitince uygulanır.

İleride üretime yeni ayrıntılar, özel müşteri türleri ve ürünlere büyülü özellikler kazandıran özel hammaddeler eklenecek. Bu sistemlerin ayrıntıları henüz belirlenmedi.

## Prototip kararları
- Oyun genelinde ürünler sade, tür ve ölçü belirten adlar taşır. İlk örnekler Kısa Kılıç, Uzun Kılıç ve Çift Elli Kılıç.
- Her kılıç türü için oyun içi demir maliyetine ek olarak bir odun ayrılır. İptal edilen bekleyen işin iki kaynağı da geri gelir. Demir simgesi gri külçelerdir.
- İlk deneme için başlangıç değerleri 24 altın, 6 demir külçesi ve 3 odun. Başlangıç rafı dört silahı satar.
- Animasyon referansı V8. Elde taşıma ve kasada taşıma ayrı hareketlerdir. Hareketler çalışma anında rig.js ile hesaplanır. V8 atlası ve müşteri görselleri eklem parçalarının kaynağıdır.

### Karakter ekleme

Görsel bütünlüğü her değişiklikte koru. Yeni hareketli parçaların renkleri, ışığı, dokusu, kenar yumuşaklığı ve ayrıntı düzeyi karakterin özgün çizimiyle uyumlu olmalı. Özellikle yüz ve gözleri yakın planda ve oyun ölçeğinde karşılaştır.

[Ortak iskelet ve V8 hareket kuralları](ANIMATION.md) göz ve avuç maskelerini, yük pozlarını ve kabul testlerini içerir.

- Mevcut prototipte usta ve işçi aynı gövdeyi kullanır. Esnaf, Gezgin ve Kahraman eski tip adlarıdır. Hedef ırklar ve Goblin işçiler için kural kitabının 01 ve 12. bölümlerine bak.
- Yeni tip için rig.js içindeki skins listesine kaynak görsel, ölçüler, zemin, adım uzunluğu, boyun, omuz, dirsek, bilek, kalça, diz ve ayak bileği koordinatları ile parça maskelerini ekle. Görseli game.js yükleme listesine al. Gizli üst bacak rengini de ayarla.
- Rig.pose yürüyüş mesafesinden adım fazını, zamandan nefes ve eğilmeyi üretir. İki kemikli ters kinematik kol ve bacak uzunluklarını korur. Ürünler bileğe bağlanır. Darbe anı kıvılcım ve sesle ortaktır.
- node rig.test.cjs ile eklem uzunluklarını ve darbe pozunu doğrula.
- Aktardan alınan bitkisel hammaddenin Türkçe adı Şifalı Ot, deposunun adı Ot sepeti. İngilizcede Herb ve Herb Basket kullanılır.
- Ürün satış fiyatı sabit hammadde fiyatlarından türetilir. Tüccar indirimi veya alış fiyatı ürün değerini etkilemez.
- Oyun ilk açılışta cihazın dilini kullanır. Oyuncunun seçtiği dil kaydedilir ve önceliklidir.
- Kasabadaki işçi kiralama yerinin Türkçe adı Han, İngilizcesi Saloon.
- İşçiye dokununca işten çıkarma seçeneği açılır ve onay ister. Bekleyen maaş altının yettiği kadar ödenir, kalan borç silinir.
- Şifalı Ot iksir üretiminde kullanılacak. İksir tezgâhı tasarım aşamasında.

## Human erkek · İlk modüler model

Önce Human erkek deneniyor. Elf sonraki çalışmadır. Zırh tezgâhının kendi demir ve deri kasaları vardır. Yeni demir zırh rafı dört parçaya birer yer ayırır. Deneme tarifleri miğfer için 2 demir ve 8 sn, gövde için 5 demir ve 14 sn, bot için 3 demir ve 9 sn, eldiven için 2 demir ve 7 sn. Bunlar geçici denge değerleridir. Sınıf sistemi tamamlanana kadar dolu demir rafını hedefleyen müşteri deneme için metal giyebilen Human olarak oluşturulur. Diğer ırklar için metal görseller henüz yok.

Human erkeğin demir miğferinde ve ürün simgesinde tüy kullanılmaz.

## İnşa menüsü

Dükkânın sol altındaki çekiç simgesi üretim ve satış mobilyalarını açar. Zırh tezgâhı ve demir zırh standı ayrı ayrı dört odun gerektirir. Odun yerleşim onayında düşer. Tek zırh tezgâhı kurulabilir. Standın miğfer, gövde, bot ve eldiven yuvaları sabittir. Bir çift bot veya eldiven bir ürün sayılır. Eski özel raf dizilimleri 18 Aralık 2026 kararıyla sabit sıraya çevrilir.

## 2×2 zırh tezgâhı

Örs ve zırh tezgâhı ikişer kare genişlik ve derinliktedir. Demir ve deri ayrı bölmelerde tutulur. Deneme kapasiteleri 18 demir, 12 deri. Örste olduğu gibi tezgâhtaki miktar yalnızca doluluk çubuğuyla gösterilir, sayı yazılmaz. Usta veya işçi malzemeleri taşır. Gerekirse iki tezgâh arasında demir aktarır. İki hazır ürün yuvası dolunca tezgâh bekler. Önceki kayıtlar en yakın uygun yere genişler. Alan yoksa geçici küçük görünüm korunur.

Demir ve Deri sekmeleri dört tarif gösterir. Deri için deneme maliyetleri başlık 2, gövde 3, bot 2 ve eldiven 1 deridir. Silah tarifleri de dörtlü sayfalar kullanır. Tek sayfada sekme gizlidir.

Üretim menüleri hammadde çubuğunun hemen altında sabit açılır. Zırh malzemesi soldaki küçük resimli düğmelerle seçilir. 2×2 alana en fazla dört seçim sığar. Yalnızca etkin seçenekleri göster. Dört tarif aynı sırada kalır.

Deri zırh standı demir standıyla aynı askılı mankeni kullanır. Başlık, gövde, bot ve eldiven kendi yerlerinde görünür.

Standda yalnızca stoktaki parçalar mankenin ölçülerine göre çizilir. Boş yerlerde ahşap görünür. Ürün silüeti gösterilmez.

Meşaleler kapı köşesi hariç yan duvardaki ikinci dikmeye takılır. Yönlü renk geçişi nesne silüetine uygulanır. Alev çevresinde pus veya dinamik gölge çizilmez. Yakın yüzeyler hafifçe ısınır. Gündüz etki zayıflar.

Gece meşale yakınında zemin ve üzerindeki nesneler daha az karartılır. Tahta dokusu kendi rengini korur. Karartma alevle birlikte hafifçe değişir.

Yönlü renk katmanı yalnızca sabit eşyalara uygulanır. Karakterler ve taşıdıkları ürünler daima ana tuvale çizilir. Gece ışığını zemindeki kesintisiz karartma geçişinden alırlar.
