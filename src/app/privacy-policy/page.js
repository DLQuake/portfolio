import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
    const t = await getTranslations('PrivacyPolicyPage');
    return { title: t('title') };
}

export default async function PrivacyPolicyPage() {
    const t = await getTranslations('PrivacyPolicyPage');
    const email = process.env.NEXT_PUBLIC_EMAIL || 'dominiklewczynski@gmail.com';

    return (
        <section className="section">
            <div className="container content">
                <h1>{t('title')}</h1>
                <p>{t('intro')}</p>

                <h2>{t('adminTitle')}</h2>
                <p>{t('admin', { email })}</p>

                <h2>{t('dataTitle')}</h2>
                <p>{t('data')}</p>
                <p>{t('basis')}</p>

                <h2>{t('recipientsTitle')}</h2>
                <p>{t('recipients')}</p>
                <p>
                    {t('emailjsLinks')}{' '}
                    <a href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noreferrer">
                        EmailJS Privacy Policy
                    </a>
                    {' · '}
                    <a href="https://www.emailjs.com/legal/data-protection-agreement/" target="_blank" rel="noreferrer">
                        EmailJS Data Processing Agreement
                    </a>
                </p>

                <h2>{t('retentionTitle')}</h2>
                <p>{t('retention')}</p>

                <h2>{t('rightsTitle')}</h2>
                <p>{t('rights')}</p>

                <h2>{t('cookiesTitle')}</h2>
                <p>{t('cookies')}</p>

                <p><small>{t('updated')}</small></p>
            </div>
        </section>
    );
}