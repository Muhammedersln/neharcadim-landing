import type { Metadata } from 'next';
import { LegalPage, LegalSection } from '@/components/site/LegalPage';
import { APP_NAME, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description: `${APP_NAME} gizlilik politikası — hangi verileri topluyoruz, nasıl saklıyoruz ve haklarınız nelerdir.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Gizlilik Politikası" updated="21 Aralık 2026">
      <p>
        Bu gizlilik politikası, {APP_NAME} mobil uygulamasını (&quot;Uygulama&quot;)
        kullanırken hangi verilerin toplandığını, nasıl saklandığını ve haklarınızın
        neler olduğunu açıklar. {APP_NAME}, gelir, gider, borç ve varlıklarınızı takip
        etmenize yardımcı olan kişisel finans uygulamasıdır.
      </p>

      <LegalSection title="1. Topladığımız veriler">
        <p>Uygulamayı kullanırken aşağıdaki veriler işlenir:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Hesap bilgisi:</strong> Hesap oluşturduğunuzda e-posta
            adresiniz, kimlik doğrulama sağlayıcımız (Firebase Authentication)
            tarafından saklanır. Şifrenizi biz görmeyiz veya saklamayız.
          </li>
          <li>
            <strong>Finansal kayıtlar:</strong> Girdiğiniz gelir, gider ve
            transferler (tutar, kategori, hesap, tarih, not, etiket, taksit),
            tekrarlayan işlemler, hesaplarınız ve bakiyeleri, kredi kartı
            bilgileri (limit, kesim ve son ödeme günü; kart numarası
            istenmez), krediler ve kişisel borç/alacaklar, varlıklarınız
            (döviz, altın, kripto, hisse, fon, gayrimenkul, araç vb. miktar ve
            maliyetleri), günlük net varlık özetleri, birikim hedefleri,
            harcama limitleri ve kategori ayarları.
          </li>
          <li>
            <strong>Fiş fotoğrafları:</strong> Bir işleme fiş fotoğrafı
            eklemek isterseniz, izninizle kamera veya fotoğraf arşivinize
            erişilir. Fotoğraflar yalnızca cihazınızda saklanır, sunucularımıza
            yüklenmez.
          </li>
          <li>
            <strong>Face ID:</strong> Uygulama kilidini açarsanız kimlik
            doğrulaması tamamen iOS tarafından yapılır; yüz veya parmak izi
            verisi uygulamaya ya da bize hiçbir zaman ulaşmaz.
          </li>
        </ul>
        <p>
          Konumunuza, kişi listenize veya mikrofonunuza erişmiyoruz ve
          reklam/analitik amaçlı hiçbir üçüncü taraf takip yazılımı
          kullanmıyoruz.
        </p>
      </LegalSection>

      <LegalSection title="2. Verileriniz nerede ve nasıl saklanır">
        <p>
          Kayıtlarınız önce cihazınıza yazılır, internet bağlantısı olduğunda
          Google Firebase (Firestore) altyapısında yalnızca sizin
          erişebileceğiniz bir alana yedeklenir. Sunucu tarafı güvenlik
          kuralları, her kullanıcının yalnızca kendi verisini okuyup
          yazabilmesini teknik olarak garanti eder.
        </p>
        <p>
          Uygulama kilidi ve &quot;tutarları gizle&quot; tercihleri yalnızca
          cihazınızda tutulur. &quot;İşlemleri dışa aktar&quot; özelliğiyle
          oluşturulan dosya cihazınızda hazırlanır ve yalnızca sizin
          seçtiğiniz yere paylaşılır.
        </p>
      </LegalSection>

      <LegalSection title="3. Bildirimler">
        <p>
          Ödeme günü, limit aşımı, günlük hatırlatma ve gece özeti
          bildirimleri tamamen cihazınız üzerinde, yerel olarak planlanır.
          Bildirim göndermek için herhangi bir üçüncü taraf push-bildirim/takip
          servisi kullanılmaz.
        </p>
      </LegalSection>

      <LegalSection title="4. Verilerin üçüncü taraflarla paylaşımı">
        <p>
          Verilerinizi satmıyoruz veya pazarlama amacıyla paylaşmıyoruz.
          Uygulama, altyapı sağlayıcısı olarak Google Firebase (kimlik
          doğrulama ve veritabanı) kullanır; bu, verilerin işlenmesini mümkün
          kılan teknik bir alt yüklenicidir, pazarlama ortağı değildir.
        </p>
        <p>
          Döviz, altın ve kripto para fiyatları herkese açık fiyat
          servislerinden (finans.truncgil.com ve CoinGecko) indirilir. Bu
          istekler herkes için aynı genel fiyat listesini ister; hangi
          varlıklara ne kadar sahip olduğunuz veya başka bir kişisel bilginiz
          bu servislere gönderilmez. Servisler, her internet isteğinde olduğu
          gibi cihazınızın IP adresini görebilir.
        </p>
      </LegalSection>

      <LegalSection title="5. Hesabınızı ve verilerinizi silme">
        <p>
          Uygulama içinden, Ayarlar ekranından tek işlemle hesabınızı
          silebilirsiniz. Hesap silme işlemi; tüm işlemlerinizi, hesaplarınızı,
          borç ve varlık kayıtlarınızı, hedeflerinizi, limitlerinizi, kategori
          ayarlarınızı ve hesap profilinizi kalıcı olarak ve geri döndürülemez
          şekilde siler; cihazdaki fiş fotoğrafları da silinir. Bu işlem için güvenlik
          amacıyla şifrenizle yeniden doğrulama istenir.
        </p>
      </LegalSection>

      <LegalSection title="6. Çocukların gizliliği">
        <p>
          {APP_NAME}, çocuklara yönelik bir uygulama değildir ve bilerek 13
          yaşın altındaki kullanıcılardan veri toplamaz.
        </p>
      </LegalSection>

      <LegalSection title="7. Bu politikadaki değişiklikler">
        <p>
          Bu politikayı zaman zaman güncelleyebiliriz. Önemli değişiklikler bu
          sayfada yayınlanır ve sayfanın üst kısmındaki &quot;son güncelleme&quot;
          tarihi buna göre değişir.
        </p>
      </LegalSection>

      <LegalSection title="8. İletişim">
        <p>
          Gizlilikle ilgili sorularınız için bize{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
            {CONTACT_EMAIL}
          </a>{' '}
          adresinden ulaşabilirsiniz.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
