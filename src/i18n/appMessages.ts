import type { Language } from './types';

export const appMessages: Record<
  Language,
  {
    nav: {
      home: string;
      cvs: string;
      vault: string;
      me: string;
      profile: string;
      doctor: string;
      jobs: string;
      pricing: string;
      settings: string;
      account: string;
      passActive: string;
      freeTier: string;
    };
    auth: {
      signUpTitle: string;
      fullName: string;
      email: string;
      password: string;
      confirmPassword: string;
      signUpCta: string;
      alreadyHaveAccount: string;
      logInLink: string;
      loginTitle: string;
      forgotPassword: string;
      loginCta: string;
      newHere: string;
      createAccountLink: string;
      verifyTitle: string;
      verifySubtitle: string;
      codeLabel: string;
      verifyCta: string;
      wrongCode: string;
      resendIn: string;
      resendNow: string;
      emailConfirmedTitle: string;
      emailConfirmedBody: string;
      continueToApp: string;
      resetTitle: string;
      resetSubtitle: string;
      sendCode: string;
      backToLogin: string;
      newPasswordTitle: string;
      newPassword: string;
      confirmNewPassword: string;
      savePassword: string;
      demoHint: string;
    };
    dashboard: {
      greeting: string;
      cvHealth: string;
      outOf100: string;
      tapToSeeWhy: string;
      issuesToFix: string;
      compareWithJob: string;
      matchSuffix: string;
      quickActions: string;
      createNewCv: string;
      openVault: string;
      editProfile: string;
      tourStep1Title: string;
      tourStep1Body: string;
      tourStep2Title: string;
      tourStep2Body: string;
      skipTour: string;
      next: string;
      done: string;
    };
    cvs: {
      title: string;
      newCv: string;
      pickFormat: string;
      formatSubtitle: string;
      cvNameLabel: string;
      cvNamePlaceholder: string;
      createCta: string;
      healthy: string;
      issuesCount: string;
      duplicate: string;
      delete: string;
      openEditor: string;
      emptyState: string;
    };
    editor: {
      backToCvs: string;
      editTab: string;
      previewTab: string;
      sectionFormatContent: string;
      sectionTemplateStyle: string;
      sectionExport: string;
      regionLabel: string;
      includeInCv: string;
      summaryToggle: string;
      photoToggle: string;
      dobToggle: string;
      templateLabel: string;
      paperSize: string;
      spacing: string;
      compact: string;
      comfortable: string;
      accentColor: string;
      fontLabel: string;
      blackOnly: string;
      blackOnlyDesc: string;
      downloadPdf: string;
      wordComingSoon: string;
      watermarkNote: string;
      cleanExportNote: string;
      watermarkText: string;
      placeholderWarning: string;
    };
    profile: {
      title: string;
      completeSuffix: string;
      importCv: string;
      personalInfo: string;
      summary: string;
      experience: string;
      education: string;
      skills: string;
      projects: string;
      moreSections: string;
      save: string;
      savedNotice: string;
      draftFromFacts: string;
      draftHint: string;
      addRole: string;
      linkVaultFact: string;
      classificationNote: string;
      groupWithAi: string;
      addProject: string;
      importTitle: string;
      importBody: string;
      importSave: string;
    };
    vault: {
      title: string;
      subtitle: string;
      addFact: string;
      whatIsIt: string;
      value: string;
      unit: string;
      whereHappened: string;
      saveFact: string;
      verified: string;
      unverified: string;
      imported: string;
      verifyAction: string;
      emptyState: string;
    };
    doctor: {
      title: string;
      selectCv: string;
      scoreLabel: string;
      thingsToFix: string;
      passingChecks: string;
      datesValid: string;
      datesValidDesc: string;
      whereLabel: string;
      fixAction: string;
      notMistake: string;
      allClear: string;
    };
    jobs: {
      title: string;
      pasteTitle: string;
      pasteBody: string;
      jobTitleLabel: string;
      jobDescLabel: string;
      analyzeCta: string;
      matchReport: string;
      fitCheck: string;
      honestEstimate: string;
      bestNextStep: string;
      worthApplying: string;
      tailorCv: string;
      before: string;
      after: string;
      accept: string;
      reject: string;
      nextChange: string;
      acceptedNotice: string;
    };
    checkout: {
      pricingTitle: string;
      checkoutTitle: string;
      passSummary: string;
      mobileMoney: string;
      cardComingSoon: string;
      phoneLabel: string;
      phoneHint: string;
      payNow: string;
      waitingTitle: string;
      waitingSubtitle: string;
      step1: string;
      step2: string;
      step3: string;
      waitingNote: string;
      simulateFail: string;
      cancel: string;
      failedTitle: string;
      failedBody: string;
      tryAgain: string;
      receiptTitle: string;
      receiptSubtitle: string;
      backToHome: string;
      goToCvs: string;
    };
    settings: {
      title: string;
      accountTitle: string;
      language: string;
      theme: string;
      replayTour: string;
      privacyLink: string;
      logOut: string;
      fullName: string;
      email: string;
      emailChangeNote: string;
      changePassword: string;
      saveChanges: string;
      downloadData: string;
      deleteData: string;
      deleteConfirm: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      cvs: 'CVs',
      vault: 'Vault',
      me: 'Me',
      profile: 'Profile',
      doctor: 'CV Doctor',
      jobs: 'Job Match',
      pricing: '30-Day Pass',
      settings: 'Settings',
      account: 'Account',
      passActive: 'Pass active',
      freeTier: 'Free plan',
    },
    auth: {
      signUpTitle: 'Create your account',
      fullName: 'Full name',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm password',
      signUpCta: 'Sign up',
      alreadyHaveAccount: 'Already have an account?',
      logInLink: 'Log in',
      loginTitle: 'Welcome back',
      forgotPassword: 'Forgot password?',
      loginCta: 'Log in',
      newHere: 'New here?',
      createAccountLink: 'Create an account',
      verifyTitle: 'Enter your code',
      verifySubtitle: 'We sent a 6-digit code to your email. It works for 10 minutes.',
      codeLabel: '6-digit verification code',
      verifyCta: 'Confirm',
      wrongCode: 'That code is wrong or has expired. Enter any 6 digits (e.g. 482913) for demo.',
      resendIn: 'Resend in',
      resendNow: 'Send a new code',
      emailConfirmedTitle: 'Email confirmed',
      emailConfirmedBody: 'Your account is ready. Your profile and CVs are synced.',
      continueToApp: 'Continue to Dashboard',
      resetTitle: 'Reset your password',
      resetSubtitle: 'Enter your email and we will send you a 6-digit code.',
      sendCode: 'Send code',
      backToLogin: 'Back to log in',
      newPasswordTitle: 'Set a new password',
      newPassword: 'New password',
      confirmNewPassword: 'Confirm new password',
      savePassword: 'Save new password',
      demoHint: 'Demo mode: use any valid email and any 6-digit code (e.g. 482913).',
    },
    dashboard: {
      greeting: 'Good morning',
      cvHealth: 'Your CV health',
      outOf100: 'out of 100. Tap to see why.',
      tapToSeeWhy: 'Open CV Doctor',
      issuesToFix: 'issues to fix',
      compareWithJob: 'Compare with a job',
      matchSuffix: '% match',
      quickActions: 'Quick actions',
      createNewCv: 'Create new CV',
      openVault: 'Evidence Vault',
      editProfile: 'Edit profile',
      tourStep1Title: 'Your CV health',
      tourStep1Body: 'This score shows how ready your CV is. Open CV Doctor to see what to fix.',
      tourStep2Title: 'Your Evidence Vault',
      tourStep2Body: 'Save verified facts here. The AI can only use what you add, so nothing is invented.',
      skipTour: 'Skip tour',
      next: 'Next',
      done: 'Got it',
    },
    cvs: {
      title: 'My CVs',
      newCv: 'New CV',
      pickFormat: 'Pick a format',
      formatSubtitle: 'Your profile adapts to each one. Conventions vary by employer.',
      cvNameLabel: 'CV name',
      cvNamePlaceholder: 'e.g. Backend Engineer, Germany',
      createCta: 'Create CV',
      healthy: 'Healthy',
      issuesCount: 'issues',
      duplicate: 'Duplicate',
      delete: 'Delete',
      openEditor: 'Edit & preview',
      emptyState: 'No CVs yet. Create your first CV from your profile.',
    },
    editor: {
      backToCvs: 'Back to My CVs',
      editTab: 'Edit',
      previewTab: 'Preview',
      sectionFormatContent: 'Format & Content',
      sectionTemplateStyle: 'Template & Style',
      sectionExport: 'Export',
      regionLabel: 'Regional format',
      includeInCv: 'Choose what appears on this CV',
      summaryToggle: 'Include professional summary',
      photoToggle: 'Show photo slot',
      dobToggle: 'Show date of birth',
      templateLabel: 'Template',
      paperSize: 'Paper size',
      spacing: 'Spacing',
      compact: 'Compact',
      comfortable: 'Comfortable',
      accentColor: 'Accent color',
      fontLabel: 'Font',
      blackOnly: 'Black-only export',
      blackOnlyDesc: 'Plain print, no color',
      downloadPdf: 'Download PDF',
      wordComingSoon: 'Word (.docx) — Coming soon',
      watermarkNote: 'Free exports carry a watermark. Get a 30-day pass (1,000 XAF) to remove it.',
      cleanExportNote: '30-day pass active: your PDF exports have no watermark.',
      watermarkText: 'FREE PREVIEW · CV BUILDER',
      placeholderWarning: 'Add your phone number in Personal info before exporting.',
    },
    profile: {
      title: 'Your profile',
      completeSuffix: '% complete',
      importCv: 'Import from existing CV',
      personalInfo: 'Personal info',
      summary: 'Summary',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      projects: 'Projects',
      moreSections: 'More sections',
      save: 'Save',
      savedNotice: 'Saved to profile.',
      draftFromFacts: 'Draft from my facts',
      draftHint: 'Drafted strictly from facts verified in your Evidence Vault. Nothing is invented.',
      addRole: 'Add role',
      linkVaultFact: 'Link a vault fact',
      classificationNote:
        'Classification and GPA are separate fields so the two are never mixed up.',
      groupWithAi: 'Group with AI',
      addProject: 'Add project',
      importTitle: 'Import an existing CV',
      importBody:
        'Choose a PDF, Word file, or photo. We extract facts for your review—nothing is saved until you confirm.',
      importSave: 'Save extracted facts (unverified)',
    },
    vault: {
      title: 'Evidence vault',
      subtitle: 'Facts the AI is allowed to use. Verified means you confirmed it.',
      addFact: 'Add a fact',
      whatIsIt: 'What is it?',
      value: 'Value',
      unit: 'Unit (optional)',
      whereHappened: 'Where did it happen?',
      saveFact: 'Save fact',
      verified: 'Verified',
      unverified: 'Unverified',
      imported: 'Imported',
      verifyAction: 'Mark verified',
      emptyState: 'No facts yet. Add a number, tool, or result you can stand behind.',
    },
    doctor: {
      title: 'CV Doctor',
      selectCv: 'Select CV to inspect',
      scoreLabel: 'Health score',
      thingsToFix: 'things to fix',
      passingChecks: 'Passing checks',
      datesValid: 'Dates are valid',
      datesValidDesc: 'No overlaps or impossible dates detected.',
      whereLabel: 'Where',
      fixAction: 'Apply suggested fix',
      notMistake: 'It is not a mistake',
      allClear: 'All checks passed! This CV looks clean.',
    },
    jobs: {
      title: 'Job Match',
      pasteTitle: 'Paste a job posting',
      pasteBody: 'We compare it with your profile and your vault. Nothing is sent to employers.',
      jobTitleLabel: 'Job title',
      jobDescLabel: 'Job description',
      analyzeCta: 'Analyze match',
      matchReport: 'Match report',
      fitCheck: 'Fit check',
      honestEstimate: 'honest estimate',
      bestNextStep: 'Best next step',
      worthApplying: 'Worth applying?',
      tailorCv: 'Tailor my CV',
      before: 'BEFORE',
      after: 'AFTER (uses only Vault facts)',
      accept: 'Accept',
      reject: 'Reject',
      nextChange: 'Next change',
      acceptedNotice: 'Tailored bullet accepted!',
    },
    checkout: {
      pricingTitle: '30-day pass',
      checkoutTitle: 'Pay for 30-day pass',
      passSummary: '30-day pass · 1,000 XAF · Ends on its own, never auto-renews.',
      mobileMoney: 'Mobile money (MTN MoMo or Orange Money)',
      cardComingSoon: 'Card payment — Coming soon',
      phoneLabel: 'Mobile money number',
      phoneHint: 'You approve the payment on your phone. We only store the last 4 digits.',
      payNow: 'Pay 1,000 XAF now',
      waitingTitle: 'Approve on your phone',
      waitingSubtitle: 'We sent a payment request to your number ending in',
      step1: 'Look for the prompt on your phone.',
      step2: 'Enter your mobile money PIN to approve.',
      step3: 'Come back here. This screen updates by itself.',
      waitingNote: 'Waiting for approval… (Demo auto-confirms in ~3 seconds)',
      simulateFail: 'Simulate declined payment',
      cancel: 'Cancel',
      failedTitle: 'Payment not completed',
      failedBody:
        'The request expired or was declined. If money left your account, contact support with the reference below.',
      tryAgain: 'Try again',
      receiptTitle: 'Your pass is active',
      receiptSubtitle: 'Valid for 30 days. It ends on its own.',
      backToHome: 'Back to dashboard',
      goToCvs: 'Export a CV now',
    },
    settings: {
      title: 'Settings',
      accountTitle: 'Account',
      language: 'Language',
      theme: 'Theme',
      replayTour: 'Replay app tour',
      privacyLink: 'Privacy (Draft)',
      logOut: 'Log out',
      fullName: 'Full name',
      email: 'Email',
      emailChangeNote: 'Changing your email needs a confirmation link.',
      changePassword: 'Change password',
      saveChanges: 'Save changes',
      downloadData: 'Download my data (JSON)',
      deleteData: 'Delete my data',
      deleteConfirm: 'This removes your profile, CVs, and vault in this demo session. Continue?',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      cvs: 'CV',
      vault: 'Coffre',
      me: 'Moi',
      profile: 'Profil',
      doctor: 'Docteur CV',
      jobs: 'Offres',
      pricing: 'Pass 30 jours',
      settings: 'Paramètres',
      account: 'Compte',
      passActive: 'Pass actif',
      freeTier: 'Offre gratuite',
    },
    auth: {
      signUpTitle: 'Créer votre compte',
      fullName: 'Nom complet',
      email: 'Adresse e-mail',
      password: 'Mot de passe',
      confirmPassword: 'Confirmer le mot de passe',
      signUpCta: 'S’inscrire',
      alreadyHaveAccount: 'Vous avez déjà un compte ?',
      logInLink: 'Se connecter',
      loginTitle: 'Ravi de vous revoir',
      forgotPassword: 'Mot de passe oublié ?',
      loginCta: 'Se connecter',
      newHere: 'Nouveau ici ?',
      createAccountLink: 'Créer un compte',
      verifyTitle: 'Saisissez votre code',
      verifySubtitle:
        'Nous avons envoyé un code à 6 chiffres à votre adresse e-mail. Valide 10 minutes.',
      codeLabel: 'Code de vérification à 6 chiffres',
      verifyCta: 'Confirmer',
      wrongCode: 'Code invalide ou expiré. Saisissez 6 chiffres (ex. 482913) pour la démo.',
      resendIn: 'Renvoyer dans',
      resendNow: 'Envoyer un nouveau code',
      emailConfirmedTitle: 'E-mail confirmé',
      emailConfirmedBody: 'Votre compte est prêt. Votre profil et vos CV sont synchronisés.',
      continueToApp: 'Aller au tableau de bord',
      resetTitle: 'Réinitialiser le mot de passe',
      resetSubtitle: 'Saisissez votre e-mail et nous vous enverrons un code à 6 chiffres.',
      sendCode: 'Envoyer le code',
      backToLogin: 'Retour à la connexion',
      newPasswordTitle: 'Définir un nouveau mot de passe',
      newPassword: 'Nouveau mot de passe',
      confirmNewPassword: 'Confirmer le nouveau mot de passe',
      savePassword: 'Enregistrer',
      demoHint: 'Mode démo : utilisez n’importe quel e-mail et un code à 6 chiffres (ex. 482913).',
    },
    dashboard: {
      greeting: 'Bonjour',
      cvHealth: 'Santé de votre CV',
      outOf100: 'sur 100. Touchez pour voir pourquoi.',
      tapToSeeWhy: 'Ouvrir Docteur CV',
      issuesToFix: 'points à corriger',
      compareWithJob: 'Comparer avec une offre',
      matchSuffix: '% de compatibilité',
      quickActions: 'Actions rapides',
      createNewCv: 'Nouveau CV',
      openVault: 'Coffre de preuves',
      editProfile: 'Modifier le profil',
      tourStep1Title: 'Santé de votre CV',
      tourStep1Body: 'Ce score indique si votre CV est prêt. Ouvrez Docteur CV pour voir les corrections.',
      tourStep2Title: 'Votre Coffre de preuves',
      tourStep2Body: 'Enregistrez vos faits vérifiés ici. L’IA n’utilise que ce que vous ajoutez.',
      skipTour: 'Passer',
      next: 'Suivant',
      done: 'Compris',
    },
    cvs: {
      title: 'Mes CV',
      newCv: 'Nouveau CV',
      pickFormat: 'Choisir un format',
      formatSubtitle: 'Votre profil s’adapte à chaque format selon les conventions du pays.',
      cvNameLabel: 'Nom du CV',
      cvNamePlaceholder: 'ex. Ingénieur Backend, Allemagne',
      createCta: 'Créer le CV',
      healthy: 'Sain',
      issuesCount: 'problèmes',
      duplicate: 'Dupliquer',
      delete: 'Supprimer',
      openEditor: 'Modifier & aperçu',
      emptyState: 'Aucun CV pour l’instant. Créez votre premier CV depuis votre profil.',
    },
    editor: {
      backToCvs: 'Retour à Mes CV',
      editTab: 'Éditer',
      previewTab: 'Aperçu',
      sectionFormatContent: 'Format & Contenu',
      sectionTemplateStyle: 'Modèle & Style',
      sectionExport: 'Exporter',
      regionLabel: 'Format régional',
      includeInCv: 'Choisir ce qui apparaît sur ce CV',
      summaryToggle: 'Inclure le résumé professionnel',
      photoToggle: 'Afficher l’emplacement photo',
      dobToggle: 'Afficher la date de naissance',
      templateLabel: 'Modèle',
      paperSize: 'Format papier',
      spacing: 'Espacement',
      compact: 'Compact',
      comfortable: 'Confortable',
      accentColor: 'Couleur d’accent',
      fontLabel: 'Police',
      blackOnly: 'Export noir et blanc',
      blackOnlyDesc: 'Impression simple, sans couleur',
      downloadPdf: 'Télécharger le PDF',
      wordComingSoon: 'Word (.docx) — Bientôt disponible',
      watermarkNote:
        'Les exports gratuits ont un filigrane. Prenez un pass 30 jours (1 000 XAF) pour le retirer.',
      cleanExportNote: 'Pass 30 jours actif : vos exports PDF sont sans filigrane.',
      watermarkText: 'APERÇU GRATUIT · CV BUILDER',
      placeholderWarning: 'Ajoutez votre numéro dans Infos personnelles avant d’exporter.',
    },
    profile: {
      title: 'Votre profil',
      completeSuffix: '% complété',
      importCv: 'Importer depuis un CV',
      personalInfo: 'Infos personnelles',
      summary: 'Résumé',
      experience: 'Expérience',
      education: 'Formation',
      skills: 'Compétences',
      projects: 'Projets',
      moreSections: 'Autres rubriques',
      save: 'Enregistrer',
      savedNotice: 'Enregistré dans le profil.',
      draftFromFacts: 'Rédiger depuis mes faits',
      draftHint: 'Rédigé uniquement à partir des faits vérifiés dans votre Coffre. Rien n’est inventé.',
      addRole: 'Ajouter un poste',
      linkVaultFact: 'Lier un fait du Coffre',
      classificationNote:
        'La mention et la moyenne (GPA) sont séparées pour éviter toute confusion.',
      groupWithAi: 'Regrouper avec l’IA',
      addProject: 'Ajouter un projet',
      importTitle: 'Importer un CV existant',
      importBody:
        'Choisissez un PDF, Word ou photo. Nous extrayons les faits pour relecture avant enregistrement.',
      importSave: 'Enregistrer les faits extraits (non vérifiés)',
    },
    vault: {
      title: 'Coffre de preuves',
      subtitle: 'Faits que l’IA est autorisée à utiliser. Vérifié signifie confirmé par vous.',
      addFact: 'Ajouter un fait',
      whatIsIt: 'De quoi s’agit-il ?',
      value: 'Valeur',
      unit: 'Unité (optionnel)',
      whereHappened: 'Où cela s’est-il passé ?',
      saveFact: 'Enregistrer le fait',
      verified: 'Vérifié',
      unverified: 'Non vérifié',
      imported: 'Importé',
      verifyAction: 'Marquer vérifié',
      emptyState: 'Aucun fait pour l’instant. Ajoutez un chiffre, outil ou résultat vérifiable.',
    },
    doctor: {
      title: 'Docteur CV',
      selectCv: 'Choisir le CV à analyser',
      scoreLabel: 'Score de santé',
      thingsToFix: 'points à corriger',
      passingChecks: 'Contrôles réussis',
      datesValid: 'Dates valides',
      datesValidDesc: 'Aucun chevauchement ni date impossible détecté.',
      whereLabel: 'Emplacement',
      fixAction: 'Appliquer la correction',
      notMistake: 'Ce n’est pas une erreur',
      allClear: 'Tout est en ordre ! Ce CV est prêt.',
    },
    jobs: {
      title: 'Compatibilité poste',
      pasteTitle: 'Coller une offre d’emploi',
      pasteBody: 'Nous la comparons à votre profil et votre Coffre. Rien n’est envoyé aux employeurs.',
      jobTitleLabel: 'Intitulé du poste',
      jobDescLabel: 'Description de l’offre',
      analyzeCta: 'Analyser la compatibilité',
      matchReport: 'Rapport de compatibilité',
      fitCheck: 'Évaluation honnête',
      honestEstimate: 'estimation honnête',
      bestNextStep: 'Meilleure prochaine étape',
      worthApplying: 'Vaut-il la peine de postuler ?',
      tailorCv: 'Adapter mon CV',
      before: 'AVANT',
      after: 'APRÈS (uniquement faits du Coffre)',
      accept: 'Accepter',
      reject: 'Rejeter',
      nextChange: 'Suivant',
      acceptedNotice: 'Modification acceptée !',
    },
    checkout: {
      pricingTitle: 'Pass 30 jours',
      checkoutTitle: 'Payer le pass 30 jours',
      passSummary: 'Pass 30 jours · 1 000 XAF · Se termine seul, sans renouvellement auto.',
      mobileMoney: 'Mobile money (MTN MoMo ou Orange Money)',
      cardComingSoon: 'Carte bancaire — Bientôt disponible',
      phoneLabel: 'Numéro Mobile Money',
      phoneHint: 'Validez sur votre téléphone. Seuls les 4 derniers chiffres sont conservés.',
      payNow: 'Payer 1 000 XAF maintenant',
      waitingTitle: 'Validez sur votre téléphone',
      waitingSubtitle: 'Demande envoyée au numéro se terminant par',
      step1: 'Repérez la notification sur votre téléphone.',
      step2: 'Saisissez votre code PIN Mobile Money.',
      step3: 'Revenez ici. Cet écran se met à jour tout seul.',
      waitingNote: 'En attente de validation… (La démo confirme en ~3 secondes)',
      simulateFail: 'Simuler un échec',
      cancel: 'Annuler',
      failedTitle: 'Paiement non finalisé',
      failedBody:
        'La demande a expiré ou a été refusée. Si votre compte a été débité, contactez le support avec la référence.',
      tryAgain: 'Réessayer',
      receiptTitle: 'Votre pass est actif',
      receiptSubtitle: 'Valable 30 jours. Se termine automatiquement.',
      backToHome: 'Retour au tableau de bord',
      goToCvs: 'Exporter un CV maintenant',
    },
    settings: {
      title: 'Paramètres',
      accountTitle: 'Compte',
      language: 'Langue',
      theme: 'Thème',
      replayTour: 'Rejouer la visite guidée',
      privacyLink: 'Confidentialité (Brouillon)',
      logOut: 'Se déconnecter',
      fullName: 'Nom complet',
      email: 'Adresse e-mail',
      emailChangeNote: 'Changer d’e-mail nécessite un lien de confirmation.',
      changePassword: 'Changer le mot de passe',
      saveChanges: 'Enregistrer',
      downloadData: 'Télécharger mes données (JSON)',
      deleteData: 'Supprimer mes données',
      deleteConfirm: 'Cela supprime votre profil, vos CV et votre Coffre dans cette démo. Continuer ?',
    },
  },
};
