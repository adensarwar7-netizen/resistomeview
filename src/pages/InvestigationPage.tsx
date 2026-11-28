import { PageHeader } from '../components/Logo'
import { InvestigationStudio } from '../components/InvestigationStudio'
import { useLanguage } from '../i18n/LanguageContext'

export function InvestigationPage() {
  const { s } = useLanguage()
  return (
    <div className="animate-page-in">
      <PageHeader
        eyebrow={s.investigation.eyebrow}
        title={s.investigation.title}
        description={s.investigation.intro}
      />
      <InvestigationStudio />
    </div>
  )
}
