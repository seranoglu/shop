# Ortak geliştirme

## Oyun kuralları

Her görevde öneri veya plan hazırlamadan önce [RULEBOOK.md](RULEBOOK.md) içindeki ilgili bölümleri oku. Uygulamayı ve PR’ı aynı kurallara göre kontrol et. Gökay’ın son açık kararı önceliklidir. Değişen kuralı aynı PR’da kural kitabına işle. Eski notlar veya prototip farklıysa farkı belirt. Karara bağlanmamış bir konuyu varsayımla kesinleştirme. PR açıklamasında etkilenen bölümleri ve doğrulamayı belirt.

## Araca özel talimat

Yalnızca ChatGPT / Codex görev başında [CODEX.md](CODEX.md) dosyasını da okur. Özel test sitesinin yönetimi Claude’un görev kapsamı dışındadır.

## İş akışı

1. Her görevde git fetch origin çalıştır. origin/main, açık PR'lar ve CHANGELOG.md üzerindeki son değişiklikleri incele. DESIGN.md içindeki tarihsel kararları güncel kodla karşılaştır.
2. Güncel origin/main üzerinden chatgpt/konu veya claude/konu dalı aç. Diğer dalın yayımlanmış değişikliklerini kontrol et. Aynı işlevde çakışma varsa PR'da belirt.
3. Kayıt anahtarlarını ve iki dil desteğini koru. node --check game.js ve node --check hand.js çalıştır. Dikey mobil ekranda açılışı, üretimi, satışları ve yeniden yükleme sonrası kayıtları dene.
4. CHANGELOG.md içine tarih, katkıyı yapan araç, değişiklik ve test sonucunu yaz. Karar değiştiyse DESIGN.md dosyasını güncelle.
5. Dalı gönderip main hedefine PR aç. Birleştirmeden önce main değişikliklerini al ve tekrar test et. Kullanıcının yayın izni kapsamında ilerle.
6. Her yeni basit veya geçici sesi ve yenilenmesi planlanan sesleri aynı değişiklikte [soundupg.md](soundupg.md) listesine kaydet. Ses yenilendiğinde kaydı silmeden güncelle.
7. Planlanan işleri [todo.md](todo.md) üzerinden takip et. İlgili iş tamamlandığında kutuyu işaretle ve PR bağlantısıyla Tamamlananlar bölümüne taşı.
