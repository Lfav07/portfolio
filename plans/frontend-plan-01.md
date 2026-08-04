# [DESIGN] Language Switching Feature

**Status** APPROVED
**Affects:** App.tsx, Header component, all section components, new context/hook files, new translation files, Icon component
**New dependencies:** none (React Context approach)

---

## Architecture

### Component Tree

```
<LanguageProvider>                          ← NEW: wraps entire app
  <App>
    <Header>
      <LanguageSwitcher>                    ← NEW: language toggle UI
        <FlagButton lang="pt-BR">          ← NEW: Brazil flag
        <FlagButton lang="en-US">          ← NEW: USA flag
      </LanguageSwitcher>
    </Header>
    <main>
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
    <footer />                             ← inline in App.tsx, consumes translations
  </App>
</LanguageProvider>
```

### File Structure

```
src/
├── contexts/
│   └── LanguageContext.tsx          ← NEW: Context + Provider
├── hooks/
│   └── useTranslation.ts           ← NEW: translation hook
├── locales/
│   ├── index.ts                    ← NEW: barrel export
│   ├── pt-BR.ts                    ← NEW: Portuguese translations
│   └── en-US.ts                    ← NEW: English translations
├── App.tsx                         ← MODIFIED: consume translations for footer
├── components/
│   ├── Header.tsx                  ← MODIFIED: add LanguageSwitcher
│   ├── LanguageSwitcher.tsx        ← NEW: flag buttons container
│   ├── FlagButton.tsx              ← NEW: individual flag button
│   └── Icon.tsx                    ← MODIFIED: add flag icons
├── sections/
│   ├── HeroSection.tsx             ← MODIFIED: consume translations
│   ├── SkillsSection.tsx           ← MODIFIED: consume translations
│   ├── ProjectsSection.tsx         ← MODIFIED: consume translations
│   └── ContactSection.tsx          ← MODIFIED: consume translations
└── data/
    ├── projects.ts                 ← MODIFIED: add EN translations
    └── skills.ts                   ← MODIFIED: add EN translations
```

---

## Contracts

### Types

```typescript
// src/contexts/LanguageContext.tsx
type Language = 'pt-BR' | 'en-US'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
}
```

### Translation Keys Shape

```typescript
// src/locales/pt-BR.ts and src/locales/en-US.ts
interface Translations {
  header: {
    brandLabel: string
    nav: {
      sobre: string
      skills: string
      projetos: string
      contato: string
    }
  }
  hero: {
    greeting: string
    subtitle: string
    description: string
    cta: string
  }
  skills: {
    eyebrow: string
    title: string
  }
  projects: {
    eyebrow: string
    title: string
    cardKicker: string
  }
  contact: {
    heading: string
    text: string
  }
  footer: {
    copyright: string
  }
}
```

### Hook Signature

```typescript
// src/hooks/useTranslation.ts
function useTranslation(): {
  t: Translations
  language: Language
  setLanguage: (lang: Language) => void
}
```

### Component Props

```typescript
// src/components/LanguageSwitcher.tsx
interface LanguageSwitcherProps {
  // no props — reads from context
}

// src/components/FlagButton.tsx
interface FlagButtonProps {
  lang: Language
  isActive: boolean
  onClick: () => void
  label: string
}

// src/components/Header.tsx
interface HeaderProps {
  // no props — reads from context internally
}
```

### Data Contracts (modified)

```typescript
// src/data/projects.ts
type Project = {
  name: string
  description: {
    'pt-BR': string
    'en-US': string
  }
  stack: string[]
  links: {
    label: string
    href: string
  }[]
}

// src/data/skills.ts
type SkillGroup = {
  title: {
    'pt-BR': string
    'en-US': string
  }
  items: string[]
}
```

---

## Data Flow

1. **LanguageProvider** (root level in `main.tsx`):
   - Reads initial language from `localStorage` (key: `'portfolio-lang'`), defaults to `'pt-BR'`
   - Stores current `language` in state
   - Exposes `setLanguage` that updates state + persists to `localStorage`
   - Sets `document.documentElement.lang` attribute on language change

2. **LanguageSwitcher** (in Header):
   - Calls `useTranslation()` to get `language` and `setLanguage`
   - Renders two `FlagButton` components
   - Passes `isActive`, `onClick`, and `label` props

3. **FlagButton** (in Header):
   - Receives props, renders `<button>` with flag SVG + accessible label
   - Calls `onClick` on click/keyboard interaction

4. **Section Components** (Hero, Skills, Projects, Contact):
   - Call `useTranslation()` to get `t` object
   - Render translated text from `t` keys
   - For data-driven content (projects, skills), pass `language` to data accessors

5. **App.tsx** (footer):
   - Call `useTranslation()` to get `t` object
   - Render translated footer copyright text from `t.footer.copyright`

6. **Data files** (projects.ts, skills.ts):
   - Export accessor functions that accept `language` parameter
   - Return translated content based on language key

---

## States and Edge Cases

### LanguageProvider States
- **Initial load**: Check `localStorage` → fallback to `'pt-BR'`
- **Invalid stored value**: Ignore and use default `'pt-BR'`
- **Language change**: Update state, persist to `localStorage`, update `document.documentElement.lang`

### LanguageSwitcher States
- **Active flag**: Visual indicator (opacity, border, scale) for current language
- **Hover state**: Subtle lift effect matching existing design system
- **Focus state**: Uses existing `:focus-visible` outline (accent color)

### Edge Cases
- **Hydration mismatch**: Not applicable (SPA, no SSR)
- **Rapid clicking**: No debounce needed — state updates are synchronous
- **Missing translation key**: Should never happen if types are followed; fallback to key string
- **Long text in EN**: English translations may be longer — ensure layout handles gracefully

---

## Alternatives Considered

### Option A: React Context + Custom Hook (CHOSEN)
**Pros:**
- Zero external dependencies
- Full control over implementation
- Lightweight bundle size
- Simple mental model for a portfolio site

**Cons:**
- No built-in pluralization, interpolation, or namespace features
- Manual implementation of features i18n libraries provide

**Rationale:** Portfolio is small (~4 sections, ~50 translatable strings). Custom solution avoids unnecessary complexity.

### Option B: react-i18next
**Pros:**
- Battle-tested, large community
- Built-in features: interpolation, pluralization, namespaces, lazy loading
- Plugin ecosystem

**Cons:**
- Adds ~15KB to bundle (gzipped ~6KB)
- More configuration overhead
- Overkill for a 2-language portfolio

**Rationale:** Not justified for this project size. Could be reconsidered if expanding to 5+ languages.

### Option C: URL-based routing (/pt/hero, /en/hero)
**Pros:**
- SEO-friendly (separate URLs per language)
- Shareable language-specific links

**Cons:**
- Requires react-router or similar
- Major restructuring of current hash-based navigation
- Overkill for portfolio (not SEO-critical for language variants)

**Rationale:** Current site uses hash navigation (#sobre, #skills). URL routing would break existing UX.

---

## Implementation Tickets

Ordered by dependency:

1. **TICKET-1**: Create translation type definitions and locale files
   - inputs: none (standalone)
   - outputs: `src/locales/pt-BR.ts`, `src/locales/en-US.ts`, `src/locales/index.ts`

2. **TICKET-2**: Create LanguageContext and Provider
   - inputs: TICKET-1 (Translation types)
   - outputs: `src/contexts/LanguageContext.tsx`

3. **TICKET-3**: Create useTranslation hook
   - inputs: TICKET-2 (LanguageContext)
   - outputs: `src/hooks/useTranslation.ts`

4. **TICKET-4**: Add flag icons to Icon component
   - inputs: none
   - outputs: modified `src/components/Icon.tsx`

5. **TICKET-5**: Create FlagButton component
   - inputs: TICKET-4 (Icon with flags)
   - outputs: `src/components/FlagButton.tsx`

6. **TICKET-6**: Create LanguageSwitcher component
   - inputs: TICKET-3 (useTranslation), TICKET-5 (FlagButton)
   - outputs: `src/components/LanguageSwitcher.tsx`

7. **TICKET-7**: Update Header component
   - inputs: TICKET-6 (LanguageSwitcher)
   - outputs: modified `src/components/Header.tsx`

8. **TICKET-8**: Wire LanguageProvider in main.tsx
   - inputs: TICKET-2 (LanguageProvider)
   - outputs: modified `src/main.tsx`

9. **TICKET-9**: Update HeroSection to consume translations
   - inputs: TICKET-3 (useTranslation)
   - outputs: modified `src/sections/HeroSection.tsx`

10. **TICKET-10**: Update SkillsSection to consume translations
    - inputs: TICKET-3 (useTranslation)
    - outputs: modified `src/sections/SkillsSection.tsx`, modified `src/data/skills.ts`

11. **TICKET-11**: Update ProjectsSection to consume translations
    - inputs: TICKET-3 (useTranslation)
    - outputs: modified `src/sections/ProjectsSection.tsx`, modified `src/data/projects.ts`

12. **TICKET-12**: Update ContactSection to consume translations
    - inputs: TICKET-3 (useTranslation)
    - outputs: modified `src/sections/ContactSection.tsx`

13. **TICKET-13**: Style LanguageSwitcher and FlagButton
    - inputs: TICKET-6 (LanguageSwitcher), TICKET-5 (FlagButton)
    - outputs: modified `src/App.css` (new CSS rules)

14. **TICKET-14**: Update App.tsx to consume translations for footer
    - inputs: TICKET-3 (useTranslation)
    - outputs: modified `src/App.tsx`

---

## Risks

- **Hardcoded text in components**: HeroSection, ContactSection have inline PT-BR text. Mitigation: Extract all strings to translation files, replace with `t.` references.

- **Data files need restructuring**: `projects.ts` and `skills.ts` export static PT-BR data. Mitigation: Add `language` parameter to accessor functions, return translated content.

- **Accessibility**: Flag buttons must have proper `aria-label` and keyboard support. Mitigation: Use `<button>` elements with `aria-label` describing the language, support Enter/Space keys.

- **Responsive layout**: LanguageSwitcher must fit in Header's grid on mobile. Mitigation: Place between nav and GitHub link, test at 560px and 880px breakpoints.

- **localStorage not available**: Some environments may block localStorage. Mitigation: Wrap localStorage access in try-catch, fallback to default language.

---

## Accessibility Considerations

- Flag buttons use `<button>` elements (not `<div>`) for keyboard accessibility
- Each flag has `aria-label="Mudar para inglês"` / `aria-label="Switch to Portuguese"`
- Active flag has `aria-pressed="true"` for screen readers
- `document.documentElement.lang` updates on language change
- Focus visible outline follows existing design system (`:focus-visible`)

---

## Responsiveness Considerations

- LanguageSwitcher sits in Header grid between nav and GitHub link
- On mobile (≤560px): GitHub text hides, flags remain visible
- Flags are compact (24x18px) to minimize space usage
- Tested at breakpoints: 1440px, 880px, 560px, 320px
