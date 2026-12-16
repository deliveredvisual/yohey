import type { Lang } from './ui';

type Localized<T> = Record<Lang, T>;

export const circuits: Localized<{ name: string; area: string; note: string }[]> = {
  en: [
    { name: 'Mobara Twin Circuit', area: 'Chiba', note: 'Tight, technical layout an hour from Tokyo. A grassroots drift favourite.' },
    { name: 'Nikko Circuit', area: 'Tochigi', note: 'Fast, flowing drift course north of Tokyo with a long history in the scene.' },
    { name: 'Sportsland Yamanashi', area: 'Yamanashi', note: 'Hillside circuit in the Yamanashi mountains with plenty of elevation change.' },
    { name: 'Bihoku Circuit', area: 'Hiroshima', note: 'Mountain circuit in western Japan with a loyal drift following.' },
  ],
  ja: [
    { name: '茂原ツインサーキット', area: '千葉', note: '東京から約1時間。テクニカルなレイアウトで草の根ドリフトの定番。' },
    { name: '日光サーキット', area: '栃木', note: 'ドリフトの歴史が長い、ハイスピードで流れるコース。' },
    { name: 'スポーツランド山梨', area: '山梨', note: '山梨の山あいにある、高低差の大きいサーキット。' },
    { name: '備北サーキット', area: '広島', note: '西日本の山あいにある、ドリフトファンに愛されるコース。' },
  ],
};

export const timelines: Localized<{ label: string; value: string }[]> = {
  // TODO(Yohey): confirm typical timelines.
  en: [
    { label: 'Auction search to winning bid', value: '1 to 4 weeks' },
    { label: 'Winning bid to ship departure', value: '2 to 4 weeks' },
    { label: 'Sea freight', value: '3 to 8 weeks, by destination' },
    { label: 'Drift car build', value: 'From 1 to 3 months, by spec' },
  ],
  ja: [
    { label: 'オークション検索から落札まで', value: '1〜4週間' },
    { label: '落札から船積みまで', value: '2〜4週間' },
    { label: '海上輸送', value: '3〜8週間（仕向地による）' },
    { label: 'ドリフト車製作', value: '1〜3ヶ月〜（仕様による）' },
  ],
};

export const generalFaq: Localized<{ q: string; a: string }[]> = {
  en: [
    { q: 'Do you work with clients outside Japan?', a: 'Yes. Most clients are overseas. Everything is handled by email and messaging, with photo and video updates.' },
    { q: 'Can my country import this car?', a: 'Import rules differ by country (for example the 25 year rule in the US). Check with your local import agent first. Yohey can help you ask the right questions.' },
    { q: 'Can I combine services?', a: 'Yes. A common path is auction buying, then a build at a Tokyo shop, then shipping. One plan and one point of contact covers all of it.' },
    { q: 'How do I pay?', a: 'By bank transfer, in stages for larger jobs. Details are in your quote.' },
  ],
  ja: [
    { q: '海外のお客様にも対応していますか？', a: 'はい。お客様の多くは海外の方です。メールとメッセージでやり取りし、写真と動画で進捗をお送りします。' },
    { q: '自分の国にこの車を輸入できますか？', a: '輸入の条件は国によって異なります（例：アメリカの25年ルール）。まず現地の輸入代行業者にご確認ください。確認すべき点のご相談に乗ります。' },
    { q: '複数のサービスを組み合わせられますか？', a: 'はい。オークションで購入し、東京のショップで製作し、輸出する流れがよくあります。一つのプラン、一つの窓口で対応します。' },
    { q: '支払い方法は？', a: '銀行振込です。大きなご依頼は分割になります。詳細は見積もりに記載します。' },
  ],
};

export const budgets = ['Under ¥1M', '¥1M to ¥3M', '¥3M to ¥6M', '¥6M to ¥10M', 'Over ¥10M'];
