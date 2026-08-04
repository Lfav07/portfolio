import { useTranslation } from '../hooks/useTranslation'
import { FlagButton } from './FlagButton'

export function LanguageSwitcher() {
  const { language, setLanguage } = useTranslation()

  return (
    <div className="language-switcher" role="group" aria-label="Selecionar idioma">
      <FlagButton
        lang="pt-BR"
        isActive={language === 'pt-BR'}
        onClick={() => setLanguage('pt-BR')}
        label="Mudar para português"
      />
      <FlagButton
        lang="en-US"
        isActive={language === 'en-US'}
        onClick={() => setLanguage('en-US')}
        label="Mudar para inglês"
      />
    </div>
  )
}
