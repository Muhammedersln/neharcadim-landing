import type { Metadata } from 'next';
import { LegalPage, LegalSection } from '@/components/site/LegalPage';
import { APP_NAME, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Kullanım Koşulları',
  description: `${APP_NAME} kullanım koşulları.`,
};

export default function TermsPage() {
  return (
    <LegalPage title="Kullanım Koşulları" updated="10 Ağustos 2026">
      <p>
        Bu kullanım koşulları, {APP_NAME} mobil uygulamasını (&quot;Uygulama&quot;)
        kullanımınızı düzenler. Uygulamayı indirerek veya kullanarak bu koşulları
        kabul etmiş olursunuz.
      </p>

      <LegalSection title="1. Hizmetin tanımı">
        <p>
          {APP_NAME}, kişisel harcamalarınızı kaydetmenize, kategorilere
          ayırmanıza ve bütçe limitleri belirlemenize yardımcı olan ücretsiz bir
          gider takip uygulamasıdır. Uygulama olduğu gibi (&quot;as is&quot;)
          sunulur.
        </p>
      </LegalSection>

      <LegalSection title="2. Hesabınız">
        <p>
          Hesap oluşturduğunuzda doğru bilgi vermekten ve hesap kimlik
          bilgilerinizin gizliliğini korumaktan siz sorumlusunuz. Hesabınız
          üzerinden gerçekleşen tüm işlemlerden siz sorumlusunuz.
        </p>
      </LegalSection>

      <LegalSection title="3. Kabul edilebilir kullanım">
        <p>
          Uygulamayı yalnızca yasalara uygun, kişisel amaçlarla
          kullanacağınızı; sistemin işleyişine zarar vermeye veya yetkisiz
          erişim sağlamaya çalışmayacağınızı kabul edersiniz.
        </p>
      </LegalSection>

      <LegalSection title="4. Girdiğiniz veriler">
        <p>
          Uygulamaya girdiğiniz harcama ve bütçe bilgilerinin doğruluğundan siz
          sorumlusunuz. {APP_NAME}, girilen verilerin doğruluğunu garanti etmez
          ve finansal tavsiye niteliği taşımaz — yalnızca kayıt tutma ve
          bütçeleme aracıdır.
        </p>
      </LegalSection>

      <LegalSection title="5. Hesap silme">
        <p>
          Uygulama içinden dilediğiniz zaman hesabınızı ve tüm verilerinizi
          kalıcı olarak silebilirsiniz. Bu işlem geri alınamaz. Ayrıntılar için{' '}
          <a href="/gizlilik-politikasi" className="text-accent hover:underline">
            Gizlilik Politikası
          </a>
          &apos;na bakın.
        </p>
      </LegalSection>

      <LegalSection title="6. Sorumluluğun sınırlandırılması">
        <p>
          Uygulama, herhangi bir açık veya zımni garanti olmaksızın sunulur.
          {' '}{APP_NAME}, uygulamanın kullanımından doğabilecek doğrudan veya
          dolaylı zararlardan yasaların izin verdiği azami ölçüde sorumlu
          tutulamaz.
        </p>
      </LegalSection>

      <LegalSection title="7. Değişiklikler">
        <p>
          Bu koşulları zaman zaman güncelleyebiliriz. Değişiklikler bu sayfada
          yayınlandığı andan itibaren geçerli olur.
        </p>
      </LegalSection>

      <LegalSection title="8. İletişim">
        <p>
          Sorularınız için{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
            {CONTACT_EMAIL}
          </a>{' '}
          adresinden bize ulaşabilirsiniz.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
