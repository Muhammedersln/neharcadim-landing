import type { Metadata } from 'next';
import { LegalPage, LegalSection } from '@/components/site/LegalPage';
import { APP_NAME, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description: `${APP_NAME} gizlilik politikası — hangi verileri topluyoruz, nasıl saklıyoruz ve haklarınız nelerdir.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Gizlilik Politikası" updated="10 Ağustos 2026">
      <p>
        Bu gizlilik politikası, {APP_NAME} mobil uygulamasını (&quot;Uygulama&quot;)
        kullanırken hangi verilerin toplandığını, nasıl saklandığını ve haklarınızın
        neler olduğunu açıklar. {APP_NAME}, kişisel harcamalarınızı takip etmenize
        yardımcı olan bir bütçe/gider takip uygulamasıdır.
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
            <strong>Harcama kayıtları:</strong> Girdiğiniz her harcama için tutar,
            kategori, ödeme yöntemi (kredi/banka/nakit), tarih ve varsa eklediğiniz
            not.
          </li>
          <li>
            <strong>Bütçe ayarları:</strong> Tanımladığınız kategori ve harcama
            limitleri.
          </li>
        </ul>
        <p>
          Konum, kişi listesi, kamera/mikrofon gibi verilere erişmiyoruz ve
          reklam/analitik amaçlı hiçbir üçüncü taraf takip yazılımı
          kullanmıyoruz.
        </p>
      </LegalSection>

      <LegalSection title="2. Verileriniz nerede ve nasıl saklanır">
        <p>
          Hesabınızla giriş yaptığınızda verileriniz Google Firebase (Firestore)
          altyapısında, yalnızca sizin erişebileceğiniz bir alanda saklanır.
          Sunucu tarafı güvenlik kuralları, her kullanıcının yalnızca kendi
          verisini okuyup yazabilmesini teknik olarak garanti eder — başka bir
          kullanıcı hesabınızın verisine erişemez.
        </p>
        <p>
          Giriş yapmadan (misafir modunda) kullanırsanız, tüm veriler yalnızca
          cihazınızda saklanır ve bizimle ya da başka bir sunucuyla
          paylaşılmaz.
        </p>
      </LegalSection>

      <LegalSection title="3. Bildirimler">
        <p>
          Günlük hatırlatma, gece özeti ve limit aşımı bildirimleri tamamen
          cihazınız üzerinde, yerel olarak planlanır. Bildirim göndermek için
          herhangi bir üçüncü taraf push-bildirim/takip servisi kullanılmaz.
        </p>
      </LegalSection>

      <LegalSection title="4. Verilerin üçüncü taraflarla paylaşımı">
        <p>
          Verilerinizi satmıyoruz veya pazarlama amacıyla paylaşmıyoruz.
          Uygulama, altyapı sağlayıcısı olarak yalnızca Google Firebase
          (kimlik doğrulama ve veritabanı) kullanır; bu, verilerin
          işlenmesini mümkün kılan teknik bir alt yüklenicidir, pazarlama
          ortağı değildir.
        </p>
      </LegalSection>

      <LegalSection title="5. Hesabınızı ve verilerinizi silme">
        <p>
          Uygulama içinden, Ayarlar ekranından tek işlemle hesabınızı
          silebilirsiniz. Hesap silme işlemi; tüm harcama kayıtlarınızı, bütçe
          limitlerinizi, kategori ayarlarınızı ve hesap profilinizi kalıcı
          olarak ve geri döndürülemez şekilde siler. Bu işlem için güvenlik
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
