import type { Language, LegalTranslations, Translations } from "@/app/_types";

const translations: Record<Language, Translations> = {
  ja: {
    nav: {
      about: "概要",
      features: "機能",
      pricing: "料金",
      download: "ダウンロード",
    },
    hero: {
      appName: "Drive.log",
      tagline: "すべてのドライブを、記録に残す",
      description:
        "ワンタップで記録開始。GPSルート、速度、高度を自動記録し、あなたのドライブ体験を永続的に保存します。",
      downloadBtn: "App Storeでダウンロード",
      badge: "iOS 18.5以降対応",
    },
    featureShowcase: {
      sectionTitle: "Drive.logの特徴",
      features: [
        {
          title: "シンプルな操作体系",
          description:
            "ルートを記録することを主眼に置き、可能な限りシンプルなUIで各種操作を行えるようにしました。",
          imageIndexes: [0, 1],
        },
        {
          title: "バックグラウンド対応",
          description:
            "バックグラウンドでの正確な記録を実現。アプリを開かなくても長時間記録し続けることができます。",
          imageIndexes: [2],
        },
        {
          title: "ウィジット&Live Activity対応",
          description:
            "ウィジットからの各種操作に対応。アプリを開いて操作しなくても素早く記録を開始・停止できます。Live Activityに対応しており、主要な統計情報をアプリを開かずとも確認できます。",
          imageIndexes: [3],
        },
        {
          title: "見やすい記録済みデータ閲覧画面",
          description:
            "記録したルートはルートごとに統計情報や記録されたルートを閲覧することができます。速度カラーリングによるルート表示や、記録されたルートの統計情報をグラフとして閲覧できるようになっています。",
          imageIndexes: [4, 5, 6],
        },
        {
          title: "プラットフォーム統合",
          description:
            "ショートカット機能に対応。iOSとシームレスに連携し、アイディア次第で高度なコントロールフローの構築が可能です。",
          imageIndexes: [7],
        },
        {
          title: "エクスポート & 共有",
          description:
            "GPX、KML、CSV、JSONなど多様な形式でデータをエクスポート。データ削減オプションでファイルサイズも最適化できます。",
          imageIndexes: [8, 9],
        },
        {
          title: "多言語対応",
          description:
            "日本語、英語、簡体中国語、繁体中国語の4言語に対応。世界中のドライバーに最適な体験を提供します。",
          imageIndexes: [10, 11, 12, 13],
        },
      ],
    },
    coreFeatures: {
      sectionTitle: "主要機能",
      features: [
        {
          title: "使いやすい記録操作",
          description: "シンプルな操作体系を研究し、煩わしさから解放されるUIを目指しました",
          bullets: [
            "ワンタップで記録開始/停止",
            "ウィジットから記録開始",
            "Live Activity（Dynamic Island）対応",
            "一時停止/再開機能",
          ],
        },
        {
          title: "高度なルート編集",
          description: "記録後も精密な編集ツールでルートを思い通りに仕上げられます。",
          bullets: ["ルートトリミング", "複数ルート結合", "GPS補間機能", "精密な編集ツール"],
        },
        {
          title: "包括的な分析",
          description: "速度・高度・距離をグラフとマップで直感的に可視化します。",
          bullets: [
            "速度/高度/距離のグラフ",
            "速度カラーリングによるルート表示",
            "写真ピンのマップ表示",
            "インタラクティブなデータ視覚化",
          ],
        },
      ],
    },
    screenshots: {
      sectionTitle: "スクリーンショット",
    },
    pricing: {
      sectionTitle: "料金プラン",
      plans: [
        {
          name: "Free",
          price: "¥0",
          features: ["ルート記録（3ルートまで）", "基本的な地図表示", "基本的な分析"],
          cta: "無料でダウンロード",
        },
        {
          name: "Premium",
          price: "¥200",
          period: "月",
          features: [
            "無制限ルート記録",
            "全エクスポート形式（GPX/KML/CSV/JSON）",
            "高度なルート編集（トリミング、結合、補間）",
            "ウィジェット & Siriショートカット",
            "Live Activity",
            "高度な分析 & グラフ",
            "タグ & 整理機能",
          ],
          trial: "14日間無料トライアル",
          cta: "無料トライアルを開始",
          highlighted: true,
        },
      ],
    },
    downloadCta: {
      title: "今すぐDrive.logをダウンロード",
      btn: "App Storeでダウンロード",
      requirement: "iOS 18.5以降が必要",
      free: "無料ダウンロード",
    },
    footer: {
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      support: "サポート",
      copyright: "© 2025 Drive.log. All rights reserved.",
    },
  },
  en: {
    nav: {
      about: "About",
      features: "Features",
      pricing: "Pricing",
      download: "Download",
    },
    hero: {
      appName: "Drive.log",
      tagline: "Every Drive, Documented",
      description:
        "Start recording with one tap. Automatically track GPS routes, speed, and altitude to preserve your driving experiences forever.",
      downloadBtn: "Download on the App Store",
      badge: "Requires iOS 18.5 or later",
    },
    coreFeatures: {
      sectionTitle: "Core Features",
      features: [
        {
          title: "Easy Recording Controls",
          description: "Designed with a simple interface in mind, freeing you from complexity.",
          bullets: [
            "One-tap start/stop recording",
            "Start recording from a widget",
            "Live Activity (Dynamic Island) support",
            "Pause and resume functionality",
          ],
        },
        {
          title: "Advanced Route Editing",
          description: "Refine your routes with precision editing tools even after recording.",
          bullets: [
            "Route trimming",
            "Multiple route merging",
            "GPS interpolation",
            "Precision editing tools",
          ],
        },
        {
          title: "Comprehensive Analytics",
          description: "Visualize speed, altitude, and distance intuitively with graphs and maps.",
          bullets: [
            "Speed/altitude/distance graphs",
            "Speed-colored route display",
            "Photo pin map view",
            "Interactive data visualization",
          ],
        },
      ],
    },
    featureShowcase: {
      sectionTitle: "All Features",
      features: [
        {
          title: "Simple Interface",
          description:
            "Focused on route recording, with a clean UI that keeps every action straightforward.",
          imageIndexes: [0, 1],
        },
        {
          title: "Background Recording",
          description:
            "Accurate recording continues in the background. Keep logging for hours without ever opening the app.",
          imageIndexes: [2],
        },
        {
          title: "Widgets & Live Activity",
          description:
            "Control recording directly from a widget\u2014no need to open the app. Live Activity support lets you check key stats at a glance from the Lock Screen or Dynamic Island.",
          imageIndexes: [3],
        },
        {
          title: "Clear Route History",
          description:
            "Browse recorded routes with per-route stats and detailed map views. Speed-colored routes and graph-based analytics make your data easy to read.",
          imageIndexes: [4, 5, 6],
        },
        {
          title: "Platform Integration",
          description:
            "Supports Siri Shortcuts for seamless iOS integration. Build advanced control flows limited only by your imagination.",
          imageIndexes: [7],
        },
        {
          title: "Export & Share",
          description:
            "Export your data in GPX, KML, CSV, or JSON formats. Optimize file size with data reduction options.",
          imageIndexes: [8, 9],
        },
        {
          title: "Multilingual Support",
          description:
            "Available in Japanese, English, Simplified Chinese, and Traditional Chinese for drivers worldwide.",
          imageIndexes: [10, 11, 12, 13],
        },
      ],
    },
    screenshots: {
      sectionTitle: "Screenshots",
    },
    pricing: {
      sectionTitle: "Pricing",
      plans: [
        {
          name: "Free",
          price: "$0",
          features: ["Route recording (up to 3 routes)", "Basic map view", "Basic analytics"],
          cta: "Download for Free",
        },
        {
          name: "Premium",
          price: "$1.99",
          period: "month",
          features: [
            "Unlimited route recording",
            "All export formats (GPX/KML/CSV/JSON)",
            "Advanced route editing (trim, merge, interpolate)",
            "Widgets & Siri Shortcuts",
            "Live Activity",
            "Advanced analytics & graphs",
            "Tags & organization",
          ],
          trial: "14-day free trial",
          cta: "Start Free Trial",
          highlighted: true,
        },
      ],
    },
    downloadCta: {
      title: "Download Drive.log Now",
      btn: "Download on the App Store",
      requirement: "Requires iOS 18.5 or later",
      free: "Free Download",
    },
    footer: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      support: "Support",
      copyright: "© 2025 Drive.log. All rights reserved.",
    },
  },
};

export const privacyTranslations: Record<Language, LegalTranslations> = {
  ja: {
    title: "プライバシーポリシー",
    sections: [
      {
        heading: "はじめに",
        content:
          "Drive.log（以下「本アプリ」）は、ユーザーのプライバシーを尊重し、個人情報の保護に努めています。本プライバシーポリシーは、本アプリが収集する情報、その使用方法、および保護措置について説明します。",
      },
      {
        heading: "収集する情報",
        content: [
          "位置情報: GPSデータ（ルート記録のため）",
          "写真: ユーザーが明示的に追加した写真（ルートに関連付けるため）",
          "アプリ使用データ: クラッシュレポートおよびパフォーマンスデータ（アプリ改善のため）",
        ],
      },
      {
        heading: "情報の使用目的",
        content: ["ルート記録機能の提供", "アプリのパフォーマンス改善", "クラッシュの診断と修正"],
      },
      {
        heading: "情報の共有",
        content:
          "本アプリは、ユーザーの個人情報を第三者に販売、貸与、または共有しません。ただし、法律で要求される場合、またはユーザーの安全を保護するために必要な場合を除きます。",
      },
      {
        heading: "データの保存",
        content:
          "収集したデータはユーザーのデバイスにローカルに保存されます。クラッシュレポートはAppleのCrashlytics（またはFirebase）を通じて収集される場合があります。",
      },
      {
        heading: "ユーザーの権利",
        content: [
          "アプリの設定からいつでも位置情報へのアクセスを無効にできます",
          "アプリを削除することで、ローカルに保存されたすべてのデータが削除されます",
        ],
      },
      {
        heading: "セキュリティ",
        content:
          "本アプリは、ユーザーデータを保護するために業界標準のセキュリティ対策を実施しています。ただし、インターネットを介したデータ送信や電子的な保存方法は、完全なセキュリティを保証することはできません。",
      },
      {
        heading: "Cookieについて",
        content:
          "本アプリはCookieを使用しません。ただし、アプリのウェブサイトではアクセス解析のためにCookieを使用する場合があります。",
      },
      {
        heading: "子どものプライバシー",
        content:
          "本アプリは13歳未満の子どもを対象としておらず、意図的に13歳未満の子どもから個人情報を収集することはありません。",
      },
      {
        heading: "国際転送",
        content:
          "ユーザーの情報は、お住まいの国以外でも処理される場合があります。本アプリを使用することで、このような転送に同意したものとみなします。",
      },
      {
        heading: "ポリシーの変更",
        content:
          "本プライバシーポリシーは予告なく変更される場合があります。重要な変更がある場合は、アプリ内またはウェブサイトを通じてお知らせします。",
      },
      {
        heading: "お問い合わせ",
        content:
          "プライバシーポリシーに関するご質問は、アプリのサポートページからお問い合わせください。",
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "Introduction",
        content:
          "Drive.log (the 'App') respects your privacy and is committed to protecting your personal information. This Privacy Policy explains what information we collect, how we use it, and the measures we take to protect it.",
      },
      {
        heading: "Information We Collect",
        content: [
          "Location Data: GPS data (for route recording purposes)",
          "Photos: Photos explicitly added by the user (to associate with routes)",
          "App Usage Data: Crash reports and performance data (for app improvement)",
        ],
      },
      {
        heading: "How We Use Your Information",
        content: [
          "To provide route recording functionality",
          "To improve app performance",
          "To diagnose and fix crashes",
        ],
      },
      {
        heading: "Information Sharing",
        content:
          "The App does not sell, rent, or share your personal information with third parties, except as required by law or to protect your safety.",
      },
      {
        heading: "Data Storage",
        content:
          "Collected data is stored locally on your device. Crash reports may be collected through Apple's Crashlytics (or Firebase).",
      },
      {
        heading: "Your Rights",
        content: [
          "You can disable location access at any time through the app settings",
          "Deleting the app will remove all locally stored data",
        ],
      },
      {
        heading: "Security",
        content:
          "The App implements industry-standard security measures to protect your data. However, no method of transmission over the internet or electronic storage is completely secure.",
      },
      {
        heading: "Cookies",
        content:
          "The App itself does not use cookies. However, the app's website may use cookies for analytics purposes.",
      },
      {
        heading: "Children's Privacy",
        content:
          "The App is not intended for children under 13, and we do not knowingly collect personal information from children under 13.",
      },
      {
        heading: "International Transfers",
        content:
          "Your information may be processed in countries other than where you reside. By using the App, you consent to such transfers.",
      },
      {
        heading: "Changes to This Policy",
        content:
          "This Privacy Policy may be updated without prior notice. We will notify you of significant changes through the app or website.",
      },
      {
        heading: "Contact Us",
        content:
          "For questions about this Privacy Policy, please contact us through the app's support page.",
      },
    ],
  },
};

export const termsTranslations: Record<Language, LegalTranslations> = {
  ja: {
    title: "利用規約",
    sections: [
      {
        heading: "はじめに",
        content:
          "本利用規約（以下「本規約」）は、Drive.log（以下「本アプリ」）の利用条件を定めるものです。本アプリをダウンロード、インストール、または使用することにより、本規約に同意したものとみなします。",
      },
      {
        heading: "サービスの提供",
        content:
          "本アプリは、GPSルート記録、データ分析、エクスポート機能を提供します。サービス内容は予告なく変更される場合があります。",
      },
      {
        heading: "サブスクリプション",
        content: [
          "本アプリはFreemiumモデルで提供されます",
          "Premiumプランは月額または年額のサブスクリプション制です",
          "サブスクリプションはApp Storeを通じて管理されます",
          "解約はApp Storeのサブスクリプション設定から行えます",
          "無料トライアル期間終了後、自動的に課金が開始されます",
        ],
      },
      {
        heading: "ライセンス",
        content:
          "本アプリを使用することにより、個人的・非商業的目的に限り、本アプリを使用する非独占的かつ譲渡不可能なライセンスが付与されます。",
      },
      {
        heading: "禁止事項",
        content: [
          "本アプリのリバースエンジニアリング",
          "本アプリの商業的利用",
          "本アプリを使用した違法行為",
          "他のユーザーへの嫌がらせ",
          "本アプリのセキュリティへの攻撃",
        ],
      },
      {
        heading: "免責事項",
        content:
          "本アプリは「現状のまま」提供されます。GPS精度、データの正確性、サービスの継続性について保証するものではありません。本アプリの使用により生じた損害について、開発者は責任を負いません。",
      },
      {
        heading: "プライバシー",
        content:
          "本アプリの使用には、別途定めるプライバシーポリシーが適用されます。プライバシーポリシーは本規約の一部を構成します。",
      },
      {
        heading: "規約の変更",
        content:
          "本規約は予告なく変更される場合があります。重要な変更がある場合は、アプリ内またはウェブサイトを通じてお知らせします。変更後も本アプリを使用し続けた場合、変更に同意したものとみなします。",
      },
      {
        heading: "準拠法",
        content: "本規約は日本法に準拠し、日本の裁判所を専属的合意管轄とします。",
      },
      {
        heading: "お問い合わせ",
        content: "本規約に関するご質問は、アプリのサポートページからお問い合わせください。",
      },
    ],
  },
  en: {
    title: "Terms of Service",
    sections: [
      {
        heading: "Introduction",
        content:
          "These Terms of Service ('Terms') govern your use of Drive.log (the 'App'). By downloading, installing, or using the App, you agree to these Terms.",
      },
      {
        heading: "Service Provision",
        content:
          "The App provides GPS route recording, data analysis, and export functionality. Service content may change without prior notice.",
      },
      {
        heading: "Subscription",
        content: [
          "The App is offered under a Freemium model",
          "Premium plans are available on a monthly or annual subscription basis",
          "Subscriptions are managed through the App Store",
          "You can cancel through your App Store subscription settings",
          "Billing begins automatically after the free trial period ends",
        ],
      },
      {
        heading: "License",
        content:
          "By using the App, you are granted a non-exclusive, non-transferable license to use the App for personal, non-commercial purposes only.",
      },
      {
        heading: "Prohibited Activities",
        content: [
          "Reverse engineering the App",
          "Commercial use of the App",
          "Illegal activities using the App",
          "Harassment of other users",
          "Attacking the App's security",
        ],
      },
      {
        heading: "Disclaimer",
        content:
          "The App is provided 'as is.' We make no warranties regarding GPS accuracy, data correctness, or service continuity. The developer is not liable for any damages arising from use of the App.",
      },
      {
        heading: "Privacy",
        content:
          "Use of the App is also governed by our Privacy Policy, which is incorporated into these Terms by reference.",
      },
      {
        heading: "Changes to Terms",
        content:
          "These Terms may be updated without prior notice. We will notify you of significant changes through the app or website. Continued use of the App after changes constitutes acceptance of the new Terms.",
      },
      {
        heading: "Governing Law",
        content:
          "These Terms are governed by Japanese law, with exclusive jurisdiction in Japanese courts.",
      },
      {
        heading: "Contact Us",
        content:
          "For questions about these Terms, please contact us through the app's support page.",
      },
    ],
  },
};

export function getTranslations(lang: Language): Translations {
  return translations[lang];
}
