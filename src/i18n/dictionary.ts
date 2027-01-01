import type { Language, TranslationDictionary } from './types';

export const dictionary: Record<Language, TranslationDictionary> = {
  en: {
    brand: {
      name: 'CV Builder',
      tagline: 'Honest CVs for any country',
    },
    nav: {
      features: 'Features',
      formats: 'Formats',
      pricing: 'Pricing',
      faq: 'FAQ',
      androidApp: 'Android App',
      login: 'Log in',
      useOnWeb: 'Use it on the web',
      adminDemo: 'Admin',
      toggleTheme: 'Toggle theme',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      languageLabel: 'Language',
    },
    hero: {
      badge: 'Honest AI · Evidence Vault · 6 Regional Formats',
      title: 'One profile. Every CV format.',
      subtitle:
        'Enter your details once. We adapt the format for US, UK, German, Europass, Academic, or Technical applications, and check for mistakes before you apply.',
      primaryCta: 'Use it on the web',
      secondaryCta: 'Get the Android app',
      trustNote: 'Free to build and preview. 30-day pass is 1,000 XAF. It never auto-renews.',
      profileCardLabel: 'Your Profile & Evidence Vault',
      vaultBadge: 'Verified fact',
      assembledCvLabel: 'Assembled CV Preview',
      sampleName: 'Ambe Tamukum',
      sampleRole: 'Frontend Developer',
      sampleLocation: 'Douala, Cameroon',
      sampleFact1: 'Built property portal used by active users',
      sampleFact2: 'Cut page load time with Next.js',
      sampleSkills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    formatSwitcher: {
      eyebrow: 'Regional Conventions',
      title: 'Switch formats without retyping',
      subtitle:
        'Conventions vary by country and role. Pick a target format and watch the same verified profile adapt its layout, paper size, and personal details.',
      regions: {
        us: {
          label: 'US',
          paper: 'Letter paper',
          photoRule: 'No photo',
          dobRule: 'No date of birth',
          lengthRule: '1 page focus',
          summary:
            'US resumes omit photos, age, and marital status to support fair screening. Action-first bullets lead with measurable outcomes.',
          highlightSectionTitle: 'Selected Experience',
          highlightItems: [
            'Frontend Developer · Property Portal: Cut load time by 40% for 500+ active users.',
            'Led 3 interns in a 6-week sprint using Next.js and TypeScript.',
          ],
          extraHeaderNote: 'Douala · Remote · portfolio.dev · No photo / No DOB',
        },
        uk: {
          label: 'UK',
          paper: 'A4 paper',
          photoRule: 'No photo',
          dobRule: 'No date of birth',
          lengthRule: '2 pages max',
          summary:
            'UK CVs use A4 paper and open with a concise personal profile. Honours classification and GPA are kept in separate fields so they are never confused.',
          highlightSectionTitle: 'Personal Profile & Education',
          highlightItems: [
            'BSc Computer Science: Second Class Honours (Upper Division), 2:1.',
            'Frontend Developer with 2 years shipping accessible React & Next.js apps.',
          ],
          extraHeaderNote: 'A4 · Personal Statement · Separate Classification & GPA',
        },
        german: {
          label: 'German',
          paper: 'A4 paper',
          photoRule: 'Photo optional',
          dobRule: 'DOB & city optional',
          lengthRule: 'Tabular Lebenslauf',
          summary:
            'German Lebenslauf layouts emphasize reverse-chronological clarity, exact month/year dates, language proficiency levels, and an optional professional headshot.',
          highlightSectionTitle: 'Berufserfahrung & Sprachen',
          highlightItems: [
            '07/2023 – heute · Frontend Developer, Property Portal (Next.js, TypeScript)',
            'Sprachen: English (C1), Français (Native), Deutsch (A2)',
          ],
          extraHeaderNote: 'A4 · Tabular dates (MM/YYYY) · Photo slot enabled',
        },
        europass: {
          label: 'Europass',
          paper: 'A4 paper',
          photoRule: 'Photo optional',
          dobRule: 'Nationality optional',
          lengthRule: 'Standardized grid',
          summary:
            'Europass uses standardized section headings and CEFR language grids (A1–C2) recognized across European institutions and employers.',
          highlightSectionTitle: 'Communication & Digital Skills',
          highlightItems: [
            'Mother tongue: Français · Other: English (Listening C1, Reading C1, Writing B2)',
            'Digital competence: React, Next.js, PostgreSQL, Git, Accessibility (WCAG)',
          ],
          extraHeaderNote: 'A4 · CEFR Language Grid · EU Standardized Sections',
        },
        academic: {
          label: 'Academic',
          paper: 'A4 / Letter',
          photoRule: 'No photo',
          dobRule: 'No date of birth',
          lengthRule: 'Full CV (unbounded)',
          summary:
            'Academic CVs prioritize degrees, research interests, publications, grants, and teaching or mentoring roles over commercial brevity.',
          highlightSectionTitle: 'Publications, Grants & Mentoring',
          highlightItems: [
            'Mentored 3 undergraduate interns on web accessibility & performance research.',
            'BSc Thesis: Low-bandwidth progressive web architecture (2023).',
          ],
          extraHeaderNote: 'Publications · Grants · Separate Classification & GPA',
        },
        technical: {
          label: 'Technical',
          paper: 'Letter / A4',
          photoRule: 'No photo',
          dobRule: 'No date of birth',
          lengthRule: '1–2 pages',
          summary:
            'Technical CVs group skills by stack (Frontend, Backend, Mobile) and pair every project with its stack, live link, and one verified result.',
          highlightSectionTitle: 'Technical Stack & Projects',
          highlightItems: [
            'Frontend: React, Next.js, TypeScript, Tailwind · Backend: Supabase, PostgreSQL',
            'Property Portal (Next.js): 500+ users, 40% faster initial load.',
          ],
          extraHeaderNote: 'Grouped Stack · Project Links · Verified Metrics',
        },
      },
    },
    howItWorks: {
      eyebrow: 'How It Works',
      title: 'Three calm steps from facts to finished PDF',
      subtitle: 'No invented buzzwords, no reformatting from scratch for each application.',
      steps: [
        {
          step: '01',
          title: 'Build your profile & Evidence Vault',
          description:
            'Enter your experience, education, skills, and measurable facts once. Mark verified facts in your Vault. The AI can only use what you confirmed.',
        },
        {
          step: '02',
          title: 'Pick a regional format & template',
          description:
            'Choose US, UK, German, Europass, Academic, or Technical conventions, then select Classic, Modern, Compact, or Academic with ATS-safe fonts.',
        },
        {
          step: '03',
          title: 'Run CV Doctor & export PDF',
          description:
            'Catch duplicate entries, mixed date formats, or GPA/classification mix-ups before downloading a clean PDF, which is free with watermark, or watermark-free with a 30-day pass.',
        },
      ],
    },
    features: {
      eyebrow: 'Built for Honest Applications',
      title: 'Every tool respects what you actually did',
      subtitle: 'Designed to help you present real evidence clearly, in English or French.',
      items: [
        {
          id: 'vault',
          badge: 'Evidence Vault',
          title: 'AI that never invents facts',
          description:
            'Store numbers, tools, team sizes, and outcomes in your Evidence Vault. When drafting summaries or tailoring bullets, the AI only cites facts you verified.',
          detail: 'Verified badge per fact · Import from existing CV',
        },
        {
          id: 'doctor',
          badge: 'CV Doctor',
          title: 'Catch errors before recruiters do',
          description:
            'Automated health checks flag duplicate companies, mixed date formats (2023-07 vs Jul 2023), missing contact fields, and GPA vs classification mix-ups.',
          detail: '0–100 CV health score · Guided suggestions',
        },
        {
          id: 'job-match',
          badge: 'Job Matching',
          title: 'Honest side-by-side gap reports',
          description:
            'Paste any job description to see strong matches, partial matches, and true gaps, linked directly to your profile and Vault, with a realistic fit estimate.',
          detail: 'Nothing sent to employers · Before/after tailoring',
        },
        {
          id: 'templates',
          badge: 'Templates & Fonts',
          title: 'ATS-safe by default',
          description:
            'Switch between Classic, Modern, Compact, and Academic layouts with A4 or Letter paper, optional black-only print mode, and clearly labeled ATS-safe fonts.',
          detail: 'PDF export ready · Word export coming soon',
        },
      ],
    },
    pricing: {
      eyebrow: 'Simple Pricing',
      title: 'Pay once when you need clean exports',
      subtitle: 'Build and preview for free as long as you want. No subscriptions, no surprise renewals.',
      freePlan: {
        name: 'Free',
        price: '0 XAF',
        description: 'Build your profile, verify facts, and preview every format.',
        features: [
          'Unlimited profile sections & Evidence Vault',
          'All 6 regional formats & 4 templates',
          'CV Doctor health checks & job matching',
          'PDF exports include a subtle watermark',
        ],
        cta: 'Start for free',
      },
      passPlan: {
        badge: '30-Day Pass',
        name: '30-Day Pass',
        price: '1,000 XAF',
        period: 'one-time · 30 days',
        description: 'Pay once for 30 days of watermark-free PDF exports. Ends on its own.',
        features: [
          'Everything in Free',
          'Unlimited watermark-free PDF exports',
          'Reminder in the app during the last 7 days of your pass',
          'Never auto-renews: buy again only when you need it',
        ],
        cta: 'Get a 30-day pass',
        paymentNote: 'Pay with MTN MoMo or Orange Money.',
        comingSoonNote: 'Card payments & Word (.docx) export: Coming soon.',
      },
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Clear answers, no fine print',
      items: [
        {
          q: 'What does "Honest AI" mean in CV Builder?',
          a: 'Our AI never fabricates metrics, job titles, or skills. It drafts summaries and tailors bullet points strictly from the facts you entered and marked as verified in your Evidence Vault.',
        },
        {
          q: 'Does the 30-day pass auto-renew?',
          a: 'Never. You pay 1,000 XAF once via MTN MoMo or Orange Money. We send a reminder in the app during the last 7 days of your pass, and it simply ends after 30 days unless you choose to buy another pass.',
        },
        {
          q: 'What happens if I use CV Builder for free?',
          a: 'You can create your profile, use the Evidence Vault, run CV Doctor, compare with job postings, and export PDFs for free. Free PDF exports include a watermark.',
        },
        {
          q: 'Can I switch between English and French?',
          a: 'Yes. Both the interface and CV formatting conventions support English and French, and you can switch languages at any time.',
        },
        {
          q: 'Are Word (.docx) exports and card payments available?',
          a: 'PDF export and Mobile Money (MTN MoMo & Orange Money) are supported now. Word export and card payments are marked Coming soon.',
        },
      ],
    },
    android: {
      eyebrow: 'Android App',
      title: 'Craft your CV on your phone',
      subtitle:
        'Build your Evidence Vault and CVs on Android. The Android app is coming soon.',
      downloadApk: 'Download for Android: Coming soon',
      useWebInstead: 'Use it on the web',
      syncNote: 'Works on Android phones. The Android app is coming soon.',
      imageAlt: 'CV Builder Android app illustration showing structured CV cards and verified badges',
    },
    footer: {
      description:
        'Honest CVs for any country. Build one verified profile and adapt it cleanly to regional conventions.',
      productHeading: 'Product',
      legalHeading: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      refund: 'Refund Policy',
      draftTag: '',
      copyright: '© 2026 CV Builder. All rights reserved.',
    },
    legal: {
      draftBannerTitle: '',
      draftBannerBody: '',
      backHome: 'Back to home',
      privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated December 2026',
        sections: [
          {
            heading: 'Data hosting and storage',
            body: 'We store your account details, profile sections, CVs, Evidence Vault facts, and saved job descriptions. Data hosting is powered by Supabase, transactional emails are sent via Brevo, and mobile money payments are processed via Fapshi (which receives your mobile money number).',
          },
          {
            heading: 'AI features and Google Gemini',
            body: 'AI features send imported CV files, profile details, vault facts and job descriptions to Google Gemini; on its free tier Google may use and review this content.',
          },
          {
            heading: 'Payments and phone numbers',
            body: 'We only store the last 4 digits of your phone number and transaction reference for receipts and support.',
          },
          {
            heading: 'Your control',
            body: 'You can download or delete all of your profile, CV, and Evidence Vault data from your Account settings at any time.',
          },
        ],
      },
      terms: {
        title: 'Terms of Service',
        updated: 'Last updated December 2026',
        sections: [
          {
            heading: 'Using CV Builder',
            body: 'CV Builder helps you format your own career information into regional CV layouts and check for common structural issues. You are responsible for the accuracy of the facts you enter.',
          },
          {
            heading: 'Free tier and 30-day pass',
            body: 'Building and previewing CVs is free. Free PDF exports include a watermark. A 30-day pass costs 1,000 XAF, removes the watermark for 30 days, and does not auto-renew.',
          },
          {
            heading: 'Acceptable use',
            body: 'Do not use the service to generate fraudulent credentials or impersonate others. Automated scraping or abuse of AI quotas may result in account suspension.',
          },
        ],
      },
      refund: {
        title: 'Refund Policy',
        updated: 'Last updated December 2026',
        sections: [
          {
            heading: '30-day pass purchases',
            body: 'Each 30-day pass (1,000 XAF) is a one-time payment via MTN MoMo or Orange Money that ends automatically after 30 days.',
          },
          {
            heading: 'Failed or duplicate mobile money charges',
            body: 'If money left your mobile money account but your pass did not activate, or if you were charged twice for the same pass, contact support with your payment reference so we can verify and refund or activate your pass.',
          },
          {
            heading: 'No automatic renewals',
            body: 'Because passes never auto-renew, you will never need to request a refund for an unwanted recurring charge.',
          },
        ],
      },
    },
  },
  fr: {
    brand: {
      name: 'CV Builder',
      tagline: 'Des CV honnêtes pour chaque pays',
    },
    nav: {
      features: 'Fonctionnalités',
      formats: 'Formats',
      pricing: 'Tarifs',
      faq: 'FAQ',
      androidApp: 'App Android',
      login: 'Se connecter',
      useOnWeb: 'Utiliser sur le web',
      adminDemo: 'Admin',
      toggleTheme: 'Basculer le thème',
      switchToLight: 'Passer en mode clair',
      switchToDark: 'Passer en mode sombre',
      languageLabel: 'Langue',
    },
    hero: {
      badge: 'IA honnête · Coffre de preuves · 6 formats régionaux',
      title: 'Un profil. Tous les formats de CV.',
      subtitle:
        'Saisissez vos informations une fois. Nous adaptons le format pour les États-Unis, le Royaume-Uni, l’Allemagne, Europass, l’académique ou la tech, et vérifions les erreurs avant votre candidature.',
      primaryCta: 'Utiliser sur le web',
      secondaryCta: 'Télécharger l’app Android',
      trustNote: 'Création et aperçu gratuits. Pass 30 jours à 1 000 XAF, sans renouvellement automatique.',
      profileCardLabel: 'Votre profil & Coffre de preuves',
      vaultBadge: 'Fait vérifié',
      assembledCvLabel: 'Aperçu du CV assemblé',
      sampleName: 'Ambe Tamukum',
      sampleRole: 'Développeur Frontend',
      sampleLocation: 'Douala, Cameroun',
      sampleFact1: 'Portail immobilier utilisé par les utilisateurs actifs',
      sampleFact2: 'Temps de chargement réduit avec Next.js',
      sampleSkills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    formatSwitcher: {
      eyebrow: 'Conventions régionales',
      title: 'Changez de format sans tout ressaisir',
      subtitle:
        'Les conventions varient selon le pays et le poste. Choisissez un format cible et voyez votre profil vérifié adapter sa mise en page, son format papier et ses rubriques.',
      regions: {
        us: {
          label: 'États-Unis',
          paper: 'Format Letter',
          photoRule: 'Sans photo',
          dobRule: 'Sans date de naissance',
          lengthRule: '1 page ciblée',
          summary:
            'Les CV américains omettent la photo, l’âge et la situation familiale pour une sélection équitable. Chaque point met en avant un résultat mesurable.',
          highlightSectionTitle: 'Expérience clé',
          highlightItems: [
            'Développeur Frontend · Portail immobilier: Temps de chargement réduit de 40 % pour 500+ utilisateurs.',
            'Encadrement de 3 stagiaires sur un sprint de 6 semaines avec Next.js et TypeScript.',
          ],
          extraHeaderNote: 'Douala · Télétravail · portfolio.dev · Sans photo / Sans DDN',
        },
        uk: {
          label: 'Royaume-Uni',
          paper: 'Format A4',
          photoRule: 'Sans photo',
          dobRule: 'Sans date de naissance',
          lengthRule: '2 pages max',
          summary:
            'Les CV britanniques utilisent le format A4 et débutent par un profil personnel concis. La mention et la moyenne (GPA) restent séparées pour éviter toute confusion.',
          highlightSectionTitle: 'Profil personnel & Formation',
          highlightItems: [
            'BSc Computer Science: Mention Bien (Upper Second-Class Honours, 2:1).',
            'Développeur Frontend avec 2 ans d’expérience sur React et Next.js.',
          ],
          extraHeaderNote: 'A4 · Profil personnel · Mention et GPA séparés',
        },
        german: {
          label: 'Allemagne',
          paper: 'Format A4',
          photoRule: 'Photo optionnelle',
          dobRule: 'DDN & ville optionnelles',
          lengthRule: 'Lebenslauf structuré',
          summary:
            'Le Lebenslauf allemand privilégie la clarté antéchronologique, les dates exactes mois/année, les niveaux de langue et une photo professionnelle optionnelle.',
          highlightSectionTitle: 'Berufserfahrung & Sprachen',
          highlightItems: [
            '07/2023 – heute · Développeur Frontend, Portail immobilier (Next.js, TypeScript)',
            'Langues : Anglais (C1), Français (Langue maternelle), Allemand (A2)',
          ],
          extraHeaderNote: 'A4 · Dates tabulaires (MM/AAAA) · Emplacement photo activé',
        },
        europass: {
          label: 'Europass',
          paper: 'Format A4',
          photoRule: 'Photo optionnelle',
          dobRule: 'Nationalité optionnelle',
          lengthRule: 'Grille normalisée',
          summary:
            'Europass utilise des rubriques normalisées et une grille de langues CECRL (A1–C2) reconnue dans toute l’Europe.',
          highlightSectionTitle: 'Compétences linguistiques & numériques',
          highlightItems: [
            'Langue maternelle : Français · Autre : Anglais (Écoute C1, Lecture C1, Écrit B2)',
            'Compétences numériques : React, Next.js, PostgreSQL, Git, Accessibilité (WCAG)',
          ],
          extraHeaderNote: 'A4 · Grille CECRL · Rubriques normalisées UE',
        },
        academic: {
          label: 'Académique',
          paper: 'A4 / Letter',
          photoRule: 'Sans photo',
          dobRule: 'Sans date de naissance',
          lengthRule: 'CV complet',
          summary:
            'Le CV académique met l’accent sur les diplômes, axes de recherche, publications, bourses et activités d’encadrement.',
          highlightSectionTitle: 'Publications, bourses & encadrement',
          highlightItems: [
            'Encadrement de 3 stagiaires de licence sur la performance et l’accessibilité web.',
            'Mémoire BSc : Architecture web progressive à faible bande passante (2023).',
          ],
          extraHeaderNote: 'Publications · Bourses · Mention et GPA séparés',
        },
        technical: {
          label: 'Technique',
          paper: 'Letter / A4',
          photoRule: 'Sans photo',
          dobRule: 'Sans date de naissance',
          lengthRule: '1–2 pages',
          summary:
            'Le CV technique regroupe les compétences par pile (Frontend, Backend, Mobile) et associe chaque projet à sa stack, son lien et un résultat vérifié.',
          highlightSectionTitle: 'Stack technique & Projets',
          highlightItems: [
            'Frontend : React, Next.js, TypeScript, Tailwind · Backend : Supabase, PostgreSQL',
            'Portail immobilier (Next.js): 500+ utilisateurs, chargement 40 % plus rapide.',
          ],
          extraHeaderNote: 'Compétences groupées · Liens projets · Chiffres vérifiés',
        },
      },
    },
    howItWorks: {
      eyebrow: 'Comment ça marche',
      title: 'Trois étapes simples, des faits au PDF final',
      subtitle: 'Aucun mot creux inventé, aucune remise en page à refaire pour chaque offre.',
      steps: [
        {
          step: '01',
          title: 'Remplissez votre profil & Coffre de preuves',
          description:
            'Saisissez vos expériences, diplômes, compétences et résultats une seule fois. Validez vos faits dans le Coffre : l’IA n’utilise que ce que vous avez confirmé.',
        },
        {
          step: '02',
          title: 'Choisissez un format régional & un modèle',
          description:
            'Sélectionnez les conventions US, UK, Allemagne, Europass, Académique ou Technique, puis un modèle Classique, Moderne, Compact ou Académique.',
        },
        {
          step: '03',
          title: 'Lancez Docteur CV & exportez en PDF',
          description:
            'Corrigez les doublons, dates incohérentes ou confusions GPA/mention avant de télécharger votre PDF, qui est gratuit avec filigrane, ou sans filigrane avec un pass 30 jours.',
        },
      ],
    },
    features: {
      eyebrow: 'Conçu pour des candidatures honnêtes',
      title: 'Chaque outil respecte votre parcours réel',
      subtitle: 'Pensé pour mettre en valeur des preuves concrètes, en français comme en anglais.',
      items: [
        {
          id: 'vault',
          badge: 'Coffre de preuves',
          title: 'Une IA qui n’invente rien',
          description:
            'Enregistrez chiffres, outils, tailles d’équipe et résultats dans votre Coffre de preuves. Pour rédiger ou adapter vos puces, l’IA cite uniquement vos faits vérifiés.',
          detail: 'Badge vérifié par fait · Import depuis un CV existant',
        },
        {
          id: 'doctor',
          badge: 'Docteur CV',
          title: 'Repérez les erreurs avant les recruteurs',
          description:
            'Des contrôles automatiques signalent les entreprises en double, les formats de dates mélangés, les champs manquants et les confusions GPA/mention.',
          detail: 'Score de santé 0–100 · Corrections guidées',
        },
        {
          id: 'job-match',
          badge: 'Compatibilité poste',
          title: 'Analyse claire des écarts face à l’offre',
          description:
            'Collez une offre d’emploi pour voir vos points forts, correspondances partielles et vrais manques, reliés à votre profil et votre Coffre.',
          detail: 'Rien n’est envoyé aux employeurs · Avant/après ciblé',
        },
        {
          id: 'templates',
          badge: 'Modèles & Polices',
          title: 'Compatible ATS par défaut',
          description:
            'Alternez entre Classique, Moderne, Compact et Académique en A4 ou Letter, avec option impression noir et blanc et polices compatibles ATS.',
          detail: 'Export PDF prêt · Export Word bientôt disponible',
        },
      ],
    },
    pricing: {
      eyebrow: 'Tarif simple',
      title: 'Payez une fois quand vous exportez',
      subtitle: 'Créez et prévisualisez gratuitement sans limite de temps. Aucun abonnement.',
      freePlan: {
        name: 'Gratuit',
        price: '0 XAF',
        description: 'Créez votre profil, vérifiez vos faits et testez chaque format.',
        features: [
          'Profil complet & Coffre de preuves illimité',
          'Les 6 formats régionaux & 4 modèles',
          'Docteur CV & analyse d’offres d’emploi',
          'Les exports PDF portent un filigrane discret',
        ],
        cta: 'Commencer gratuitement',
      },
      passPlan: {
        badge: 'Pass 30 jours',
        name: 'Pass 30 jours',
        price: '1 000 XAF',
        period: 'paiement unique · 30 jours',
        description: 'Payez une fois pour 30 jours d’exports PDF sans filigrane. Se termine tout seul.',
        features: [
          'Tout ce qui est inclus dans Gratuit',
          'Exports PDF illimités sans filigrane',
          'Rappel dans l’application pendant les 7 derniers jours de votre pass',
          'Aucun renouvellement automatique',
        ],
        cta: 'Obtenir un pass 30 jours',
        paymentNote: 'Paiement par MTN MoMo ou Orange Money.',
        comingSoonNote: 'Paiement par carte & export Word (.docx) : Bientôt disponible.',
      },
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: 'Des réponses claires, sans piège',
      items: [
        {
          q: 'Que signifie « IA honnête » dans CV Builder ?',
          a: 'Notre IA n’invente jamais de chiffres, de postes ou de compétences. Elle rédige vos résumés et adapte vos puces uniquement à partir des faits saisis et vérifiés dans votre Coffre de preuves.',
        },
        {
          q: 'Le pass 30 jours se renouvelle-t-il automatiquement ?',
          a: 'Jamais. Vous payez 1 000 XAF une seule fois par MTN MoMo ou Orange Money. Nous vous envoyons un rappel dans l’application pendant les 7 derniers jours de votre pass, puis le pass s’arrête de lui-même.',
        },
        {
          q: 'Que puis-je faire gratuitement ?',
          a: 'Vous pouvez remplir votre profil, utiliser le Coffre de preuves, lancer Docteur CV, comparer vos CV aux offres d’emploi et exporter en PDF gratuitement (avec un filigrane).',
        },
        {
          q: 'Puis-je passer de l’anglais au français ?',
          a: 'Oui. L’interface et les conventions de mise en page prennent en charge l’anglais et le français à tout moment.',
        },
        {
          q: 'L’export Word (.docx) et la carte bancaire sont-ils disponibles ?',
          a: 'L’export PDF et le Mobile Money (MTN MoMo & Orange Money) sont disponibles. L’export Word et le paiement par carte sont indiqués « Bientôt disponible ».',
        },
      ],
    },
    android: {
      eyebrow: 'App Android',
      title: 'Préparez votre CV sur Android',
      subtitle:
        'Constituez votre Coffre de preuves et vos CV sur Android. L’application Android arrive bientôt.',
      downloadApk: 'Télécharger sur Android: Bientôt disponible',
      useWebInstead: 'Utiliser sur le web',
      syncNote: 'Fonctionne sur les téléphones Android. L’application Android arrive bientôt.',
      imageAlt: 'Illustration de l’application Android CV Builder avec cartes de CV et badges vérifiés',
    },
    footer: {
      description:
        'Des CV honnêtes pour chaque pays. Créez un profil vérifié et adaptez-le aux conventions locales.',
      productHeading: 'Produit',
      legalHeading: 'Mentions (Brouillons)',
      privacy: 'Confidentialité',
      terms: 'Conditions d’utilisation',
      refund: 'Politique de remboursement',
      draftTag: 'Brouillon',
      copyright: '© 2026 CV Builder. Tous droits réservés.',
    },
    legal: {
      draftBannerTitle: 'Document brouillon',
      draftBannerBody: 'Résumé en langage simple. À faire relire avant le lancement.',
      backHome: 'Retour à l’accueil',
      privacy: {
        title: 'Politique de confidentialité',
        updated: 'Brouillon · Mis à jour en décembre 2026',
        sections: [
          {
            heading: 'Données et hébergement',
            body: 'Nous enregistrons votre compte, votre profil, vos CV, les faits de votre Coffre de preuves et vos offres sauvegardées. L’hébergement des données est assuré par Supabase, les e-mails par Brevo, et les paiements par Fapshi (qui reçoit votre numéro mobile money).',
          },
          {
            heading: 'Fonctionnalités d’IA et Google Gemini',
            body: 'Les fonctionnalités d’IA envoient les fichiers de CV importés, les détails du profil, les faits du coffre et les descriptions de poste à Google Gemini ; sur son offre gratuite, Google peut utiliser et examiner ce contenu.',
          },
          {
            heading: 'Paiements et numéros de téléphone',
            body: 'Nous conservons uniquement les 4 derniers chiffres de votre numéro de téléphone et la référence de transaction pour les reçus et le support.',
          },
          {
            heading: 'Votre contrôle',
            body: 'Vous pouvez télécharger ou supprimer l’ensemble de vos données depuis les paramètres de votre compte à tout moment.',
          },
        ],
      },
      terms: {
        title: 'Conditions d’utilisation',
        updated: 'Brouillon · Mis à jour en décembre 2026',
        sections: [
          {
            heading: 'Utilisation de CV Builder',
            body: 'CV Builder vous aide à mettre en forme vos informations selon les conventions régionales et à détecter les erreurs courantes. Vous restez responsable de l’exactitude de vos données.',
          },
          {
            heading: 'Offre gratuite et pass 30 jours',
            body: 'La création et l’aperçu des CV sont gratuits. Les exports PDF gratuits comportent un filigrane. Le pass 30 jours coûte 1 000 XAF, retire le filigrane pendant 30 jours et ne se renouvelle pas automatiquement.',
          },
          {
            heading: 'Usage acceptable',
            body: 'N’utilisez pas le service pour produire de fausses qualifications ou usurper une identité. Tout abus automatisé des quotas IA peut entraîner une suspension.',
          },
        ],
      },
      refund: {
        title: 'Politique de remboursement',
        updated: 'Brouillon · Mis à jour en décembre 2026',
        sections: [
          {
            heading: 'Achats de pass 30 jours',
            body: 'Chaque pass 30 jours (1 000 XAF) est un paiement unique par MTN MoMo ou Orange Money qui expire automatiquement après 30 jours.',
          },
          {
            heading: 'Débit sans activation ou double paiement',
            body: 'Si votre compte Mobile Money a été débité sans activation du pass, ou en cas de double débit, contactez l’assistance avec votre référence de paiement pour vérification, activation ou remboursement.',
          },
          {
            heading: 'Aucun renouvellement automatique',
            body: 'Les pass ne se renouvelant jamais automatiquement, vous n’aurez jamais de prélèvement récurrent imprévu.',
          },
        ],
      },
    },
  },
};
