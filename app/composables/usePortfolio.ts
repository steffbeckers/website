export function usePortfolio() {
  const { t, locale } = useI18n()
  const localePath = useLocalePath()
  const cv = computed(() => '/downloads/CV_Steff_Beckers_' + locale.value.toUpperCase() + '.pdf')
  const sections = computed(() => [
    ...['experience', 'projects', 'electricity'].map(id => ({
      id, name: t(id), href: localePath('/') + '#' + id,
    })),
    { id: 'blog', name: t('blog'), href: localePath('/blog') },
  ])
  return { sections, cv }
}
