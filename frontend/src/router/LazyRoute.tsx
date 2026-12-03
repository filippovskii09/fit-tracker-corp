import { Suspense, type ComponentType } from 'react';

import { Seo } from '@components';
import { useLocale } from '@locales';
import { SEO, ukrainianSeo } from './constant';

export const LazyRoute = ({
  component: Component,
  title,
  description,
  path,
  noIndex,
  seo,
}: {
  component: ComponentType;
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  seo?: keyof typeof SEO;
}) => {
  const { locale } = useLocale();
  const metadata = seo
    ? (locale === 'uk' ? ukrainianSeo : SEO)[seo]
    : undefined;

  return (
    <>
      <Seo
        title={metadata?.title ?? title}
        description={metadata?.description ?? description}
        path={path}
        noIndex={noIndex}
      />
      <Suspense fallback={<div />}>
        <Component />
      </Suspense>
    </>
  );
};
