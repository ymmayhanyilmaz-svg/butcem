# Bütçem

Telefonda çalışan kişisel bütçe uygulaması. Türkçe.

**Uygulamayı aç:** https://ymmayhanyilmaz-svg.github.io/butcem/

## Neler yapar

- Gelir ve gider kaydı; kategori, not, tarih, döviz ve kredi kartı ile
- Tekrarlayan ödemeler (kira, fatura, abonelik, maaş) ve aylık hatırlatma
- Birikim hedefleri ve aylık ayırılması gereken tutar
- Kategori bazlı aylık bütçe limitleri
- Rapor: harcama dağılımı, aylık trend, harcama hızı, günlere göre harcama; WhatsApp'ta paylaşma, HTML ve CSV indirme
- Kredi kartları: borç, ekstre, son ödeme günü, asgari ödeme, taksitler
- Krediler: ödeme planı (KKDF ve BSMV dahil), kalan borç, faiz maliyeti
- Kişisel borç ve alacaklar
- Döviz ve altın varlıkları; kâr/zarar
- Yedek alma ve başka telefona yükleme

## Telefona kurma

- **iPhone (Safari):** linki açın → Paylaş → **Ana Ekrana Ekle**
- **Android (Chrome):** linki açın → ⋮ menüsü → **Uygulamayı yükle** veya **Ana ekrana ekle**

Kurulduktan sonra internet olmadan da açılır.

## Veriler nerede?

Bütün veriler yalnızca kullanan kişinin telefonunda, tarayıcının yerel deposunda saklanır. Hiçbir sunucuya gönderilmez; bu depoda kimsenin verisi yoktur. Telefon değiştirirken **Plan → Verileriniz → Yedeği indir** ile yedek alıp yeni telefonda yükleyin.

Döviz kurları internetten çekilmez; uygulamada **Hesaplar → Güncel kurlar** bölümüne elle girilir.

## Dosyalar

- `index.html`: uygulamanın tamamı (HTML, CSS, JavaScript tek dosyada)
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: telefona kurulabilmesi ve internetsiz çalışması için
