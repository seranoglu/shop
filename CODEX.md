# Shop test sitesi · Yalnızca ChatGPT / Codex

Bu iş akışını yalnızca ChatGPT / Codex uygular. Claude’un test sitesini güncelleme, yayınlama veya doğrulama görevi yoktur.

## Mevcut özel site

- [Shop · Atölye Testi](https://shop-atolye-test.tarthornbill32.chatgpt.site)
- ChatGPT Sites proje kimliği `appgprj_6b2432f4ccfc81919c356f20876a14ad`
- Erişim yalnızca Gökay’a ait. Mevcut projeyi ve adresi koru. Gökay iPhone ana ekranındaki kısayolu kullanıyor.

## Test bakiyesi

Her test yüklemesinde, GitHub dosyalarını aktardıktan sonra yalnızca özel sitedeki yeni oyun başlangıç bakiyesini 100 altın yap. İlk açılış ve Yeni oyun için 100 altını doğrula. Mevcut kayıtların bakiyesini ve ana sürümün başlangıç değerini değiştirme. Test sitesinde güncel betiğin yüklenmesi için sürüm parametresini yenile.

## Oyun değişikliğini test ettirme

1. [Ortak kuralları](AGENTS.md) uygula. GitHub’da test edilecek dalın veya PR’ın son commit’ini doğrula. Gökay bir Claude PR’ını test etmek isterse siteye yüklemeyi ChatGPT / Codex üstlenir.
2. Teknik testleri çalıştır. Yalnızca belge değiştiyse siteyi güncelleme.
3. ChatGPT Sites üzerinden mevcut proje kimliğini ve yalnızca sahibine açık olduğunu doğrula. Seçilen commit’teki oyun dosyalarını ve varlıkları sitenin `dist/` dizinine aktar. Siteye özgü yapılandırmayı ve kayıt anahtarlarını koru. Gizli erişim bilgilerini GitHub’a yazma.
4. Aynı özel siteyi güncelle. Yayının başarılı olduğunu ve adresin değişmediğini doğrula. Doğrulama başarısızsa engeli bildir. Siteyi herkese açma.
5. Başarıdan sonra Gökay’a “Teste yükledim” de. Bağlantıyı ve kontrol edilecek noktaları kısaca paylaş. Video, sunum veya ayrı HTML dosyasını Gökay istediğinde hazırla.
6. Gökay oynayarak kontrol eder. Düzeltme isterse aynı dalı ve siteyi güncelle. Teste yükleme, birleştirme onayı sayılmaz. Gökay onayladığında ilgili PR’ı `main` ile birleştir ve sonucu doğrula.
