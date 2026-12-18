# Shop karakter animasyonları

V8 hareketlerini referans alan bu uygulama, mevcut görsellerden kesilen parçaları oyun çalışırken hareket ettirir. V8 videosunun kaynak kodu elimizde yok. Yeni hareketlerin kabul ölçütleri aşağıda.

## Ortak model

Mevcut prototipte usta ve işçi aynı gövdeyi kullanır. Esnaf, Gezgin ve Kahraman kendi ölçüleriyle aynı çözücüye bağlanır. Yön, tüm poz hesaplandıktan sonra yatay yansıtmayla uygulanır.

- Gövdenin merkezi pelvis. Boyun kökü gövdeyi izler. Boyun açısı başın konumunu, baş açısı yüzün dönüşünü belirler. Gözler başın yerel koordinatlarında hedefe kayar.
- İki kolun her birinde omuz, dirsek, bilek ve ayrı dönen el bulunur. İki kemikli ters kinematik (IK) kemik uzunluklarını korur. Tek ürün taşırken boş kol salınır. İki ürün ayrı ellere bağlanır. Kasa iki kolu aşağıda tutar. Parmaklar ayrı hareket etmez.
- Her bacak kalça, diz ve ayak bileğiyle çözülür. Bot üstü baldırı izler. Taban önce topuğun, sonra ayak ucunun etrafında döner. Ayak hedefi hesaplandıktan sonra diz çözülür.
- Koordinatlar kaynak görsel pikseli, açılar radyan, süreler oyun saniyesidir. Yürüyüş fazı gidilen mesafe bölü adım çevrim uzunluğudur. Çalışma ve nefes zamana bağlıdır.

## Korunacak hareketler

| Referans | Davranış | Kontrol |
| --- | --- | --- |
| V3 | Karşılıklı kol salınımı ve örs darbesi | Çekiç, kıvılcım ve ses aynı çevrimde 0,69 saniyeyi kullanır. |
| V4 | Başlangıçta hızlanma, hedefte yavaşlama ve gövde ataleti | Rig.travel kalan yolu aşmaz. Rig.advance sönümlü yayla gövdeyi duruşa döndürür. Hareket durumu WeakMap içinde kalır. |
| V5 | Topuk teması, tam basış, itiş ve havada ilerleme | Basan temas noktası sabit kalır. Botu baldırla tek parça döndürme. |
| V6 | Boyun ve gözler | Usta örse veya taşıdığı yüke, müşteri rafı incelerken öne ve aşağı bakar. |
| V7 | İkinci el ve kılıç üretimi | Örste ana dalın özgün 32 karelik döngüsü kullanılır. Dört aşama ilerleme simgesinin altındaki işaretlerde görünür. Son bölümde simge parlar. |
| V8 | Taşıma | Tek ürün, iki ürün ve kasa pozlarında el hedefleri ve gövde eğimi ayrıdır. Ürün açısı elden alınır. |

## Yeni karakter ve test

1. rig.js içindeki skins listesine kaynak ölçüsünü, merkez ve zemini, adım uzunluğunu, topuk ve uç mesafelerini, eklem koordinatlarını, göz merkezlerini, göz ve avuç yarıçaplarını ve kesim maskelerini ekle. Gizli bacak ve bilek renklerini karaktere göre ayarla.
2. game.js görsel yüklemesini ve karakter eşlemesini güncelle. Her iki yönde yakın ve uzak kolun sırasını incele. Ürün kavraması hand.js içindedir.
3. node --check game.js, node --check hand.js, node --check rig.js ve node rig.test.cjs çalıştır. Testler kemik boylarını, temas ve kaymayı, bakış yönünü, yükleri, darbe pozunu, üretim aşamalarını ve farklı zaman adımlarını denetler.
4. Dikey ekranda üretim, teslimat, satış ve kayıt yüklemeyi dene. Yakın planda iki yönde bot birleşimini, gözleri, tutuşu ve çekiç temasını izle. Sayısal testler görsel kusurları yakalamayabilir.

## Örs ve satış

Burada prototipin mevcut çizim davranışı anlatılır. [Kural kitabının](RULEBOOK.md) 07. bölümüne göre yeni müşteri sisteminde iki silah satın alınamaz. İki elde taşıma pozu, bu alışverişe izin vermez. Hedef animasyonda ekipman kaldırıldıktan sonra kuşanılır.


- Örs için assets/1.webp içindeki 64–95 numaralı kareler, saniyede 32 kare ve 0,34 ölçek korunur. game.js içindeki actor bu hareketi doğrudan çizer. İki yönde de workPoint konumuna göre yatay uzaklık 46, düşey uzaklık 34 birimdir.
- Satış tek seferde hesaba geçer. Müşterinin receipt alanı ürün kimliklerini, tutarı ve oyun zamanını tutar. Kayıt yüklenirken ödeme ve ses tekrarlanmaz.
- Gösterim 1,25 oyun saniyesi sürer. Müşteri ilk silahı tek elle kaldırır. İkinci silah diğer elindedir. Zırhı iki elle kaldırır ve taşır. Çıkarken kol pozu korunur. Satışsız çıkışta efekt üretilmez.
- node sale.test.cjs komutuyla satış, kaldırma, kayıt yükleme ve çıkış davranışlarını denetle.

## Müşteri yürüyüşleri

Her gövdenin gait.center değeri kaynak görseldeki kalça merkezidir. Omuz genişliği, kalça eklemi uzaklığı (hipOffset) ve hareketsiz ayak açıklığının yarısı (stance) bu merkezi kaydırmaz. lift adım yüksekliğini, bend ve bounce diz bükülmesini etkileyen gövde alçalmasını, pace ise hareket hızını ayarlar. Yeni tipte bu değerleri yük taşırken ve boş yürürken denetle.

Müşterilerde stride bir çift adımın oyun içi mesafesidir. Dwarf 34, Elf 51, Human (eski Knight görseli) 53 birim yürür. landing ve push radyan cinsinden topuk teması ve itiş açılarıdır. Müşteri tabanı adım çevriminin %7,5–40,5 aralığında düz basar. Ustanın zamanlaması ayrıdır.

## Bakış ve göz kırpma

Her göz için merkez, yatay ve düşey yarıçaplar ve yanaktan örnek alınacak nokta tanımlanır. eyeTexture gözün içindeki özgün pikselleri bakış yönüne göre kaydırır. Kırpma sırasında kapak için karakterin kendi ten dokusu kullanılır. Yeni karakterlerde göz açık, yarı kapalı ve kapalı durumları hem yakın planda hem oyun ölçeğinde kontrol et. rig.js dosyasındaki track içindeki hareket hesabı oyun zamanını izler. Gözler önce hedefe yönelir, ardından boyun ve baş döner. Her karakterin kırpma zamanı ayrıdır. Duraklatma sırasında ilerlemez.

Yürüyüşte sıradaki yol noktası, rafta dolu yuvalar, satış gösteriminde satın alınan ürün izlenir. Örsün özgün 32 karesindeki bakış korunur.

Ustanın boyun hedef katsayısı 0,32, baş hedef katsayısı 0,47, nefes katkısı 0,022 ve yürüyüş salınımı 0,034’tür. Özgün yüz dokusu ve gecikmeli baş takibi korunur. Yalnızca ustada göz hareketi 1,22 çarpanıyla belirginleştirilir. Aynı görseli kullanan işçi bu ayarı almaz.

## Human erkek · Plaka denemesi

Kumaş temel görseli assets/human.webp, plaka görseli assets/54d9.webp. Aynı iskelette miğfer (1), gövde (2), bot (4) ve eldiven (8) birlikte 16 görünüm verir. İki el ile ilgili silah pozları ayrı kalır. Diz birleşiminde kesintisiz arka katmanı ve dirsek bağlantılarını yürüyüşte denetle. Demir parçalar 1,25 saniyelik satış gösteriminden sonra Human üzerinde görünür. Ayarlar içindeki deneme ekranı stoku ve kaydı değiştirmez.

Örs ve 2×2 zırh tezgâhı aynı 64–95 karelerini, ölçeği ve darbe fazını kullanır. Her iki tezgâhta da çekiç sesi ve kıvılcım vuruşla eşleşir.
