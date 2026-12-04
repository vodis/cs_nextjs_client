import type { Metadata } from 'next';

import UseCasesLayout from '@src/app/use-cases/layout';
import UseCasesPage from '@src/app/use-cases/page';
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
    '/use-cases',
    isLocaleSlug(locale) ? locale : DEFAULT_LOCALE,
  );
}

const LocalizedUseCasesPage: React.FC = () => {
  return (
    <UseCasesLayout>
      <UseCasesPage />
    </UseCasesLayout>
  );
};

export default LocalizedUseCasesPage;
