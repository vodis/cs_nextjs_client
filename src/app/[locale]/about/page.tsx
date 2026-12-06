import type { Metadata } from 'next';

import AboutLayout from '@src/app/about/layout';
import AboutPage from '@src/app/about/page';
import {
  DEFAULT_LOCALE,
  isLocaleSlug,
  type LocaleSlug,
} from '@src/i18n/locales';
import { buildLocalizedMetadata } from '@src/i18n/routes';

interface ILocalizedPageProps {
  params: Promise<{
    locale: LocaleSlug;
  }>;
}

export async function generateMetadata({
  params,
}: ILocalizedPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildLocalizedMetadata(
    '/about',
    isLocaleSlug(locale) ? locale : DEFAULT_LOCALE,
  );
}

const LocalizedAboutPage: React.FC = () => {
  return (
    <AboutLayout>
      <AboutPage />
    </AboutLayout>
  );
};

export default LocalizedAboutPage;
