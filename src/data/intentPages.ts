import type { SupportedLang } from "./siteCopy";

export type IntentPageKey =
  | "compareDictation"
  | "offlineDictation"
  | "airpodsHeadTracking";

export interface IntentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ComparisonTable {
  heading: string;
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface IntentPageContent {
  slug: string;
  tag: string;
  title: string;
  metaDescription: string;
  summary: string;
  byline: string;
  methodologyNote?: string;
  quickFacts: Array<{ label: string; value: string }>;
  comparisonTable?: ComparisonTable;
  sections: IntentSection[];
  fitComparison: {
    heading: string;
    goodFitTitle: string;
    goodFitItems: string[];
    otherToolTitle: string;
    otherToolItems: string[];
  };
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
  ctaHeading: string;
  ctaBody: string;
  relatedHeading: string;
  relatedKeys: IntentPageKey[];
  datePublished: string;
  dateModified: string;
}

const enPages: Record<IntentPageKey, IntentPageContent> = {
  compareDictation: {
    slug: "/compare/aether-vs-dictation-apps",
    tag: "Comparison",
    title: "Aether vs Cloud Dictation Apps & Built-in macOS Dictation",
    metaDescription:
      "Compare Aether ($19.99 one-time, 100% local on-device macOS voice dictation + spoken shortcuts + optional AirPods head pointer) against cloud subscription dictation apps and built-in macOS Dictation.",
    summary:
      "Aether is built for Mac users who want private on-device dictation, spoken app shortcuts, and optional AirPods head-motion cursor assistance for a one-time $19.99 license—without sending audio to cloud servers or paying a recurring monthly dictation fee.",
    byline:
      "By Jinchang Cai (runking) · Creator of Aether at ProcessZero Team · Verified 2026-12-01",
    methodologyNote:
      "How we compare: This page contrasts architectural categories (local native macOS dictation + accessibility vs metered cloud AI dictation subscriptions vs built-in Apple tools) based on documented macOS capabilities and public pricing structures as of December 1, 2026. No affiliate links are used.",
    quickFacts: [
      { label: "Processing", value: "100% local on-device (Apple Speech & macOS APIs)" },
      { label: "Pricing model", value: "$19.99 one-time (1 Mac) · $34.99 (3 Macs) · Free trial" },
      { label: "Extra capabilities", value: "Voice Lexicon, App Shortcuts & optional AirPods Head Pointer" },
      { label: "Refund policy", value: "14-day unconditional refund via Paddle.com" },
    ],
    comparisonTable: {
      heading: "How do Mac voice dictation options compare side by side?",
      caption:
        "Architectural comparison between Aether, cloud AI dictation subscriptions, and built-in macOS Dictation / Voice Control.",
      columns: [
        "Dimension",
        "Aether",
        "Cloud AI Dictation Apps (e.g. Wispr Flow / cloud tiers)",
        "Built-in macOS Dictation",
        "Built-in macOS Voice Control",
      ],
      rows: [
        [
          "Where audio is processed",
          "On-device on your Mac via Apple native speech recognition; zero server audio upload",
          "Typically uploads audio to cloud inference APIs for transcription and LLM rewriting",
          "On-device on Apple Silicon for supported languages; basic system integration",
          "On-device via macOS Accessibility",
        ],
        [
          "Pricing model",
          "Free in-app trial, then $19.99 one-time (1 Mac) or $34.99 (3 Macs)",
          "Recurring monthly or annual subscription (often $8–$15+/month)",
          "Free with macOS",
          "Free with macOS",
        ],
        [
          "Custom lexicon & per-app shortcuts",
          "Built-in Voice Lexicon + frontmost App Shortcuts in one native menu-bar app",
          "Varies by app; focused mainly on AI text rewriting rather than pointer/app ergonomics",
          "Limited vocabulary control; no per-app voice shortcut launcher",
          "Custom commands available, but setup is buried inside System Settings",
        ],
        [
          "Hands-free cursor assistance",
          "Optional AirPods head-motion pointer with posture calibration & instant recenter",
          "Not included",
          "Not included",
          "Grid/overlay clicks or camera-based Head Pointer (no AirPods motion tracking)",
        ],
        [
          "Offline readiness",
          "Local speech & controls + 7-day offline license grace window",
          "Requires active internet for cloud models",
          "Works offline once system language pack is downloaded",
          "Works offline",
        ],
        [
          "Voice cloning / AI voice synthesis",
          "Explicitly none (speech-to-text & accessibility only)",
          "Not standard, though cloud audio retention policies vary",
          "None",
          "None",
        ],
      ],
    },
    sections: [
      {
        heading: "What makes Aether different from cloud dictation subscriptions?",
        paragraphs: [
          "Most modern AI dictation startups stream microphone recordings to remote servers so they can run large cloud speech and LLM rewrite models. That requires ongoing per-minute API spend, which is why those tools charge recurring monthly subscriptions and ask you to trust remote servers with confidential messages, source code notes, or client work.",
          "Aether takes the opposite architecture: it stays strictly on your Mac using macOS 15+ native Speech Recognition, Accessibility, and optional headphone motion frameworks. Because there is no metered cloud transcription pipeline behind every sentence you speak, Aether keeps your voice private and sells as a simple one-time v1 license.",
        ],
      },
      {
        heading: "Why choose Aether instead of only built-in macOS Dictation?",
        paragraphs: [
          "Apple's built-in macOS Dictation is a solid baseline if you only dictate a short phrase occasionally. Where everyday Mac users hit friction is switching seamlessly between dictation, custom terminology, app-level spoken actions, and ergonomic hands-free navigation.",
        ],
        bullets: [
          "Push-to-Talk and deliberate trigger controls reduce accidental background capture.",
          "Voice Lexicon lets you tune domain terms, product names, and personal vocabulary in one place.",
          "App Shortcuts map short spoken phrases to everyday frontmost app menu shortcuts, scrolling, clicking, and undo.",
          "Optional AirPods Head Pointer adds smooth head-motion cursor assistance with one-step recentering when your wrists need a break.",
        ],
      },
      {
        heading: "How much does Aether cost and how long does setup take?",
        paragraphs: [
          "Setup takes under 3 minutes: drag the notarized DMG into /Applications, confirm Microphone, Speech Recognition, and Accessibility readiness on the Overview screen, and test Push-to-Talk in any active text box.",
          "You can start a full-feature free trial inside the app using just your email (no credit card required). After testing on your own Mac, Personal (1 Mac) is $19.99 one-time and the 3-Mac Pack is $34.99 one-time—both backed by a 14-day unconditional money-back guarantee through Paddle.com.",
        ],
      },
    ],
    fitComparison: {
      heading: "Should you choose Aether or a different Mac dictation tool?",
      goodFitTitle: "Choose Aether if you want:",
      goodFitItems: [
        "100% local on-device voice dictation with zero cloud audio upload.",
        "One-time ownership ($19.99 / $34.99) instead of another monthly AI subscription.",
        "Dictation combined with spoken app shortcuts and optional AirPods head-tracking pointer.",
        "A lightweight native macOS 15+ app with transparent permissions and 14-day unconditional refund.",
      ],
      otherToolTitle: "Another tool may fit better if you need:",
      otherToolItems: [
        "Heavy cloud LLM rewriting that turns messy rough speech into long-form polished essays via remote servers.",
        "Cross-platform sync across Windows, Linux, or mobile dictation keyboards.",
        "Support for older macOS versions prior to macOS 15.0.",
      ],
    },
    faqHeading: "Comparison FAQ",
    faqs: [
      {
        question: "Does Aether upload my voice audio to OpenAI or cloud transcription servers?",
        answer:
          "No. Aether processes voice dictation, spoken shortcuts, and optional AirPods head motion locally on your Mac using native macOS frameworks. It does not upload voice recordings or dictated text to our servers.",
      },
      {
        question: "Do I need AirPods to use Aether for voice dictation?",
        answer:
          "No. AirPods (or compatible head-tracking headphones) are only needed if you choose to enable the optional Head Pointer feature. Voice dictation and spoken shortcuts work with any built-in or external Mac microphone.",
      },
      {
        question: "Is Aether a subscription or a one-time purchase?",
        answer:
          "Aether is a one-time purchase for v1 ($19.99 for 1 Mac or $34.99 for up to 3 Macs), following a free in-app trial with no credit card required.",
      },
      {
        question: "Does Aether do voice cloning or AI voice generation?",
        answer:
          "No. Aether is strictly a local speech-to-text dictation and hands-free accessibility utility. It does not perform voice cloning or AI speech synthesis.",
      },
    ],
    ctaHeading: "Test Aether locally on your own Mac before deciding",
    ctaBody:
      "Download the signed macOS DMG, start the free in-app trial with your email, and verify how on-device dictation, spoken shortcuts, and optional AirPods head tracking feel in your real apps.",
    relatedHeading: "Explore specific Aether workflows",
    relatedKeys: ["offlineDictation", "airpodsHeadTracking"],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },

  offlineDictation: {
    slug: "/use-cases/offline-mac-voice-dictation",
    tag: "Use Case · Private Dictation",
    title: "Private On-Device Voice Dictation for Mac (No Cloud Upload, No Subscription)",
    metaDescription:
      "Dictate notes, messages, and drafts into any Mac app using on-device macOS speech recognition with custom Voice Lexicon, Push-to-Talk, and a $19.99 one-time license.",
    summary:
      "Aether gives macOS 15+ users fast, private voice-to-text dictation in any active text field—processed locally on your Mac with custom Voice Lexicon support, Push-to-Talk control, and zero monthly subscription.",
    byline:
      "By Jinchang Cai (runking) · Creator of Aether at ProcessZero Team · Verified 2026-12-01",
    quickFacts: [
      { label: "Who it is for", value: "Developers, writers, founders & privacy-conscious Mac users" },
      { label: "Audio privacy", value: "Zero cloud audio recording or server upload" },
      { label: "System requirement", value: "macOS 15.0+ with any built-in or external Mac mic" },
      { label: "Cost", value: "Free trial · $19.99 one-time (1 Mac) · $34.99 (3 Macs)" },
    ],
    sections: [
      {
        heading: "What is on-device voice dictation in Aether?",
        paragraphs: [
          "On-device voice dictation lets you speak naturally and insert text directly into whichever Mac app currently has focus—whether that is Slack, Mail, Notes, Notion, Cursor, Xcode, or a browser tab—without routing your microphone stream through third-party transcription servers.",
          "Aether builds on Apple's native macOS Speech Recognition and Accessibility APIs, pairing them with a dedicated Push-to-Talk workflow, custom Voice Lexicon, and per-app spoken shortcuts so dictation fits real daily desktop work.",
        ],
      },
      {
        heading: "Who benefits most from local-first Mac dictation?",
        paragraphs: [
          "Speaking is often faster and less tiring than typing long replies, meeting notes, or AI prompts—especially when you work with confidential information that cannot leave your machine.",
        ],
        bullets: [
          "Software engineers & technical writers who want a custom Voice Lexicon for framework names, project terms, and commands without sending proprietary context to a cloud API.",
          "Founders, PMs, and operators replying to high volumes of chat messages and emails while keeping keyboard fatigue low.",
          "Users on flights, trains, or restricted corporate networks who need reliable dictation with a 7-day offline entitlement grace window.",
          "Subscription-fatigued Mac users who prefer paying $19.99 once for a native tool rather than $10–$15 every month.",
        ],
      },
      {
        heading: "How does setup work and how long does it take?",
        paragraphs: [
          "Most users finish setup in 2–3 minutes following Aether's built-in Overview readiness checklist:",
        ],
        bullets: [
          "1. Download the notarized DMG and drag Aether into /Applications so macOS binds permissions to the final app path.",
          "2. Grant the standard macOS Microphone, Speech Recognition, and Accessibility permissions you choose to use.",
          "3. Start with Push-to-Talk in any text box, then add custom terms in Voice Lexicon as you encounter specialized vocabulary.",
        ],
      },
      {
        heading: "What happens to your data and license offline?",
        paragraphs: [
          "Your voice audio, dictated text, and custom Voice Lexicon stay on your Mac. The only lightweight network calls Aether performs are optional trial/license activation and update checks—and once activated or trialing, a local entitlement snapshot provides a 7-day offline grace window so temporary disconnects never interrupt dictation.",
        ],
      },
    ],
    fitComparison: {
      heading: "Is Aether's local dictation right for your workflow?",
      goodFitTitle: "Great fit when you want:",
      goodFitItems: [
        "Private voice-to-text across any Mac app without cloud audio storage.",
        "Push-to-Talk precision so ambient room noise never triggers unwanted typing.",
        "Custom Voice Lexicon + optional spoken shortcuts in one native app.",
        "One-time purchase ($19.99 for 1 Mac, $34.99 for 3 Macs) with 14-day refund.",
      ],
      otherToolTitle: "Consider alternatives if you need:",
      otherToolItems: [
        "Cloud-hosted LLM rewriting that heavily paraphrases or translates long recordings on remote GPUs.",
        "Batch audio file transcription of multi-hour podcasts or video interviews (Aether is designed for live desktop dictation, not offline media-file transcription).",
      ],
    },
    faqHeading: "Offline Mac Dictation FAQ",
    faqs: [
      {
        question: "Which Mac apps can I dictate into with Aether?",
        answer:
          "Aether inserts dictated text into any standard active macOS text field across browsers, messaging apps, editors, note tools, and native apps once Accessibility permission is granted.",
      },
      {
        question: "Does Aether work without AirPods?",
        answer:
          "Yes. Voice dictation and spoken shortcuts work with your MacBook's built-in microphone, Studio Display mic, or any USB/Bluetooth microphone. AirPods are only needed if you turn on the optional Head Pointer.",
      },
      {
        question: "Can I use Aether while traveling without Wi-Fi?",
        answer:
          "Yes. On-device dictation runs locally on macOS, and once your trial or one-time license is active, Aether maintains a 7-day offline grace window.",
      },
      {
        question: "How does licensing work if I buy a new Mac later?",
        answer:
          "Every license is transferable. Open About → Manage License inside Aether to deactivate an old Mac slot and activate your new Mac anytime.",
      },
    ],
    ctaHeading: "Try private on-device dictation on your Mac today",
    ctaBody:
      "Start a free in-app trial with zero credit card required, or unlock Personal (1 Mac) permanently for $19.99 with a 14-day unconditional refund guarantee.",
    relatedHeading: "Related Aether guides & comparisons",
    relatedKeys: ["compareDictation", "airpodsHeadTracking"],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },

  airpodsHeadTracking: {
    slug: "/use-cases/airpods-head-tracking-mac",
    tag: "Use Case · Hands-Free Ergonomics",
    title: "Hands-Free Mac Control with Spoken Shortcuts & Optional AirPods Head Pointer",
    metaDescription:
      "Reduce wrist strain on macOS 15+ by combining spoken app shortcuts with optional AirPods head-motion cursor assistance, posture calibration, and instant recenter.",
    summary:
      "Aether pairs spoken accessibility shortcuts (click, scroll, undo, app menu actions) with an optional AirPods head-motion pointer so Mac users can read, browse, and navigate comfortably while giving their hands and wrists a break.",
    byline:
      "By Jinchang Cai (runking) · Creator of Aether at ProcessZero Team · Verified 2026-12-01",
    quickFacts: [
      { label: "Core workflow", value: "Spoken shortcuts + optional AirPods head-motion pointer" },
      { label: "Ergonomic benefit", value: "Less repetitive trackpad/mouse reach during reading & review" },
      { label: "Hardware required", value: "macOS 15.0+; compatible AirPods only for Head Pointer" },
      { label: "Safety & control", value: "Posture calibration, instant recenter & explicit toggles" },
    ],
    sections: [
      {
        heading: "How does AirPods head tracking work on Mac with Aether?",
        paragraphs: [
          "Compatible AirPods contain built-in inertial motion sensors exposed through Apple's native headphone motion APIs on macOS. When you opt into Aether's Head Pointer, subtle natural head movements smoothly guide cursor assistance across your display—all computed locally on your Mac without needing a webcam stare-lock.",
          "Because posture shifts naturally while you work, Aether includes built-in posture calibration and an instant recenter action so the pointer always feels aligned without fighting drift.",
        ],
      },
      {
        heading: "Why combine spoken shortcuts with optional Head Pointer?",
        paragraphs: [
          "Head motion alone is great for pointing, while voice excels at discrete commands and text entry. Aether lets you turn on each layer independently so you never feel overwhelmed:",
        ],
        bullets: [
          "Voice Input: dictate replies, notes, and search queries without reaching back to the keyboard.",
          "Voice Control & App Shortcuts: trigger click, scroll, undo, or frontmost app menu shortcuts by speaking short phrases.",
          "Head Pointer & Head Gestures (Optional): guide the cursor smoothly while reading long docs, reviewing PRs, or resting tired wrists.",
        ],
      },
      {
        heading: "What is the recommended onboarding order?",
        paragraphs: [
          "Turning on every hands-free control at once makes troubleshooting harder. Aether is intentionally designed for gradual, stress-free adoption:",
        ],
        bullets: [
          "Step 1 — Verify Push-to-Talk voice dictation in a plain text editor first.",
          "Step 2 — Enable spoken shortcuts and test safe actions like scroll, click, and undo.",
          "Step 3 — Pair compatible AirPods, run posture calibration, and enable Head Pointer last—using instant recenter whenever you change seating position.",
        ],
      },
      {
        heading: "Is this remote control or unattended automation?",
        paragraphs: [
          "No. Every action in Aether is strictly local and explicitly user-initiated on your own Mac through standard macOS Accessibility, Microphone, and Speech Recognition permissions. You can toggle off Voice Input, Voice Control, or Head Pointer individually at any moment.",
        ],
      },
    ],
    fitComparison: {
      heading: "Who gets the most value from Aether's hands-free mode?",
      goodFitTitle: "Ideal if you:",
      goodFitItems: [
        "Experience wrist, forearm, or shoulder fatigue from long trackpad/mouse sessions.",
        "Spend hours reading documentation, reviewing code, or triaging messages and want ergonomic scroll/click/dictation.",
        "Already own compatible AirPods and want local head-motion cursor support without camera-based tracking.",
      ],
      otherToolTitle: "Not designed for:",
      otherToolItems: [
        "Fast-twitch gaming or pixel-level vector illustration where a mouse/tablet remains superior.",
        "Unattended background scripting or remote desktop access across other people's machines.",
      ],
    },
    faqHeading: "Hands-Free & AirPods Head Pointer FAQ",
    faqs: [
      {
        question: "Which headphones work with Aether's Head Pointer?",
        answer:
          "Aether uses Apple's native macOS headphone motion APIs, so AirPods models that support spatial head tracking on macOS 15+ work with the optional Head Pointer. Voice dictation and spoken shortcuts work with any Mac microphone.",
      },
      {
        question: "What should I do if the cursor feels off-center after I move in my chair?",
        answer:
          "Trigger Aether's instant recenter action (or open the posture guide) before adjusting sensitivity—recentering immediately resets the neutral head position.",
      },
      {
        question: "Can I use spoken shortcuts without enabling Head Pointer?",
        answer:
          "Yes. Voice Input, Voice Control / App Shortcuts, and Head Pointer each have independent toggles so you only run what fits your moment.",
      },
      {
        question: "Is Head Pointer included in the $19.99 Personal license?",
        answer:
          "Yes. Both the Free Trial and the one-time Personal ($19.99) and 3-Mac Pack ($34.99) licenses include Voice Input, Voice Control, App Shortcuts, Voice Lexicon, and optional AirPods Head Pointer.",
      },
    ],
    ctaHeading: "Give your hands a break—try Aether free on macOS 15+",
    ctaBody:
      "Install the notarized DMG, start your free in-app trial with your email, and test Push-to-Talk dictation, spoken shortcuts, and optional AirPods Head Pointer at your own pace.",
    relatedHeading: "Learn more about Aether",
    relatedKeys: ["compareDictation", "offlineDictation"],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

const zhPages: Record<IntentPageKey, IntentPageContent> = {
  compareDictation: {
    slug: "/zh-hans/compare/aether-vs-dictation-apps",
    tag: "方案对比",
    title: "Aether 对比云端语音输入工具与 macOS 自带听写",
    metaDescription:
      "全面对比 Aether（$19.99 一次买断、100% 本地语音听写 + 语音应用快捷键 + 可选 AirPods 头部指针）与云端订阅制语音工具、macOS 自带听写及语音控制的差异。",
    summary:
      "如果你希望在 Mac 上获得「纯本地隐私听写 + 语音触发应用快捷键 + 可选 AirPods 头部指针辅助」，且不想把录音传到云端或按月付订阅费，Aether（个人版 $19.99 一次买断）就是为此设计的原生工具。",
    byline:
      "作者：Jinchang Cai (runking) · ProcessZero Team / Aether 开发者 · 核验日期 2026-12-01",
    methodologyNote:
      "对比说明：本页基于 2026 年 12 月 1 日的公开产品形态与 macOS 原生能力，从架构维度客观对比「本地原生听写+辅助操控」「云端订阅制 AI 语音输入」与「macOS 系统自带能力」。页面不含任何联盟推广链接。",
    quickFacts: [
      { label: "语音处理方式", value: "100% 本地端侧（macOS 原生语音与辅助功能 API）" },
      { label: "收费模式", value: "应用内免费试用 · 个人版 $19.99 买断 · 3 设备包 $34.99" },
      { label: "差异化能力", value: "自定义语音词库、分应用语音快捷键与可选 AirPods 头部指针" },
      { label: "退款保障", value: "Paddle.com 14 天无条件全额退款" },
    ],
    comparisonTable: {
      heading: "Mac 语音听写与免手操控方案横向对比",
      caption:
        "从隐私架构、费用模式、快捷键与免手交互、离线可用性对比 4 类常见方案。",
      columns: [
        "对比维度",
        "Aether",
        "云端 AI 语音订阅工具（如 Wispr Flow 等云端档）",
        "macOS 自带听写",
        "macOS 自带语音控制",
      ],
      rows: [
        [
          "音频处理位置",
          "全程留在你的 Mac 本地，借助 Apple 原生语音识别，零录音上传",
          "通常需将音频上传至云端服务器进行识别与大模型改写",
          "支持端侧识别，但定位为基础系统输入",
          "系统端侧本地运行",
        ],
        [
          "价格与所有权",
          "应用内免费试用，之后 $19.99 一次买断（1 台 Mac）或 $34.99（3 台）",
          "按月或按年持续订阅（常见 $8–$15+/月）",
          "随 macOS 免费内置",
          "随 macOS 免费内置",
        ],
        [
          "自定义词库与分应用快捷键",
          "内置语音词库 + 前台应用语音快捷键，统一在轻量原生应用中管理",
          "侧重云端文本润色，通常不包含指针/桌面人体工学控制",
          "自定义词库与分应用语音动作能力较弱",
          "支持自定义命令，但配置分散在系统设置深层菜单中",
        ],
        [
          "免手指针辅助",
          "可选 AirPods 头部运动指针，支持姿态校准与一键回中",
          "不支持",
          "不支持",
          "仅支持网格/摄像头头部指针，不支持 AirPods 头部传感",
        ],
        [
          "离线可用性",
          "本地听写与控制 + 激活后 7 天离线宽限期",
          "强依赖实时网络连接云端模型",
          "下载系统离线语言包后可用",
          "可离线使用",
        ],
        [
          "声音克隆 / AI 语音合成",
          "明确不包含（仅做语音转文字与无障碍辅助）",
          "各厂商音频留存与训练政策不一",
          "无",
          "无",
        ],
      ],
    },
    sections: [
      {
        heading: "Aether 和云端订阅制语音输入工具有什么本质区别？",
        paragraphs: [
          "大多数新兴 AI 语音输入工具会把麦克风录音实时上传到云端，调用大模型做转写和二次改写。因为每分钟都在消耗云端算力成本，它们普遍采用按月扣费的订阅制，同时意味着你的工作沟通、代码思路或私密笔记录音必须经过第三方服务器。",
          "Aether 选择了完全相反的本地原生路线：基于 macOS 15+ 原生语音识别、辅助功能和可选耳机运动传感接口在你的 Mac 上就地完成处理。没有按分钟计费的云端管线，因此既能守住录音隐私，也能采用一次买断制。",
        ],
      },
      {
        heading: "既然 macOS 自带听写，为什么还需要 Aether？",
        paragraphs: [
          "如果你只是偶尔听写一两句话，macOS 自带听写已经够用。但一旦你想把语音真正融入日常 Mac 工作流，很快就会遇到误触发、专业词识别不准、说完话还得伸手点菜单和滚屏的割裂感：",
        ],
        bullets: [
          "按住说话（Push-to-Talk）等明确触发方式，避免环境杂音误输入。",
          "内置语音词库（Voice Lexicon），集中维护产品名、技术术语与常用专词。",
          "分应用语音快捷键（App Shortcuts），用简短口令触发点击、滚动、撤销或当前应用的常用菜单动作。",
          "可选 AirPods 头部指针与一键回中，在阅读长文或手腕疲劳时顺滑衔接光标定位。",
        ],
      },
      {
        heading: "价格怎么算？上手需要多久？",
        paragraphs: [
          "从下载到跑通通常不到 3 分钟：将经过公证的 DMG 拖入 `/Applications`，在概览页核对麦克风、语音识别和辅助功能权限，先用按住说话测试一次听写即可。",
          "应用内填写邮箱即可开启全功能免费试用（无需绑定信用卡）。确认适合自己的 Mac 工作流后，个人版（1 台 Mac）一次买断 $19.99，3 设备包 $34.99，均通过 Paddle.com 提供 14 天无条件全额退款保障。",
        ],
      },
    ],
    fitComparison: {
      heading: "你应该选 Aether 还是其他方案？",
      goodFitTitle: "以下情况非常适合选择 Aether：",
      goodFitItems: [
        "在意隐私，要求语音与文本全程留在 Mac 本地、不上传云端服务器。",
        "不想再增加一个按月扣费的 AI 订阅，更认可一次买断（$19.99 / $34.99）。",
        "除了听写，还想用语音触发应用快捷键，或在需要时开启 AirPods 头部指针缓解手腕压力。",
        "使用 macOS 15.0 及以上系统，偏好轻量原生体验和 14 天无条件退款。",
      ],
      otherToolTitle: "以下情况其他工具可能更适合你：",
      otherToolItems: [
        "你需要云端大模型把杂乱口语深度改写、扩写成完整长文邮件或文章。",
        "你需要跨 Windows、Linux 或手机端同步的跨平台语音输入法。",
        "你的 Mac 仍停留在 macOS 15.0 之前的旧版本。",
      ],
    },
    faqHeading: "选型常见问题",
    faqs: [
      {
        question: "Aether 会把我的录音上传到云端服务器做转写吗？",
        answer:
          "不会。Aether 的语音听写、语音快捷键和可选 AirPods 头部指针均通过 macOS 原生能力在本地处理，不会向我们的服务器上传录音或听写文本。",
      },
      {
        question: "没有 AirPods 也能用 Aether 的语音听写吗？",
        answer:
          "完全可以。AirPods 仅在你想开启可选的「头部指针」功能时才需要；语音听写和语音应用快捷键支持任何 Mac 内置或外接麦克风。",
      },
      {
        question: "Aether 是订阅制还是一次买断？",
        answer:
          "Aether 采用一次买断制：先在应用内免费试用（无需信用卡），之后个人版（1 台 Mac）$19.99 或 3 设备包 $34.99，包含全部 v1.x 更新，无月费。",
      },
      {
        question: "Aether 包含声音克隆或 AI 语音合成功能吗？",
        answer:
          "不包含。Aether 严格定位为本地语音听写与免手无障碍辅助工具，不提供声音克隆或 AI 语音合成功能。",
      },
    ],
    ctaHeading: "先在自己的 Mac 上免费试完再决定",
    ctaBody:
      "下载已公证的 macOS 安装包，在应用内填邮箱即可开启完整功能试用，亲自验证本地听写、语音快捷键和可选 AirPods 头部指针的手感。",
    relatedHeading: "继续了解 Aether 的核心使用场景",
    relatedKeys: ["offlineDictation", "airpodsHeadTracking"],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },

  offlineDictation: {
    slug: "/zh-hans/use-cases/offline-mac-voice-dictation",
    tag: "使用场景 · 本地隐私听写",
    title: "Mac 纯本地离线语音听写方案（零云端上传、无订阅费）",
    metaDescription:
      "在 macOS 15+ 上用 Aether 实现全程本地的语音转文字：任意输入框直接听写、自定义语音词库、按住说话防误触、$19.99 一次买断。",
    summary:
      "Aether 为 macOS 15+ 用户提供即开即用的端侧语音听写体验：在任意活跃输入框直接口述文字，搭配自定义语音词库与按住说话控制，零录音上传、无需按月付费。",
    byline:
      "作者：Jinchang Cai (runking) · ProcessZero Team / Aether 开发者 · 核验日期 2026-12-01",
    quickFacts: [
      { label: "适合人群", value: "开发者、文字创作者、重度沟通与隐私敏感型 Mac 用户" },
      { label: "隐私边界", value: "零云端录音保存，语音与文本不上传我们的服务器" },
      { label: "硬件与系统", value: "macOS 15.0+，任意内置或外接麦克风即可使用" },
      { label: "价格方案", value: "应用内免费试用 · $19.99（1 Mac）/ $34.99（3 Mac）买断" },
    ],
    sections: [
      {
        heading: "Aether 的 Mac 本地语音听写能做什么？",
        paragraphs: [
          "无论你正在 Slack、微信、邮件、备忘录、Notion、Cursor、Xcode 还是浏览器网页里输入，只要光标停在输入框中，就可以用自然口语把文字直接听写进去，无需先把语音发给第三方云端服务。",
          "Aether 基于 macOS 原生语音识别与辅助功能框架构建，重点补齐日常高频使用真正需要的控制力：按住说话触发、自定义语音词库以及随手衔接的语音应用快捷键。",
        ],
      },
      {
        heading: "哪些人最适合把语音听写留在 Mac 本地？",
        paragraphs: [
          "在回复长消息、口述思路、记录会议要点或给 AI 写详细提示词时，说话往往比敲键盘更轻松，但很多工作内容并不适合发到外部语音服务器：",
        ],
        bullets: [
          "工程师与技术作者：涉及内部代码名、产品术语或客户信息，可用语音词库修正专有名词，同时把音频严格留在本地。",
          "高频沟通的创作者与管理者：每天要回大量消息和邮件，借助语音听写显著减少重复打字疲劳。",
          "经常差旅或在受限内网办公的用户：本地识别配合 7 天离线授权宽限期，临时断网也不会中断工作。",
          "厌倦订阅制的用户：$19.99 一次买断永久使用 v1，不再为本地就能跑通的工具按月续费。",
        ],
      },
      {
        heading: "三步完成上手（约 2–3 分钟）",
        paragraphs: [
          "首次安装建议按 Aether 概览页的就绪检查顺序完成：",
        ],
        bullets: [
          "1. 下载公证版 DMG 并将 Aether 拖入 `/Applications`，确保 macOS 将权限绑定到最终安装路径。",
          "2. 在系统设置中按需授予麦克风、语音识别与辅助功能权限。",
          "3. 先在备忘录或编辑器里用「按住说话」试跑听写，遇到专业词再顺手加进「语音词库」。",
        ],
      },
      {
        heading: "断网时授权与本地数据怎么处理？",
        paragraphs: [
          "你的语音、听写结果和自定义词库全部保存在你的 Mac 本地。Aether 仅在开启试用、激活授权或检查更新时进行最小化联网；激活或试用期间本地保留 7 天离线授权宽限期，临时无网也能正常使用。",
        ],
      },
    ],
    fitComparison: {
      heading: "你的日常听写场景适合 Aether 吗？",
      goodFitTitle: "非常适合你的情况：",
      goodFitItems: [
        "想在任意 Mac 应用里快速语音输入，同时守住本地音频隐私。",
        "希望用按住说话精准控制起止，避免环境声误入文本。",
        "需要自定义语音词库，并逐步叠加语音快捷键与免手操控。",
        "更喜欢透明的一次买断价格（$19.99 / $34.99）和 14 天无条件退款。",
      ],
      otherToolTitle: "更适合其他工具的情况：",
      otherToolItems: [
        "你需要把几小时的播客、采访录音文件批量离线转文字（Aether 专注实时桌面听写，而非音视频文件批处理转写）。",
        "你需要依赖云端大模型把零碎口语自动改写成高度润色的公文或长篇散文。",
      ],
    },
    faqHeading: "Mac 本地听写常见问题",
    faqs: [
      {
        question: "Aether 支持在哪些 Mac 软件里听写？",
        answer:
          "授予辅助功能权限后，Aether 可将听写文字直接输入到绝大多数标准 macOS 文本输入框中，包括浏览器、聊天软件、代码编辑器、文档和系统原生应用。",
      },
      {
        question: "只用 Mac 笔记本自带麦克风可以吗？必须配 AirPods 吗？",
        answer:
          "笔记本内置麦克风或任何外接麦克风都可以直接用于语音听写和语音快捷键。只有开启可选的「头部指针」时才需要兼容的 AirPods。",
      },
      {
        question: "坐飞机或断网时能正常使用吗？",
        answer:
          "可以。本地听写直接在 Mac 上运行，且已激活或试用中的设备享有 7 天离线宽限期。",
      },
      {
        question: "以后换新 Mac，买断授权能迁移吗？",
        answer:
          "可以随时自助迁移。在 Aether 的「关于 → 管理授权」中移除旧设备名额，再在新 Mac 上激活即可。",
      },
    ],
    ctaHeading: "现在就在你的 Mac 上体验本地语音听写",
    ctaBody:
      "应用内填邮箱即可免费试用全功能（无需信用卡）；满意后再以 $19.99 一次买断个人版，享 14 天无条件全额退款。",
    relatedHeading: "更多 Aether 对比与场景指南",
    relatedKeys: ["compareDictation", "airpodsHeadTracking"],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },

  airpodsHeadTracking: {
    slug: "/zh-hans/use-cases/airpods-head-tracking-mac",
    tag: "使用场景 · 免手无障碍操控",
    title: "用语音快捷键与可选 AirPods 头部指针实现 Mac 免手操控",
    metaDescription:
      "在 macOS 15+ 上通过 Aether 结合语音应用快捷键与可选 AirPods 头部运动光标辅助、姿态校准和一键回中，缓解手腕疲劳与重复操作负担。",
    summary:
      "Aether 将语音快捷键（点击、滚动、撤销、前台应用菜单操作）与可选 AirPods 头部运动指针结合在一起，让你在阅读、浏览和审阅文档时能让双手和手腕真正休息。",
    byline:
      "作者：Jinchang Cai (runking) · ProcessZero Team / Aether 开发者 · 核验日期 2026-12-01",
    quickFacts: [
      { label: "核心组合", value: "语音应用快捷键 + 可选 AirPods 头部指针" },
      { label: "人体工学价值", value: "在阅读与轻操作时减少频繁伸手碰触控板/鼠标" },
      { label: "硬件要求", value: "macOS 15.0+；头部指针需配对支持头部追踪的 AirPods" },
      { label: "可控与安全", value: "内置姿态校准、一键回中与分项独立开关" },
    ],
    sections: [
      {
        heading: "Aether 是如何用 AirPods 辅助移动 Mac 光标的？",
        paragraphs: [
          "支持空间音频头部追踪的 AirPods 内置高精度运动传感器，并可通过 macOS 原生耳机运动接口在本地读取。开启 Aether 可选的「头部指针」后，轻微自然的头部转动即可平滑辅助光标移动，全程在 Mac 本地计算，不依赖摄像头紧盯人脸。",
          "人在久坐时姿势难免自然变化，因此 Aether 内置了姿态校准引导和一键回中操作——只要觉得指针偏了，先回中即可立刻恢复顺手状态。",
        ],
      },
      {
        heading: "为什么要把「语音快捷键」和「头部指针」分层搭配？",
        paragraphs: [
          "头部动作适合顺滑指位，语音适合精准发指令与输入文字。Aether 把三层能力做成完全独立的开关，按需开启、互不强绑：",
        ],
        bullets: [
          "语音输入：在任意文本框直接口述回复、笔记或搜索词。",
          "语音控制与分应用快捷键：动口即可完成点击、滚动、撤销，或触发当前前台应用的菜单快捷键。",
          "头部指针与头部手势（可选）：看长文、审 PR、翻资料时辅助定位光标，减少手腕重复悬停与点击。",
        ],
      },
      {
        heading: "推荐的渐进式上手顺序",
        paragraphs: [
          "不建议一上来把全部免手开关同时打开，循序渐进体验最稳：",
        ],
        bullets: [
          "第一步：先用按住说话验证基础语音听写是否稳定。",
          "第二步：再打开语音控制，在安全页面里试几个简单口令（滚动、点击、撤销）。",
          "第三步：最后配对兼容 AirPods，完成姿态校准后开启头部指针；换坐姿时随时一键回中。",
        ],
      },
      {
        heading: "这属于远程控制或后台无人值守自动化吗？",
        paragraphs: [
          "完全不是。Aether 的所有操控都严格发生在你的本机，并且仅在你主动授予 macOS 系统权限并开启对应开关后才响应你的即时语音或头部动作，不提供任何远程访问、隐蔽监听或无人值守后台控制。",
        ],
      },
    ],
    fitComparison: {
      heading: "哪些场景最适合开启 Aether 的免手模式？",
      goodFitTitle: "特别适合你，如果：",
      goodFitItems: [
        "长时间用鼠标或触控板后容易出现手腕、前臂或肩颈酸胀。",
        "日常有大量阅读文档、浏览网页、审阅代码和轻回复场景，想减少机械敲击与拖曳。",
        "手边已有支持头部追踪的 AirPods，希望在本地体验更柔和的免手光标辅助。",
      ],
      otherToolTitle: "不适合用于：",
      otherToolItems: [
        "需要毫秒级精准操作的竞技游戏或像素级矢量绘图。",
        "跨设备远程桌面控制或无人值守的批量脚本自动化。",
      ],
    },
    faqHeading: "免手操控与 AirPods 头部指针常见问题",
    faqs: [
      {
        question: "哪些耳机支持 Aether 的头部指针功能？",
        answer:
          "支持在 macOS 15+ 上提供 Apple 原生耳机头部运动数据的 AirPods（及兼容头部追踪耳机）均可用于可选头部指针；语音听写与语音快捷键则不挑耳机或麦克风。",
      },
      {
        question: "换了坐姿后光标有点偏怎么办？",
        answer:
          "无需急着改灵敏度，先使用 Aether 的一键回中（或姿态校准引导）重置基准姿态即可恢复自然指向。",
      },
      {
        question: "我可以只开语音快捷键，不开头部指针吗？",
        answer:
          "可以。语音听写、语音快捷键和头部指针各自独立开关，只开你当下需要的那一项即可。",
      },
      {
        question: "AirPods 头部指针需要额外加钱解锁吗？",
        answer:
          "不需要。免费试用、个人版（$19.99 一次买断）和 3 设备包（$34.99 一次买断）均包含全部核心功能，无隐藏加购项。",
      },
    ],
    ctaHeading: "让手腕喘口气，在 macOS 15+ 上免费体验 Aether",
    ctaBody:
      "下载已公证安装包，应用内填邮箱开启全功能免费试用，按自己的节奏逐步试跑本地听写、语音快捷键与可选 AirPods 头部指针。",
    relatedHeading: "继续阅读 Aether 相关说明",
    relatedKeys: ["compareDictation", "offlineDictation"],
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
};

export function getIntentPage(
  lang: SupportedLang,
  key: IntentPageKey,
): IntentPageContent {
  return lang === "zh-hans" ? zhPages[key] : enPages[key];
}

export function getAllIntentPages(lang: SupportedLang): Array<{
  key: IntentPageKey;
  page: IntentPageContent;
}> {
  const map = lang === "zh-hans" ? zhPages : enPages;
  return (Object.keys(map) as IntentPageKey[]).map((key) => ({
    key,
    page: map[key],
  }));
}
