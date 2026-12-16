/**
 * Business details that are not decided yet. Change them here and they update
 * everywhere on the site. Anything set to an empty string is hidden.
 */
export const business = {
  // TODO(Yohey): business name or brand. Placeholder until decided.
  name: 'YOHEY',
  tagline: { en: 'Japan car services, Tokyo', ja: '東京発・日本の車サービス' },
  // TODO(Yohey): real contact channels. Leave '' to hide a channel.
  email: 'hello@example.com',
  whatsapp: '', // e.g. 'https://wa.me/81XXXXXXXXXX'
  instagram: '', // e.g. 'https://instagram.com/handle'
  line: '', // e.g. 'https://line.me/ti/p/XXXX'
  replyTime: { en: 'Usually within 1 to 2 days', ja: '通常1〜2日以内に返信します' },
  since: 2017,
};

/**
 * Services marked `status: proposed` in src/content/services are ideas from the
 * site plan that Yohey has not approved yet. Set to false to hide them.
 */
export const showProposedServices = true;
