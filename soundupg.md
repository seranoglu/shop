# Yenilenecek sesler

Oyuna eklenen basit veya geçici sesleri burada takip ediyoruz. Her sesin hangi olayda çaldığını, mevcut kaynağını ve daha gerçekçi bir sürüm için neyi değiştireceğimizi kaydediyoruz.

| Ses | Durum | Mevcut kaynak | Hedef ve kontrol |
| --- | --- | --- | --- |
| Satışta altın kazanma | Yenilenecek | [sale.js](sale.js) içinde `coins` ve `sound` ile üretilen iki kısa metalik çarpma | Birkaç madeni paranın birbirine değdiği doğal kayıtlar dene. Altın tutarı görünürken çalsın. Aynı işlemde iki ürün satılsa da efekt bir kez tetiklensin. |
| Örse çekiç vurma | Aday | Kazma-8 kaydından düzenlenen [anvil.mp3](assets/anvil.mp3), [game.js](game.js) içinde `hitAnvil` | Gerçek örs kayıtlarını mevcut sesle karşılaştır. Tok vuruşu, kısa çınlamayı ve kıvılcımla eşzamanlılığı koru. |

## Listeyi güncelleme

- Yeni bir basit ses eklerken aynı değişiklikte tabloya bir satır ekle. Değişimi kesinleşmeyen sesleri **Aday** olarak işaretle.
- Yeni kayıt seçildiğinde kaynağını ve varsa lisans bilgisini yaz. Oyun içinde ses seviyesini, zamanlamayı ve sık tekrarda nasıl duyulduğunu kontrol et.
- Yenilenen satırı silme. Durumu **Tamamlandı** yapıp tarihi, yeni dosyayı ve ilgili commit veya PR bağlantısını ekle.
