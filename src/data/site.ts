export const SITE = {
  name: '梯子查',
  domain: 'tizicha.mom',
  url: 'https://tizicha.mom',
  slogan: '买梯子之前，先查一查。',
  badge: '2026–2027 选购指南',
  homeH1: '梯子推荐与机场查询',
  homeTitle: '梯子查 - 2026–2027梯子推荐、机场查询与套餐对比',
  homeDescription:
    '梯子查提供机场品牌查询、梯子推荐、套餐价格比较、流量费用计算、客户端指南与网络知识，帮助用户了解不同服务的价格和使用条件。',
  heroIntro:
    '查询机场价格、套餐流量、线路特点及设备兼容性，比较不同网络服务的实际使用条件。',
  language: 'zh-CN',
  themeColor: '#155EEF',
  bgColor: '#FFFFFF',
  publishedDate: '2026-12-15',
  updatedDate: '2026-12-15',
  email: 'contact@tizicha.mom',
  disclosure:
    '部分品牌注册链接包含推广归属标识（rel="sponsored"），但所有套餐价格、流量额度、倍率与限制均依据对应服务商公开资料整理，并保留最近核查日期。',
} as const;

export function isIndexable(): boolean {
  return process.env.PUBLIC_INDEXABLE === 'true';
}
