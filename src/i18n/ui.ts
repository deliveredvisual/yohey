export const languages = { en: 'EN', ja: 'JP' } as const;
export type Lang = keyof typeof languages;

/** Builds a link for the given language: path('/services', 'ja') → '/ja/services/' */
export function path(p: string, lang: Lang): string {
  const clean = p.replace(/^\/+|\/+$/g, '');
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return clean ? `${prefix}/${clean}/` : `${prefix}/`;
}

/** The same page in the other language. */
export function swapLang(pathname: string, to: Lang): string {
  const bare = pathname.replace(/^\/ja(\/|$)/, '/');
  return path(bare, to);
}

export const ui = {
  en: {
    'nav.services': 'Services',
    'nav.business': 'For business',
    'nav.builds': 'Builds',
    'nav.events': 'Events',
    'nav.how': 'How it works',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'cta.start': 'Start a project',
    'cta.enquire': 'Send an enquiry',
    'cta.services': 'See services',
    'cta.more': 'Learn more',
    'menu.open': 'Menu',
    'menu.close': 'Close',

    'home.title': 'Japan car services from Tokyo',
    'home.desc':
      'Auction buying, export shipping, Tokyo shop management, drift builds and track days in Japan, handled by a local in the scene. Organizer of Final Bout Special Stage Japan since 2017.',
    'home.kicker': 'Tokyo, Japan',
    'home.h1a': 'Your car connection',
    'home.h1b': 'in Tokyo.',
    'home.lead':
      "Auctions, builds, shipping and track days, handled by a local who's been in the scene for years.",
    'home.servicesTitle': 'What Yohey does',
    'home.servicesLead': 'One person on the ground in Japan, from the auction hall to the circuit.',
    'home.moreTitle': 'More ways to work together',
    'home.bizTitle': 'For brands and business',
    'home.bizLead':
      "Yohey is one of the most connected people in Tokyo's JDM scene. Brands, companies and studios use him as their middleman in Japan: the introductions, the deals and the people on the ground.",
    'biz.title': 'For brands and business',
    'biz.desc':
      "Japan market entry, partnerships, sourcing, media production and a Japan representative, from one of the most connected people in Tokyo's JDM scene.",
    'biz.kicker': 'Your middleman in Japan',
    'biz.h1': 'The connected middleman in Tokyo.',
    'biz.lead':
      "Yohey is one of the most connected people in Tokyo's JDM scene. Tuners, shops, parts makers, drivers, circuits, media and owners all know him. He puts that network to work for overseas brands and companies.",
    'biz.whoTitle': 'Who he works with',
    'biz.who': 'Car and parts brands, tire and oil makers, dealers and importers, agencies, automotive media, film productions and game studios.',
    'biz.ctaTitle': 'Tell Yohey what your business needs in Japan.',
    'biz.ctaLead': 'Share the goal and the timing. He will come back with who to talk to and how to get there.',
    'services.private': 'For car owners and drivers',
    'home.proofTitle': 'Organizer of Final Bout Special Stage Japan since 2017',
    'home.proofLead':
      'Years of running drift events and track days at circuits across Japan. The same people and places are behind every car he sources, builds and ships.',
    'home.statYears': 'Final Bout Japan since',
    'home.statCircuits': 'Circuits',
    'home.statCars': 'Cars exported',
    'home.statTbc': 'TBC',
    'home.stepsTitle': 'How it works',
    'home.galleryTitle': 'From the scene',
    'home.galleryLead': 'Tokyo streets, bay roads and late nights with the cars.',
    'home.ctaTitle': 'Tell Yohey what you are after.',
    'home.ctaLead':
      'A car from auction, a build, a track day or an event. Send the details and get a plan and a quote back.',

    'steps.1.t': 'Tell Yohey what you want',
    'steps.1.d': 'The car, the build or the trip, your budget and your timing.',
    'steps.2.t': 'Get a plan and a quote',
    'steps.2.d': 'A clear plan with costs and timelines before anything is paid.',
    'steps.3.t': 'He handles it in Japan',
    'steps.3.d': 'Auctions, shops, paperwork and circuits, with photo updates along the way.',
    'steps.4.t': 'You drive',
    'steps.4.d': 'Your car lands at home, or you arrive in Japan and go straight to the track.',

    'services.title': 'Services',
    'services.desc':
      'Japanese car auction buying, worldwide shipping, Tokyo shop management, drift car builds, track day packages and track events.',
    'services.lead':
      'Pick one service or combine them. Most clients start with a car and end up with a build, a track day or both.',
    'service.included': "What's included",
    'service.process': 'How it works',
    'service.pricing': 'Pricing',
    'service.faq': 'Questions',
    'service.enquire': 'Enquire about this service',
    'service.other': 'Other services',
    'service.proposed': 'Also available',

    'builds.title': 'Builds',
    'builds.desc': 'Cars Yohey has sourced, built and shipped.',
    'builds.lead': 'Cars sourced, built and shipped from Japan. Each one is proof of the process.',
    'builds.spec': 'Spec',
    'builds.did': 'What Yohey did',
    'builds.country': 'Client country',
    'builds.sample': 'Sample entry',
    'builds.sampleNote':
      'This entry shows the layout of a build page. It will be replaced with real client builds.',

    'events.title': 'Events',
    'events.desc':
      'Final Bout Special Stage Japan and track events at Mobara, Nikko, Sportsland Yamanashi and Bihoku.',
    'events.lead':
      'Drift events and track days at circuits across Japan, and private events for teams, clubs and brands.',
    'events.fbTitle': 'Final Bout Special Stage Japan',
    'events.fbBody':
      'Final Bout is an international drift event built around teams and style. Yohey has organized its Japan round, Special Stage Japan, since 2017.',
    'events.circuitsTitle': 'Circuits',
    'events.upcomingTitle': 'Upcoming events',
    'events.upcomingNone':
      'Dates for the next season will be posted here. Send an enquiry to hear about them first.',
    'events.privateTitle': 'Run a private event in Japan',
    'events.privateBody':
      'Teams, clubs and brands can hire Yohey to book a circuit and run the whole day.',

    'how.title': 'How it works',
    'how.desc': 'From first message to delivery: process, payment, timelines and FAQ.',
    'how.lead': 'Straightforward from the first message. You always know what happens next and what it costs.',
    'how.paymentTitle': 'Payment',
    'how.paymentBody':
      'Every job starts with a written quote. Larger jobs such as auction purchases and builds are paid in stages, with a deposit before work starts. Exact terms are agreed per job.',
    'how.timelineTitle': 'Typical timelines',
    'how.youTitle': 'What you handle at home',
    'how.youBody':
      'Import approval, customs clearance and registration in your country are handled by you or your local import agent. Yohey coordinates with them so the car and paperwork arrive together.',
    'how.faqTitle': 'FAQ',

    'about.title': 'About Yohey',
    'about.desc': 'Yohey is a Tokyo based car fixer, builder and event organizer.',
    'about.lead': "A local in Tokyo's car scene, working for clients around the world.",
    'about.languagesTitle': 'Languages',
    'about.languages': 'Japanese and English',

    'contact.title': 'Start a project',
    'contact.desc': 'Send Yohey an enquiry about a car, a build, shipping, a track day or an event.',
    'contact.lead':
      'Tell Yohey what you are after. The more detail you give, the faster you get a useful answer.',
    'contact.other': 'Other ways to reach Yohey',
    'contact.timezone': 'Yohey works on Japan time (JST, UTC+9).',

    'form.name': 'Name',
    'form.email': 'Email',
    'form.country': 'Country',
    'form.service': 'Service',
    'form.serviceAny': 'Not sure yet',
    'form.details': 'Car or project details',
    'form.detailsHint': 'Model, year, spec, what you want done, links to photos.',
    'form.budget': 'Budget',
    'form.budgetAny': 'Prefer not to say',
    'form.timeline': 'Timeline',
    'form.timelineAny': 'Flexible',
    'form.timeline.asap': 'As soon as possible',
    'form.timeline.3m': 'Within 3 months',
    'form.timeline.6m': 'Within 6 months',
    'form.timeline.later': 'Later this year or next',
    'form.send': 'Send enquiry',
    'form.sending': 'Sending…',
    'form.privacy': 'Your details are only used to reply to your enquiry.',
    'form.error': 'Something went wrong. Please try again or email directly.',

    'thanks.title': 'Thanks, your enquiry is in.',
    'thanks.body': 'Yohey will reply by email. Japan is UTC+9, so replies may arrive overnight for you.',
    'thanks.back': 'Back to home',

    '404.title': 'Page not found',
    '404.body': 'That page does not exist. Try the services list or get in touch.',

    'footer.rights': 'All rights reserved.',
    'footer.photos': 'Photography',
  },
  ja: {
    'nav.services': 'サービス',
    'nav.business': '法人向け',
    'nav.builds': 'ビルド',
    'nav.events': 'イベント',
    'nav.how': 'ご依頼の流れ',
    'nav.about': 'プロフィール',
    'nav.contact': 'お問い合わせ',
    'cta.start': '相談する',
    'cta.enquire': 'お問い合わせ',
    'cta.services': 'サービスを見る',
    'cta.more': '詳しく見る',
    'menu.open': 'メニュー',
    'menu.close': '閉じる',

    'home.title': '東京発・日本の車サービス',
    'home.desc':
      'オークション代行、海外輸出、東京のショップ管理、ドリフト車製作、走行会。シーンを知る地元の人間がすべて対応します。2017年からFinal Bout Special Stage Japanを主催。',
    'home.kicker': '東京・日本',
    'home.h1a': '東京の',
    'home.h1b': '車の窓口。',
    'home.lead': 'オークション、車両製作、輸出、走行会。長年シーンにいる地元の人間が対応します。',
    'home.servicesTitle': 'サービス',
    'home.servicesLead': 'オークション会場からサーキットまで、日本の現場で動く一人の窓口。',
    'home.moreTitle': 'その他のご依頼',
    'home.bizTitle': '企業・ブランドの方へ',
    'home.bizLead':
      '東京のJDMシーンで最も顔の広い一人として、ブランド、企業、スタジオの日本での橋渡し役を務めます。紹介、交渉、そして現地での対応まで。',
    'biz.title': '企業・ブランドの方へ',
    'biz.desc': '日本市場への参入支援、パートナーシップ、仕入れ、メディア制作、日本代理人。東京のJDMシーンで最も顔の広い一人がお手伝いします。',
    'biz.kicker': '日本での橋渡し役',
    'biz.h1': '東京の、顔の広い橋渡し役。',
    'biz.lead':
      '東京のJDMシーンで最も顔の広い一人。チューナー、ショップ、パーツメーカー、ドライバー、サーキット、メディア、オーナーとつながっています。そのネットワークを海外のブランドや企業のために活かします。',
    'biz.whoTitle': '主なお客様',
    'biz.who': '車・パーツブランド、タイヤ・オイルメーカー、ディーラーと輸入業者、広告代理店、自動車メディア、映像制作会社、ゲームスタジオ。',
    'biz.ctaTitle': '日本で必要なことをお聞かせください。',
    'biz.ctaLead': '目的と時期を共有していただければ、誰と話すべきか、どう進めるかをご提案します。',
    'services.private': '車のオーナー・ドライバーの方へ',
    'home.proofTitle': '2017年からFinal Bout Special Stage Japanを主催',
    'home.proofLead':
      '日本各地のサーキットでドリフトイベントと走行会を運営してきた経験。車の仕入れ、製作、輸出も同じ人脈と現場で支えています。',
    'home.statYears': 'Final Bout Japan 主催',
    'home.statCircuits': 'サーキット',
    'home.statCars': '輸出台数',
    'home.statTbc': '確認中',
    'home.stepsTitle': 'ご依頼の流れ',
    'home.galleryTitle': 'シーンから',
    'home.galleryLead': '東京の街、湾岸、そして夜の車たち。',
    'home.ctaTitle': 'ご希望をお聞かせください。',
    'home.ctaLead': 'オークションの車、製作、走行会、イベント。内容を送っていただければ、プランと見積もりをお返しします。',

    'steps.1.t': 'ご希望を伝える',
    'steps.1.d': '車、製作内容、旅程、予算、時期。',
    'steps.2.t': 'プランと見積もり',
    'steps.2.d': 'お支払いの前に、費用と期間を明確にしたプランをお送りします。',
    'steps.3.t': '日本での手配はおまかせ',
    'steps.3.d': 'オークション、ショップ、書類、サーキット。写真で進捗をお知らせします。',
    'steps.4.t': '走るだけ',
    'steps.4.d': '車がご自宅に届く。または来日してそのままサーキットへ。',

    'services.title': 'サービス',
    'services.desc': 'オークション代行、海外輸出、東京のショップ管理、ドリフト車製作、走行会パッケージ、イベント運営。',
    'services.lead': '一つだけでも、組み合わせても。車探しから始まり、製作や走行会につながるお客様が多いです。',
    'service.included': '内容',
    'service.process': '流れ',
    'service.pricing': '料金',
    'service.faq': 'よくある質問',
    'service.enquire': 'このサービスについて問い合わせる',
    'service.other': 'その他のサービス',
    'service.proposed': 'その他のご依頼',

    'builds.title': 'ビルド',
    'builds.desc': 'これまでに仕入れ、製作、輸出した車。',
    'builds.lead': '日本で仕入れ、製作し、海外へ送り出した車。一台一台が実績です。',
    'builds.spec': 'スペック',
    'builds.did': '担当した作業',
    'builds.country': 'お客様の国',
    'builds.sample': 'サンプル',
    'builds.sampleNote': 'このページはレイアウト確認用のサンプルです。実際の製作例に差し替えます。',

    'events.title': 'イベント',
    'events.desc': 'Final Bout Special Stage Japan、茂原・日光・スポーツランド山梨・備北での走行イベント。',
    'events.lead': '日本各地のサーキットでのドリフトイベントと走行会。チーム、クラブ、企業向けの貸切イベントも。',
    'events.fbTitle': 'Final Bout Special Stage Japan',
    'events.fbBody':
      'Final Bout はチームとスタイルを軸にした国際ドリフトイベントです。その日本ラウンド Special Stage Japan を2017年から主催しています。',
    'events.circuitsTitle': 'サーキット',
    'events.upcomingTitle': '今後のイベント',
    'events.upcomingNone': '次のシーズンの日程はここで発表します。いち早く知りたい方はお問い合わせください。',
    'events.privateTitle': '日本で貸切イベントを開催',
    'events.privateBody': 'サーキットの予約から当日の運営まで、チーム、クラブ、企業のイベントをお手伝いします。',

    'how.title': 'ご依頼の流れ',
    'how.desc': '最初のご連絡から納車まで。流れ、お支払い、期間、よくある質問。',
    'how.lead': '最初のご連絡からシンプルに。次に何が起きて、いくらかかるのか、常にわかるようにします。',
    'how.paymentTitle': 'お支払い',
    'how.paymentBody':
      'すべてのご依頼は書面の見積もりから始まります。オークション購入や車両製作などの大きなご依頼は、作業開始前の手付金を含む分割払いです。条件はご依頼ごとに決めます。',
    'how.timelineTitle': '目安の期間',
    'how.youTitle': 'お客様の国での手続き',
    'how.youBody':
      '輸入許可、通関、登録はお客様または現地の輸入代行業者が行います。車と書類が一緒に届くよう、こちらで調整します。',
    'how.faqTitle': 'よくある質問',

    'about.title': 'プロフィール',
    'about.desc': '東京を拠点に、車の手配、製作、イベント運営を行っています。',
    'about.lead': '東京の車シーンにいる地元の人間として、世界中のお客様のために動きます。',
    'about.languagesTitle': '対応言語',
    'about.languages': '日本語・英語',

    'contact.title': '相談する',
    'contact.desc': '車探し、製作、輸出、走行会、イベントについてお問い合わせください。',
    'contact.lead': 'ご希望をお聞かせください。詳しいほど、より具体的にお答えできます。',
    'contact.other': 'その他の連絡方法',
    'contact.timezone': '日本時間（JST、UTC+9）で対応しています。',

    'form.name': 'お名前',
    'form.email': 'メールアドレス',
    'form.country': '国',
    'form.service': 'サービス',
    'form.serviceAny': 'まだ決めていない',
    'form.details': '車・ご依頼の詳細',
    'form.detailsHint': '車種、年式、仕様、ご希望の作業、写真のリンクなど。',
    'form.budget': 'ご予算',
    'form.budgetAny': '回答しない',
    'form.timeline': '時期',
    'form.timelineAny': '未定',
    'form.timeline.asap': 'できるだけ早く',
    'form.timeline.3m': '3ヶ月以内',
    'form.timeline.6m': '6ヶ月以内',
    'form.timeline.later': '年内または来年',
    'form.send': '送信する',
    'form.sending': '送信中…',
    'form.privacy': 'いただいた情報は、お問い合わせへの返信にのみ使用します。',
    'form.error': '送信できませんでした。もう一度お試しいただくか、メールでご連絡ください。',

    'thanks.title': 'お問い合わせを受け付けました。',
    'thanks.body': 'メールでご返信します。',
    'thanks.back': 'ホームへ戻る',

    '404.title': 'ページが見つかりません',
    '404.body': 'このページは存在しません。サービス一覧をご覧いただくか、お問い合わせください。',

    'footer.rights': 'All rights reserved.',
    'footer.photos': '写真',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useT(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui.en[key];
}
