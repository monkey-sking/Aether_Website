import { manualDownloadURL } from "./downloads";

const PADDLE_PRICE_LIFETIME =
  import.meta.env.PUBLIC_PADDLE_PRICE_LIFETIME || "pri_01m8r7t4yeb7nraces5kxfhscw";
const PADDLE_PRICE_BUNDLE =
  import.meta.env.PUBLIC_PADDLE_PRICE_BUNDLE || "pri_01m8r7xay2m6ppxqxsn8what82";

export type SupportedLang = "en" | "zh-hans";

export interface SectionBlock {
  title: string;
  body: string;
}

export interface SiteCopy {
  meta: {
    siteName: string;
    defaultDescription: string;
    supportEmail: string;
    brandSubtitle: string;
  };
  nav: {
    home: string;
    download: string;
    pricing: string;
    faq: string;
    beta: string;
    guide: string;
    changelog: string;
  };
  footer: {
    slogan: string;
    primaryCta: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: string;
    more: string;
    contact: string;
  };
  home: {
    title: string;
    subtitle: string;
    heroTag: string;
    primaryCta: string;
    secondaryCta: string;
    heroFootnote: string;
    betaNote: string;
    betaLinkLabel: string;
    heroPills: string[];
    heroNotes: [string, string][];
    coreTitle: string;
    coreFeatures: SectionBlock[];
    experienceTitle: string;
    experiences: SectionBlock[];
    releaseTitle: string;
    releaseSubtitle: string;
    releaseCards: SectionBlock[];
    systemTitle: string;
    systemSubtitle: string;
    systemCards: SectionBlock[];
    setupTitle: string;
    setupSteps: SectionBlock[];
    galleryTitle: string;
    galleryBody: string;
    finalBand: string;
    coreTag: string;
    useTag: string;
    galleryTag: string;
    setupTag: string;
  };
  download: {
    title: string;
    subtitle: string;
    tag: string;
    stableLabel: string;
    stablePath: string;
    stableBody: string;
    betaLabel: string;
    betaPath: string;
    betaBody: string;
    betaLinkLabel: string;
    stepsTitle: string;
    steps: SectionBlock[];
    stepsTag: string;
    notesTitle: string;
    notes: string[];
    helpTitle: string;
    helpItems: string[];
  };
  pricing: {
    title: string;
    subtitle: string;
    tag: string;
    plans: Array<{
      eyebrow: string;
      name: string;
      price: string;
      priceNote?: string;
      body: string;
      bullets: string[];
      ctaLabel?: string;
      ctaHref?: string;
      paddlePriceId?: string;
      featured?: boolean;
    }>;
    referral: string;
    cta: string;
    noteTitle: string;
    noteBody: string;
    faqTitle?: string;
    faqItems?: SectionBlock[];
  };
  faq: {
    title: string;
    subtitle: string;
    tag: string;
    items: SectionBlock[];
  };
  beta: {
    title: string;
    subtitle: string;
    tag: string;
    bullets: string[];
    cautionTitle: string;
    cautionBody: string;
    reportTitle: string;
    reportBody: string;
  };
  guide: {
    title: string;
    description: string;
    intro: string;
    sections: SectionBlock[];
  };
  changelog: {
    title: string;
    description: string;
    intro: string;
    stableLabel: string;
    betaLabel: string;
    emptyTitle: string;
    emptyBody: string;
  };
  betaChangelog: {
    title: string;
    description: string;
    intro: string;
    stableLabel: string;
    betaLabel: string;
    emptyTitle: string;
    emptyBody: string;
  };
  privacy: {
    title: string;
    description: string;
    intro: string;
    sections: SectionBlock[];
  };
  terms: {
    title: string;
    description: string;
    intro: string;
    sections: SectionBlock[];
  };
}

const en: SiteCopy = {
  meta: {
    siteName: "Aether",
    defaultDescription:
      "Aether is a local, on-device macOS voice dictation and hands-free accessibility utility. Dictate text, trigger native app shortcuts, and optionally use AirPods head tracking—processed privately on your Mac.",
    supportEmail: "aether@7caifei.com",
    brandSubtitle: "On-device voice dictation & accessibility for macOS",
  },
  nav: {
    home: "Home",
    download: "Download",
    pricing: "Pricing",
    faq: "FAQ",
    beta: "Beta",
    guide: "Guide",
    changelog: "Changelog",
  },
  footer: {
    slogan:
      "On-device voice dictation and hands-free accessibility for macOS.",
    primaryCta: "Download for Mac",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    rights: "Jinchang Cai (ProcessZero Team). All rights reserved.",
    more: "More",
    contact: "Contact",
  },
  home: {
    title: "Voice dictation and hands-free accessibility for Mac.",
    subtitle:
      "A local macOS productivity utility for on-device speech-to-text dictation, spoken app shortcuts, and optional AirPods head-motion cursor assistance.",
    heroTag: "",
    primaryCta: "Download for Mac",
    secondaryCta: "View Pricing — $19.99",
    heroFootnote: "Requires macOS 15.0 or later · Free in-app trial · One-time purchase · 14-day refund",
    betaNote: "Want earlier builds?",
    betaLinkLabel: "Download Beta",
    heroPills: ["On-device dictation", "Voice app shortcuts", "Optional AirPods pointer", "100% local privacy"],
    heroNotes: [],
    coreTitle: "Designed for private, hands-free macOS productivity",
    coreFeatures: [
      {
        title: "On-device voice dictation",
        body:
          "Draft replies, notes, and quick edits in any active text field using Apple's native macOS speech recognition—processed locally on your Mac.",
      },
      {
        title: "Spoken shortcuts & hands-free navigation",
        body: "Trigger everyday accessibility actions such as click, scroll, undo, or frontmost app menu shortcuts by voice when resting your hands.",
      },
      {
        title: "Optional AirPods head-motion pointer",
        body:
          "Pair compatible AirPods for smooth, optional head-tracking cursor assistance with built-in posture calibration and instant recenter.",
      },
      {
        title: "Local-first privacy & simple one-time licensing",
        body:
          "Zero cloud audio recording, no voice cloning or AI voice synthesis, zero remote access, and no monthly subscription. Start with a free in-app trial and unlock permanently with a one-time license.",
      },
    ],
    experienceTitle: "Built for everyday comfort and focus",
    experiences: [
      {
        title: "Quick replies, notes, and writing",
        body:
          "Speak naturally into messages, documents, or editors without breaking your flow.",
      },
      {
        title: "Ergonomic browsing & reading",
        body:
          "Scroll pages, trigger menu shortcuts, and review documents while reducing repetitive wrist strain.",
      },
      {
        title: "Assistive pointer support when needed",
        body:
          "Turn on optional AirPods head-motion tracking whenever you want extra hands-free precision.",
      },
    ],
    releaseTitle: "Direct notarized macOS distribution",
    releaseSubtitle:
      "Download signed Stable or Beta DMG installers directly from aether.7caifei.com with automatic in-app update checks.",
    releaseCards: [
      {
        title: "Stable channel",
        body:
          "Recommended signed macOS build for reliable everyday dictation and hands-free productivity.",
      },
      {
        title: "Beta channel",
        body:
          "Optional preview builds for users who want early access to speech recognition and ergonomics improvements.",
      },
      {
        title: "Built-in update management",
        body:
          "Check for updates or switch between Stable and Beta directly from the About page inside Aether.",
      },
    ],
    systemTitle: "Transparent, local-first macOS architecture",
    systemSubtitle:
      "Aether keeps speech recognition and accessibility interactions strictly on your Mac, with minimal online checks only for optional license activation and app updates.",
    systemCards: [
      {
        title: "Native macOS App",
        body:
          "Built natively for macOS 15+ using Apple Speech Recognition, Accessibility, and optional headphone motion APIs.",
      },
      {
        title: "Explicit User Permissions",
        body:
          "Every permission is requested transparently via macOS System Settings and only runs when you activate a feature.",
      },
      {
        title: "Self-Service Licensing",
        body:
          "Start a free trial with your email, purchase a one-time license via Paddle.com, and manage your Macs in About → Manage License.",
      },
    ],
    setupTitle: "How to get started in three steps",
    setupSteps: [
      {
        title: "Install in /Applications",
        body: "Move Aether into /Applications and enable the standard macOS Microphone, Speech Recognition, and Accessibility permissions you choose to use.",
      },
      {
        title: "Start with on-device dictation",
        body: "Begin with Push-to-Talk dictation in any text field to verify clear, responsive speech-to-text on your Mac.",
      },
      {
        title: "Add shortcuts & head tracking optionally",
        body: "Enable spoken app shortcuts or AirPods head-motion cursor assistance whenever you want hands-free ergonomics, with quick recenter support.",
      },
    ],
    galleryTitle: "Native macOS interface",
    galleryBody:
      "Onboarding readiness checks, voice lexicon customization, license management, and update controls are all built cleanly into one native Mac app.",
    finalBand:
      "Aether helps Mac users write and navigate more comfortably with private, on-device voice dictation and hands-free accessibility.",
    coreTag: "Core Capabilities",
    useTag: "Everyday Ergonomics",
    galleryTag: "Native macOS App",
    setupTag: "Getting Started",
  },
  download: {
    title: "Download Aether",
    subtitle:
      "Stable downloads are now public. Beta remains available for earlier preview builds.",
    tag: "Download",
    stepsTag: "Installation",
    stableLabel: "Stable",
    stablePath: manualDownloadURL("stable"),
    stableBody: "Recommended for most people. Use this if you want the normal public release path.",
    betaLabel: "Beta",
    betaPath: manualDownloadURL("beta"),
    betaBody: "Earlier changes for testers who want them and can tolerate rougher builds.",
    betaLinkLabel: "Download Beta",
    stepsTitle: "After download",
    steps: [
      {
        title: "Move it into /Applications",
        body: "Drag Aether into /Applications before granting permissions so macOS binds the final install path.",
      },
      {
        title: "Open Overview first",
        body: "Check readiness, then finish Accessibility, Microphone, and Speech Recognition before testing features.",
      },
      {
        title: "Start with voice input",
        body: "Use Push to Talk for the first run. Once dictation is stable, add voice control and head tracking.",
      },
    ],
    notesTitle: "Before launch",
    notes: [
      "Install Aether into /Applications before granting permissions.",
      "Stable is now the default public download path. Beta stays available for earlier preview builds.",
      "Use the About page inside the app for activation, device status, and updates.",
    ],
    helpTitle: "If something feels off",
    helpItems: [
      "If permissions look wrong, reopen the app from /Applications and check readiness again.",
      "If updates fail, open About and try the manual download again.",
      "If head control feels off, recenter first before changing anything else.",
    ],
  },
  pricing: {
    title: "Simple One-Time Pricing",
    subtitle:
      "Start with a full-feature free trial in the app, then unlock Aether forever with a single one-time purchase. No subscriptions.",
    tag: "Pricing",
    plans: [
      {
        eyebrow: "Start Here",
        name: "Free Trial",
        price: "$0",
        priceNote: "No credit card required",
        body: "Test voice input, voice control, and head tracking on your own Mac before paying anything.",
        bullets: [
          "Full access to Voice Input, Voice Control & Head Pointer",
          "Start directly inside the app with your email",
          "Optional referral code supported on trial start",
          "7-day offline grace once activated",
        ],
        ctaLabel: "Download & Start Trial",
        ctaHref: "/download",
      },
      {
        eyebrow: "Most Popular · Launch Offer",
        name: "Personal (1 Mac)",
        price: "$19.99",
        priceNote: "One-time purchase · Lifetime v1",
        body: "Pay once and own Aether on your primary Mac—no recurring monthly fees because processing stays local.",
        bullets: [
          "Everything in Free Trial, unlocked permanently",
          "License for 1 Mac (transferable anytime)",
          "Custom Voice Lexicon & per-app App Shortcuts",
          "All v1.x updates & direct email support",
        ],
        ctaLabel: "Buy Personal — $19.99",
        ctaHref: "/download",
        paddlePriceId: PADDLE_PRICE_LIFETIME,
        featured: true,
      },
      {
        eyebrow: "Best Value",
        name: "3-Mac Pack",
        price: "$34.99",
        priceNote: "One-time purchase · Up to 3 Macs",
        body: "Built for multi-Mac workflows across your MacBook and desktop studio with built-in device management.",
        bullets: [
          "Everything in Personal for up to 3 Macs",
          "Self-service device slots in About → Manage License",
          "All v1.x updates across every activated Mac",
          "Priority email support & early beta access",
        ],
        ctaLabel: "Buy 3-Mac Pack — $34.99",
        ctaHref: "/download",
        paddlePriceId: PADDLE_PRICE_BUNDLE,
      },
    ],
    referral: "Have a referral code? Enter it when starting your in-app trial to claim bonus trial time.",
    cta: "Download for Mac",
    noteTitle: "Instant license delivery via Paddle (Merchant of Record)",
    noteBody:
      "Aether is 100% automated self-service macOS software (no human-driven services) published by ProcessZero Team (Jinchang Cai), the independent macOS developer behind Aion (aion.7caifei.com). Checkout, invoicing, sales tax, and a 14-day unconditional money-back guarantee (no exceptions or conditions) are processed securely by Paddle.com as Merchant of Record. Because Aether shares our verified developer billing account, your card or bank statement may show PADDLE.NET* AION9 or Paddle.com. Your license key is emailed immediately after purchase—activate it under About → Manage License inside Aether. Questions? Email aether@7caifei.com.",
    faqTitle: "Pricing & Licensing FAQ",
    faqItems: [
      {
        title: "Why one-time pricing instead of a monthly subscription?",
        body: "Aether relies on macOS native speech recognition, accessibility APIs, and AirPods head tracking rather than metered cloud transcription. Without ongoing per-minute server costs, a one-time license keeps ownership simple.",
      },
      {
        title: "How do I start using Aether today?",
        body: "Download the DMG, open Aether, and start a free trial with your email—no credit card needed. When you have a license key, activate it directly under About → Manage License.",
      },
      {
        title: "Can I move my license to a new Mac later?",
        body: "Yes. Open About → Manage License inside Aether to view active devices and remove an old Mac before activating your new one.",
      },
      {
        title: "Does Aether work when I am offline?",
        body: "Yes. Once activated or trialing, Aether keeps a local entitlement snapshot with a 7-day offline grace window so temporary disconnects will not interrupt your work.",
      },
    ],
  },
  faq: {
    title: "Questions people ask before they install",
    subtitle:
      "Everything you need to know about how Aether works locally on macOS, required permissions, licensing, and refunds.",
    tag: "FAQ",
    items: [
      {
        title: "What does Aether actually do?",
        body: "Aether is a local macOS voice dictation and hands-free accessibility utility. It lets you dictate text into active fields, trigger everyday app shortcuts by voice, and optionally use AirPods head-motion tracking to assist with cursor movement—all processed privately on your Mac.",
      },
      {
        title: "Do I need AirPods?",
        body: "No. AirPods (or compatible head-tracking headphones) are only needed if you choose to enable the optional Head Pointer feature. Voice dictation and spoken app shortcuts work with any built-in or external Mac microphone.",
      },
      {
        title: "Do I need to turn everything on at once?",
        body: "No. Start with Push-to-Talk voice dictation, then enable spoken shortcuts or optional head-motion assistance only if they fit your workflow.",
      },
      {
        title: "Why does Aether ask for macOS permissions?",
        body: "Microphone and Speech Recognition allow local on-device dictation, and Accessibility allows Aether to insert your dictated text and trigger user-initiated accessibility actions (such as scroll, click, or app menu shortcuts) on your own Mac. Aether does not perform voice cloning or AI speech synthesis, and does not provide remote access, unattended background automation, or cloud audio recording.",
      },
      {
        title: "Can I switch between Stable and Beta builds?",
        body: "Yes. Most users should stay on the Stable release channel. Beta is optional for users who want earlier preview builds and can be switched anytime inside About.",
      },
      {
        title: "Where do I manage activation and updates?",
        body: "Open the About page inside Aether to start a trial, enter your license key, manage activated Macs, and check for app updates.",
      },
      {
        title: "Is there a refund window and what appears on my billing statement?",
        body: "Yes. Every paid license includes a 14-day full refund guarantee handled by Paddle.com (Merchant of Record). Because Aether is published by Jinchang Cai (ProcessZero Team, creator of Aion), your bank statement may show PADDLE.NET* AION9 or Paddle.com. Email aether@7caifei.com within 14 days of purchase for a full refund.",
      },
      {
        title: "Where should I look if permissions or installation need a reset?",
        body: "Confirm Aether is installed in /Applications, reopen the app, and check the Readiness panel on the Overview page.",
      },
    ],
  },
  beta: {
    title: "Beta exists for earlier changes, not for most people.",
    subtitle:
      "Use Beta only if you want earlier changes and are comfortable with rougher builds. Most people should start with the normal download.",
    tag: "Beta",
    bullets: [
      "Earlier changes than the normal version",
      "Separate public download",
      "Switchable from inside the app",
      "Best for testers following changes closely",
    ],
    cautionTitle: "Who should use Beta",
    cautionBody:
      "Choose Beta if you want earlier access to motion, HUD, or voice behavior changes. Choose Stable if you want the more conservative daily-driver path.",
    reportTitle: "What to send when something breaks",
    reportBody:
      "Include the app version, update channel, what you were trying to do, and a screenshot or log snippet if you have one.",
  },
  guide: {
    title: "Getting Started",
    description: "Install Aether correctly, grant permissions, and start with the simplest workflow first.",
    intro:
      "This guide is written for first-time users. Start with permissions, try voice input first, then voice control, and only then turn on head tracking.",
    sections: [
      {
        title: "Install in /Applications",
        body: "Move Aether into /Applications before granting permissions so macOS binds accessibility, microphone, and speech permissions to the final path.",
      },
      {
        title: "Confirm readiness first",
        body: "Open the Overview page and check the readiness section for Accessibility, Microphone, Speech Recognition, and at least one input device.",
      },
      {
        title: "Start with voice input",
        body: "Use Push to Talk first if you are unsure. It is the safest way to verify that dictation works in your environment.",
      },
      {
        title: "Add voice control next",
        body: "Once dictation is stable, enable voice control and try a few simple commands like click, scroll, drag, or undo in a safe app.",
      },
      {
        title: "Turn on head tracking last",
        body: "Only enable head tracking after voice input and control feel stable. If the cursor drifts, use the posture guide or recenter action.",
      },
      {
        title: "Use About for activation and updates",
        body: "The About page handles trial, activation, device management, and Stable/Beta switching in one place.",
      },
    ],
  },
  changelog: {
    title: "Stable Changelog",
    description: "Public release notes for stable Aether macOS releases.",
    intro: "Release history for public Stable builds of Aether for macOS.",
    stableLabel: "Stable",
    betaLabel: "Beta",
    emptyTitle: "Latest stable release history",
    emptyBody: "Check the Download page for the latest signed macOS Stable release.",
  },
  betaChangelog: {
    title: "Beta Changelog",
    description: "Preview release notes for public Aether macOS beta builds.",
    intro: "Release history for public Beta preview builds of Aether for macOS.",
    stableLabel: "Stable",
    betaLabel: "Beta",
    emptyTitle: "Latest beta release history",
    emptyBody: "Check the Beta page for the latest signed macOS Beta preview build.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Aether processes voice and motion locally on macOS and handles license activation data.",
    intro:
      "Last updated: December 1, 2026. Aether is published by Jinchang Cai (ProcessZero Team, operator of 7caifei.com and aion.7caifei.com). Aether is built as a local-first macOS voice dictation and hands-free accessibility utility. This policy explains what stays on your Mac, what permissions are used for, and what minimum service data is needed for trials and one-time licenses.",
    sections: [
      {
        title: "1. On-Device Processing (Voice, Speech & Head Motion)",
        body: "Voice dictation, spoken shortcut matching, and optional AirPods head-motion cursor tracking run locally on your Mac using native macOS frameworks. Aether does not perform voice cloning or AI speech synthesis, and does not upload your voice audio, dictated text, keystrokes, documents, or workspace files to our servers.",
      },
      {
        title: "2. Data We Collect (Trial & One-Time License Activation)",
        body: "We collect only the minimum information required to operate free trials and one-time licenses: the email address you enter for trial or purchase, license activation status, anonymous device slot metadata to enforce your plan's Mac limit, and your selected update channel. Aether is sold as a one-time license with no recurring subscription tracking.",
      },
      {
        title: "3. How macOS Permissions Are Used",
        body: "Aether requests Microphone, Speech Recognition, and Accessibility permissions strictly for the local dictation and hands-free accessibility features you explicitly enable. Aether does not perform remote access or hidden background recording, and you may revoke any permission at any time in macOS System Settings.",
      },
      {
        title: "4. Payment & Transactional Email Providers",
        body: "Paid purchases are processed by Paddle.com as our Merchant of Record. Paddle processes payment details, tax calculation, fraud prevention, invoicing, and refunds under its own privacy policy; we never receive your full payment card number. Transactional license and trial emails are delivered via Resend.",
      },
      {
        title: "5. Data Security & Retention",
        body: "Your app preferences and voice lexicon remain stored locally on your Mac. License and email records are retained only as long as needed to validate your permanent v1 license, support device transfers, and respond to support or refund requests.",
      },
      {
        title: "6. Your Rights & Deletion",
        body: "You can disable individual features in Aether, remove activated Macs under About → Manage License, revoke macOS permissions in System Settings, uninstall the app anytime, or email aether@7caifei.com to request access to or deletion of your trial or license email record.",
      },
      {
        title: "7. Changes & Contact",
        body: "We may update this Privacy Policy as Aether evolves and will post the revised date on this page. For privacy inquiries, contact Jinchang Cai (ProcessZero Team) at aether@7caifei.com.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    description: "Commercial terms, license grant, billing disclosure, and 14-day refund policy for Aether for macOS.",
    intro:
      "Last updated: December 1, 2026. Aether is published and operated by Jinchang Cai (ProcessZero Team), the independent macOS developer behind 7caifei.com and aion.7caifei.com. Aether is distributed directly from aether.7caifei.com, and all paid orders, taxes, invoices, and refunds are processed by Paddle.com as Merchant of Record.",
    sections: [
      {
        title: "1. Acceptance of Terms & Publisher Identity",
        body: "By downloading, installing, or using Aether for macOS, you agree to these Terms of Service. Aether is 100% automated, self-service macOS desktop software with no human-driven services, developed and published by ProcessZero Team (Jinchang Cai), operating under the 7caifei.com product family alongside Aion (aion.7caifei.com) and OneJot (onejot.7caifei.com).",
      },
      {
        title: "2. Software License & Acceptable Use",
        body: "A paid license grants you a non-exclusive, non-transferable right to install and use Aether v1.x on the number of personal or work Macs permitted by your purchased tier (1 Mac for Personal; up to 3 Macs for 3-Mac Pack). You may transfer slots between your own Macs in-app. You may not resell, redistribute, reverse engineer, bypass licensing checks, or use the software for unauthorized access or interference with another person's device.",
      },
      {
        title: "3. Payments, Billing Descriptor & 14-Day Unconditional Refund Policy",
        body: "Aether offers a free in-app trial before purchase, followed by a one-time v1 license purchase with no recurring subscriptions and no human-driven services. Checkout, invoicing, taxes, and refunds are handled by Paddle.com (Merchant of Record). Because Aether shares our verified Paddle developer account with Aion (ProcessZero Team / Jinchang Cai), your card or bank statement may show PADDLE.NET* AION9 or Paddle.com. Every paid purchase includes a 14-day money-back guarantee with no exceptions or conditions (no questions asked)—contact aether@7caifei.com or use your Paddle receipt within 14 days of purchase for a full refund.",
      },
      {
        title: "4. Local-First Accessibility Tool & macOS Permissions",
        body: "Aether is an assistive voice dictation and hands-free accessibility utility that runs locally on your Mac only when explicitly enabled by you using standard macOS permission prompts. Aether does not provide voice cloning, AI voice synthesis, remote desktop control, spyware/monitoring, or unattended third-party automation.",
      },
      {
        title: "5. Release Channels & Device Management",
        body: "Stable and Beta are public release channels switchable inside Aether. Beta builds deliver earlier previews and may carry a lower stability guarantee than Stable. You are responsible for maintaining access to your purchase email and managing active Mac slots under About → Manage License.",
      },
      {
        title: "6. Intellectual Property",
        body: "Aether, its website, documentation, artwork, and code are owned by Jinchang Cai (ProcessZero Team) or its licensors. You retain full ownership of your dictated text, documents, and local settings.",
      },
      {
        title: "7. Disclaimer & Limitation of Liability",
        body: "Aether is provided \"as is\" without warranties of uninterrupted accuracy across every third-party macOS app or acoustic environment. To the fullest extent permitted by applicable law, Jinchang Cai (ProcessZero Team) is not liable for indirect, incidental, special, or consequential damages arising from the use or inability to use the software.",
      },
      {
        title: "8. Modifications & Contact",
        body: "We may update these Terms when product features, pricing terms, or legal requirements change; continued use after updates indicates acceptance. For licensing, support, or refund questions, contact aether@7caifei.com or visit https://www.7caifei.com/.",
      },
    ],
  },
};

const zhHans: SiteCopy = {
  meta: {
    siteName: "Aether",
    defaultDescription:
      "Aether 是一款完全在本地运行的 macOS 语音听写与免手辅助效率工具。支持本机语音听写、应用快捷指令语音触发及可选的 AirPods 头部姿态指针辅助。",
    supportEmail: "aether@7caifei.com",
    brandSubtitle: "macOS 本机语音听写与免手辅助效率工具",
  },
  nav: {
    home: "首页",
    download: "下载",
    pricing: "价格",
    faq: "常见问题",
    beta: "Beta",
    guide: "指南",
    changelog: "更新日志",
  },
  footer: {
    slogan:
      "专为 macOS 打造的本机语音听写与免手辅助效率工具。",
    primaryCta: "下载 Mac 版",
    legal: "法律",
    privacy: "隐私政策",
    terms: "服务条款",
    rights: "Jinchang Cai (ProcessZero Team). All rights reserved.",
    more: "更多",
    contact: "联系",
  },
  home: {
    title: "为 Mac 打造的本机语音听写与免手辅助工具。",
    subtitle:
      "完全在 macOS 本机运行的效率与无障碍辅助工具：支持离线语音听写、常用应用语音快捷操作，以及可选的 AirPods 头部姿态指针辅助。",
    heroTag: "",
    primaryCta: "下载 Mac 版",
    secondaryCta: "查看价格 — $19.99",
    heroFootnote: "要求 macOS 15.0 或更高版本 · 支持免费试用 · 一次买断 · 14 天全额退款",
    betaNote: "想更早拿到新版本？",
    betaLinkLabel: "下载 Beta 版",
    heroPills: ["本机语音听写", "应用语音快捷操作", "可选 AirPods 指针辅助", "100% 本地隐私"],
    heroNotes: [],
    coreTitle: "兼顾本机隐私与舒适体验的 macOS 免手效率工具",
    coreFeatures: [
      {
        title: "本机语音听写与短文本编辑",
        body:
          "调用 Apple 原生 macOS 语音识别，在当前输入框直接听写回复、笔记与短编辑，音频全程在本机处理，不上传云端。",
      },
      {
        title: "语音快捷操作与无障碍导航",
        body: "双手需要休息时，可通过语音触发点击、滚动、撤销或当前前台应用的菜单快捷键，减少重复腕部劳损。",
      },
      {
        title: "可选的 AirPods 头部姿态指针辅助",
        body:
          "连接兼容的 AirPods 后可按需开启平滑头部姿态光标辅助，内置姿态引导与一键重新校准。",
      },
      {
        title: "本地优先隐私 · 一次买断无订阅",
        body:
          "无云端录音上传、不做语音克隆或 AI 声音合成、无远程控制、无按月订阅费。App 内免费试用满意后一次买断，享 14 天退款保障。",
      },
    ],
    experienceTitle: "更适合日常专注与舒适办公的场景",
    experiences: [
      {
        title: "快速回复、速记与短文撰写",
        body:
          "在聊天、笔记或编辑器里自然口述，文字直接落入当前焦点，不打断思路。",
      },
      {
        title: "长文阅读、文档校对与轻度操作",
        body:
          "用语音翻页、触发快捷指令和轻量编辑，缓解长时间高频键鼠带来的手腕疲劳。",
      },
      {
        title: "按需启用的免手指针辅助",
        body:
          "随时开启或关闭 AirPods 头部姿态光标辅助，在需要精细定位时提供额外支持。",
      },
    ],
    releaseTitle: "官网直发已签名 macOS 安装包",
    releaseSubtitle:
      "所有 Stable 与 Beta 安装包均经 Apple 公证签名，直接从 aether.7caifei.com 下载，并支持 App 内检查更新。",
    releaseCards: [
      {
        title: "Stable 正式版通道",
        body:
          "面向大多数用户的稳定正式版本，适合日常高频听写与免手办公。",
      },
      {
        title: "Beta 预览版通道",
        body:
          "按需可选的早期预览版本，用于提前体验语音识别与交互细节改进。",
      },
      {
        title: "App 内自助更新管理",
        body:
          "在 Aether 的 About 页面即可检查更新或在 Stable 与 Beta 通道间自由切换。",
      },
    ],
    systemTitle: "透明、本地优先的 macOS 设计架构",
    systemSubtitle:
      "Aether 将语音识别与辅助功能交互严格保留在你的 Mac 本机，仅在试用/买断授权校验与检查更新时发起最小网络请求。",
    systemCards: [
      {
        title: "原生 macOS 应用",
        body:
          "基于 macOS 15+ 原生语音识别、辅助功能与可选耳机运动传感 API 构建，响应迅速、资源占用低。",
      },
      {
        title: "透明的系统权限控制",
        body:
          "每项 macOS 权限均由用户主动在系统设置中授予，仅在用户主动触发功能时运行，随时可撤回。",
      },
      {
        title: "自助试用与买断授权",
        body:
          "App 内邮箱即可开启免费试用，经 Paddle.com 完成一次买断后在 About → Manage License 自助管理设备。",
      },
    ],
    setupTitle: "三步轻松上手",
    setupSteps: [
      {
        title: "安装到 /Applications 并按需授权",
        body: "将 Aether 拖入 /Applications 后，按需授予麦克风、语音识别与辅助功能权限。",
      },
      {
        title: "先从本机听写开始",
        body: "首次使用建议先试按住说话（Push-to-Talk），确认在任意输入框中流畅出字。",
      },
      {
        title: "按需开启语音快捷键与头控辅助",
        body: "熟悉听写后，可按需开启语音快捷操作或 AirPods 头部姿态指针辅助，并随时使用一键校准。",
      },
    ],
    galleryTitle: "原生 macOS 界面体验",
    galleryBody:
      "权限就绪检查、自定义语音词库、授权设备管理与更新通道切换均集成在同一个原生 Mac 应用中。",
    finalBand:
      "Aether 帮助 Mac 用户借助本机语音听写与免手辅助能力，更舒适高效地完成日常输入与工作。",
    coreTag: "核心能力",
    useTag: "真实场景",
    galleryTag: "原生应用",
    setupTag: "这样开始",
  },
  download: {
    title: "下载 Aether",
    subtitle:
      "Stable 现已正式开放下载，Beta 继续保留给想更早体验变化的用户。",
    tag: "下载",
    stepsTag: "安装步骤",
    stableLabel: "Stable",
    stablePath: manualDownloadURL("stable"),
    stableBody: "适合大多数用户，作为当前默认的公开正式下载入口。",
    betaLabel: "Beta",
    betaPath: manualDownloadURL("beta"),
    betaBody: "给想更早拿到变化的测试者准备，也会更粗糙一些。",
    betaLinkLabel: "下载 Beta 版",
    stepsTitle: "下载后怎么做",
    steps: [
      {
        title: "先放进 /Applications",
        body: "请先把 Aether 拖到 /Applications，再去授予权限，这样系统会记住最终安装路径。",
      },
      {
        title: "先看总览页",
        body: "先看准备情况，把辅助功能、麦克风和语音识别补齐，再开始试功能。",
      },
      {
        title: "先从语音输入开始",
        body: "第一次先用按住说话验证听写流程。确认稳定以后，再开语音控制和头控。",
      },
    ],
    notesTitle: "启动前先确认",
    notes: [
      "请先将 Aether 安装到 /Applications，再授予权限。",
      "Stable 现在已经是默认公开下载入口；Beta 继续提供更早的预览版本。",
      "App 内 About 页面统一管理激活、设备状态和更新。",
    ],
    helpTitle: "如果哪里不对",
    helpItems: [
      "如果权限状态不对，先从 /Applications 重新打开 Aether，再看准备情况。",
      "如果更新失败，先去 About 页面，再尝试手动重新下载。",
      "如果头控感觉不对，先重新校准，再决定要不要继续调整。",
    ],
  },
  pricing: {
    title: "一次买断，长期使用",
    subtitle:
      "先在 App 内免费试用全部核心功能，满意后一次买断永久使用，无月度订阅压力。",
    tag: "价格",
    plans: [
      {
        eyebrow: "先试再用",
        name: "免费试用",
        price: "$0",
        priceNote: "无需绑定信用卡",
        body: "先在自己的 Mac 上实际体验语音输入、语音控制与头控指针，确认顺手再决定。",
        bullets: [
          "完整体验语音输入、语音控制与头控指针",
          "安装后在 App 内输入邮箱即可开始试用",
          "支持填写邀请码获取额外试用时长",
          "已激活/试用状态支持 7 天离线宽限",
        ],
        ctaLabel: "下载并开始试用",
        ctaHref: "/zh-hans/download",
      },
      {
        eyebrow: "最多人选择 · 首发价",
        name: "个人版（1 台 Mac）",
        price: "$19.99",
        priceNote: "一次买断 · v1 永久授权",
        body: "核心能力全部在 macOS 本机运行，无按分钟计费的云端成本，一次买断无订阅。",
        bullets: [
          "包含免费试用全部功能，永久解锁",
          "授权 1 台 Mac（支持随时换机解绑）",
          "自定义语音词库与各应用快捷键控制",
          "免费获取全部 v1.x 更新与邮件支持",
        ],
        ctaLabel: "购买个人版 — $19.99",
        ctaHref: "/zh-hans/download",
        paddlePriceId: PADDLE_PRICE_LIFETIME,
        featured: true,
      },
      {
        eyebrow: "最佳性价比",
        name: "3 台设备包",
        price: "$34.99",
        priceNote: "一次买断 · 最多 3 台 Mac",
        body: "适合同时使用 MacBook 与台式 Mac 的多机工作流，内置自助设备管理。",
        bullets: [
          "包含个人版全部功能，最多激活 3 台 Mac",
          "在 About → Manage License 内自助增删设备",
          "所有已激活设备同享全部 v1.x 更新",
          "优先邮件支持与 Beta 通道抢先体验",
        ],
        ctaLabel: "购买 3 台设备包 — $34.99",
        ctaHref: "/zh-hans/download",
        paddlePriceId: PADDLE_PRICE_BUNDLE,
      },
    ],
    referral: "有朋友的邀请码？在 App 开始试用时填入即可生效。",
    cta: "下载 Mac 版",
    noteTitle: "Paddle 官方收款代理 · 付款后自动发码",
    noteBody:
      "Aether 是 100% 自动化自助 macOS 桌面软件（不包含任何人工交付服务），由独立 macOS 开发者 ProcessZero Team（Jinchang Cai，同时也是 Aion / aion.7caifei.com 的开发者）出品。订单结账、税费、发票与 14 天无条件、无例外全额退款保障均由官方收款代理 Paddle.com（Merchant of Record）安全处理。因共享同一已认证开发者收款主体，你的银行卡账单可能会显示 PADDLE.NET* AION9 或 Paddle.com。付款完成后授权码将自动发送至结账邮箱，在 App 的 About → Manage License 输入即可激活。如有问题请联系 aether@7caifei.com。",
    faqTitle: "定价与授权常见问题",
    faqItems: [
      {
        title: "为什么采用一次买断，而不是按月订阅？",
        body: "Aether 基于 macOS 原生语音识别、辅助功能与 AirPods 头部姿态在本地运行，不产生按分钟计费的云端转写开销，因此采用与 Aion 一致的一次买断制，避免订阅负担。",
      },
      {
        title: "现在怎么开始使用 Aether？",
        body: "下载 DMG 安装包，打开 App 后输入邮箱即可开始免费试用（无需绑卡）。拿到授权码后，在 About → Manage License 中直接输入激活即可。",
      },
      {
        title: "以后换了新 Mac，授权可以迁移吗？",
        body: "可以。在 App 的 About → Manage License 里可以查看当前已激活设备，移除旧设备后即可在新 Mac 上重新激活。",
      },
      {
        title: "断网或离线环境下能正常使用吗？",
        body: "可以。激活或进入试用后，App 会在本地保存授权快照并提供 7 天离线宽限期，临时断网不会打断日常使用。",
      },
    ],
  },
  faq: {
    title: "安装前大家最常问的事",
    subtitle:
      "关于 Aether 如何在 macOS 本机运行、所需权限说明、一次买断授权与 14 天退款保障。",
    tag: "常见问题",
    items: [
      {
        title: "Aether 到底是做什么的工具？",
        body: "Aether 是一款运行在 macOS 本机的语音听写与免手辅助效率工具，支持语音输入文字、语音触发常用应用快捷操作，以及可选的 AirPods 头部姿态指针辅助，所有语音与姿态数据均在本地处理。",
      },
      {
        title: "一定要用 AirPods 吗？",
        body: "不需要。只有当你选择开启可选的“头控指针”辅助功能时才需要兼容的 AirPods；本机语音听写与语音快捷操作使用任意 Mac 内置或外接麦克风即可工作。",
      },
      {
        title: "是不是要一下子把所有功能都打开？",
        body: "不用。建议先体验按住说话（Push-to-Talk）语音听写，再按需开启语音快捷操作或可选的头部姿态指针辅助。",
      },
      {
        title: "为什么会申请这些 macOS 权限？",
        body: "麦克风与语音识别用于本机离线听写，辅助功能权限用于在你的 Mac 上插入听写文字以及响应你主动发起的语音快捷动作（如滚动、点击或应用菜单快捷键）。Aether 不做语音克隆或 AI 声音合成，也不提供远程控制、无人值守后台自动化或云端录音上传。",
      },
      {
        title: "正式版（Stable）和 Beta 能切换吗？",
        body: "可以。大多数用户推荐使用 Stable 正式版；如需提前体验新改进，可在 App 内 About 页面随时切换至 Beta 通道。",
      },
      {
        title: "激活和更新去哪里管理？",
        body: "都在 App 里的 About 页面，可一站式管理免费试用、授权码激活、已激活设备名额与版本更新。",
      },
      {
        title: "有退款期吗？银行账单会显示什么名称？",
        body: "有。所有付费买断授权均提供 14 天全额退款保障（由官方收款代理 Paddle.com 处理）。因 Aether 与 Aion 同属独立开发者 Jinchang Cai（ProcessZero Team）的已认证 Paddle 商户账户，银行账单可能显示 PADDLE.NET* AION9 或 Paddle.com。购买后 14 天内联系 aether@7caifei.com 即可全额退款。",
      },
      {
        title: "如果安装或权限状态异常，先看哪里？",
        body: "先确认 Aether 已移入 /Applications，重新打开 App 后在总览页检查权限就绪状态即可。",
      },
    ],
  },
  beta: {
    title: "Beta 有，但它不是大多数人的默认入口。",
    subtitle:
      "只有当你想更早体验变化，并且可以接受更粗糙的版本时，再使用 Beta。大多数人先下载普通版就够了。",
    tag: "Beta",
    bullets: ["比普通版更早拿到变化", "使用单独下载地址", "可以在 App 内切换", "更适合愿意帮忙测试的人"],
    cautionTitle: "谁应该用 Beta",
    cautionBody:
      "如果你更在意更早拿到交互变化，可以选择 Beta；如果你更在意日常稳定性，Stable 仍然是默认推荐。",
    reportTitle: "出问题时发什么",
    reportBody:
      "请带上 App 版本、更新渠道、你当时想做什么，如果能附一张截图或日志片段会更快定位问题。",
  },
  guide: {
    title: "使用指南",
    description: "先正确安装 Aether，再按最简单的顺序开始使用。",
    intro:
      "这份指南是给第一次使用 Aether 的普通用户写的。先处理权限，再试语音输入，接着试语音控制，最后再开头控指针。",
    sections: [
      {
        title: "安装到 /Applications",
        body: "先把 Aether 移到 /Applications，再授予权限，这样辅助功能、麦克风和语音识别授权会绑定到稳定路径。",
      },
      {
        title: "先看准备情况",
        body: "打开总览页，先确认准备情况里的辅助功能、麦克风、语音识别和输入设备是否都已就绪。",
      },
      {
        title: "先试语音输入",
        body: "如果你不确定怎么开始，先用按住说话验证最基础的听写流程，确认输入框里能正常出字。",
      },
      {
        title: "再试语音控制",
        body: "语音输入稳定以后，再开语音控制，先用点击、滚动、拖拽和撤销这类简单命令。",
      },
      {
        title: "最后再开头控指针",
        body: "头控更适合放在最后启用；如果光标偏移，用姿态引导或校准动作把它拉回正位。",
      },
      {
        title: "账户和更新都放在 About",
        body: "试用、激活、设备管理，以及 Stable / Beta 切换都在 About 页面完成。",
      },
    ],
  },
  changelog: {
    title: "正式版更新日志",
    description: "Aether macOS 正式版对外发布记录。",
    intro: "Aether macOS 公开正式版（Stable）的完整发布历史。",
    stableLabel: "正式版",
    betaLabel: "Beta",
    emptyTitle: "最新正式版发布记录",
    emptyBody: "可前往下载页获取最新已签名的 macOS Stable 正式版本。",
  },
  betaChangelog: {
    title: "Beta 更新日志",
    description: "Aether macOS 公开测试版的发布记录。",
    intro: "Aether macOS 公开 Beta 预览版的发布历史与改进记录。",
    stableLabel: "正式版",
    betaLabel: "Beta",
    emptyTitle: "最新 Beta 版发布记录",
    emptyBody: "可前往 Beta 页面获取最新已签名的 macOS Beta 预览版本。",
  },
  privacy: {
    title: "隐私政策",
    description: "Aether 如何在 macOS 本机处理语音与姿态数据，以及授权激活所需的最小服务信息。",
    intro:
      "最后更新：2026 年 12 月 1 日。Aether 由独立 macOS 开发者 Jinchang Cai（ProcessZero Team，7caifei.com 与 aion.7caifei.com 运营者）开发与运营。Aether 是一款本地优先的 macOS 语音听写与免手辅助效率工具。本政策说明哪些数据留在你的 Mac 本机、权限用途，以及免费试用与一次买断授权所需的最小服务数据。",
    sections: [
      {
        title: "1. 本机处理（语音、听写与头部姿态）",
        body: "语音听写、语音快捷指令匹配与可选的 AirPods 头部姿态指针辅助均基于 macOS 原生能力在你的 Mac 本机运行。Aether 不做语音克隆或 AI 声音合成，不会将你的语音音频、听写文本、按键内容、文档或工作区文件上传至我们的服务器。",
      },
      {
        title: "2. 我们收集的最小数据（试用与一次买断激活）",
        body: "我们仅收集运行免费试用与一次买断授权所需的最小信息：你主动填写的试用或购买邮箱、授权激活状态、用于核验设备名额上限的匿名设备标识，以及所选更新通道。Aether 为一次买断软件，不涉及持续订阅扣费追踪。",
      },
      {
        title: "3. macOS 系统权限用途",
        body: "Aether 仅为你主动开启的本地语音听写和免手辅助功能申请麦克风、语音识别与辅助功能权限，不具备远程控制或静默后台录音功能。你随时可在 macOS 系统设置中撤回任意权限。",
      },
      {
        title: "4. 支付与事务邮件服务商",
        body: "付费订单由官方收款代理 Paddle.com（Merchant of Record）处理，负责结账、税费计算、防欺诈、开票与退款，遵循 Paddle 隐私政策；我们不会获取你的完整银行卡号。授权码与试用邮件通过 Resend 发送。",
      },
      {
        title: "5. 数据安全与保留期限",
        body: "你的应用偏好与自定义语音词库保存在 Mac 本机。邮箱与授权记录仅在验证 v1 永久授权、支持换机迁移及处理售后退款所需期间内保留。",
      },
      {
        title: "6. 你的权利与数据删除",
        body: "你可以随时在 App 内关闭单项功能、在 About → Manage License 解绑设备、在系统设置中撤回权限或卸载软件，也可以发邮件至 aether@7caifei.com 请求查询或删除你的试用/授权邮箱记录。",
      },
      {
        title: "7. 政策更新与联系方式",
        body: "如产品功能或合规要求变化，我们会更新本页面并标注最新日期。如有隐私相关问题，请联系 Jinchang Cai（ProcessZero Team）：aether@7caifei.com。",
      },
    ],
  },
  terms: {
    title: "服务条款",
    description: "Aether for macOS 的软件许可、合理使用、账单说明与 14 天退款条款。",
    intro:
      "最后更新：2026 年 12 月 1 日。Aether 由独立 macOS 开发者 Jinchang Cai（ProcessZero Team，同时运营 7caifei.com 与 aion.7caifei.com）出品，经 aether.7caifei.com 直接分发；所有付费订单、税费、发票与退款均由官方收款代理 Paddle.com（Merchant of Record）处理。",
    sections: [
      {
        title: "1. 条款接受与发行主体",
        body: "下载、安装或使用 Aether for macOS 即表示你同意本服务条款。Aether 为 100% 自动化自助 macOS 桌面软件（不包含任何人工交付服务），由 ProcessZero Team（Jinchang Cai）开发与发行，隶属于 7caifei.com 独立软件产品家族（同系列包括 Aion / aion.7caifei.com 与 OneJot / onejot.7caifei.com）。",
      },
      {
        title: "2. 软件许可与合理使用",
        body: "付费买断授权授予你在所购方案名额内（个人版 1 台 Mac；3 台设备包最多 3 台 Mac）安装和使用 Aether v1.x 的非独占、不可转让许可，可在你本人的设备间自助换机迁移。禁止转售、再分发、逆向工程、绕过授权校验，或将本软件用于未经授权访问、干扰他人设备等违规用途。",
      },
      {
        title: "3. 付款、账单显示与 14 天无条件全额退款政策",
        body: "Aether 提供 App 内免费试用，满意后可一次买断 v1 永久授权，无续费订阅且不含任何人工交付服务。结账、开票、税费与退款均由 Paddle.com（Merchant of Record）处理。因与 Aion 共享同一已认证开发者 Paddle 账户（ProcessZero Team / Jinchang Cai），你的银行卡账单可能显示 PADDLE.NET* AION9 或 Paddle.com。所有付费订单均享有购买后 14 天无条件、无例外全额退款保障（no questions asked），请联系 aether@7caifei.com 或通过 Paddle 账单申请。",
      },
      {
        title: "4. 本地辅助效率工具与系统权限",
        body: "Aether 是一款仅在用户主动授权并启用的前提下在 Mac 本机运行的语音听写与免手无障碍辅助工具，不提供语音克隆、AI 声音合成、远程桌面控制、监控软件或无人值守第三方自动化服务。",
      },
      {
        title: "5. 更新渠道与设备管理",
        body: "Stable 与 Beta 均为公开更新渠道，可在 App 内切换；Beta 通道用于提前预览改进，稳定性保证低于 Stable。用户需妥善维护购码邮箱并在 About → Manage License 自行管理设备名额。",
      },
      {
        title: "6. 知识产权",
        body: "Aether 应用、官网、文档、视觉资源及代码版权归 Jinchang Cai（ProcessZero Team）或其许可方所有；你对自己听写的文本、文档与本地配置保留全部所有权。",
      },
      {
        title: "7. 免责声明与责任限制",
        body: "Aether 按“现状”提供，不保证在所有第三方 macOS 应用或复杂声学环境中始终零误差。在适用法律允许的最大范围内，Jinchang Cai（ProcessZero Team）不对因使用或无法使用本软件导致的间接、附带、特殊或后果性损失承担责任。",
      },
      {
        title: "8. 条款变更与联系方式",
        body: "当产品能力、价格条款或法规要求发生变化时，我们可能更新本条款；更新后继续使用即视为同意。如有授权、技术支持或退款需求，请联系 aether@7caifei.com 或访问 https://www.7caifei.com/。",
      },
    ],
  },
};

export function getSiteCopy(lang: string): SiteCopy {
  return lang === "zh-hans" ? zhHans : en;
}
