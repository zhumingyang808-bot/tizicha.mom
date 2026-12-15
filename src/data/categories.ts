export interface CategoryMeta {
  slug: string;
  name: string;
  href: string;
  description: string;
  groupKey: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'guides',
    name: '专题文章',
    href: '/guides/',
    description: '2026–2027 梯子选购总纲、榜单阅读方法、稳定性与新手入门支柱指南。',
    groupKey: 'core',
  },
  {
    slug: 'reviews',
    name: '深度评测',
    href: '/reviews/',
    description: '重点推荐品牌的套餐结构、计费周期、优惠码与线路条件深度解析。',
    groupKey: 'review',
  },
  {
    slug: 'budget',
    name: '费用与预算',
    href: '/budget/',
    description: '按月付、季付、年付、一次性流量包及不同预算档位拆解真实成本。',
    groupKey: 'budget',
  },
  {
    slug: 'software',
    name: '设备与软件',
    href: '/software/',
    description: 'Windows、macOS、iPhone、Android 与 iPad 客户端兼容与使用指南。',
    groupKey: 'software',
  },
  {
    slug: 'knowledge',
    name: '网络百科',
    href: '/knowledge/',
    description: 'IEPL/IPLC 专线、流量倍率、IP 类型与流量消耗基础概念解析。',
    groupKey: 'knowledge',
  },
  {
    slug: 'stability',
    name: '网络稳定性',
    href: '/stability/',
    description: '延迟、丢包、抖动与晚高峰体验波动成因与排查思路。',
    groupKey: 'stability',
  },
  {
    slug: 'ai-streaming',
    name: 'AI 与影音',
    href: '/ai-streaming/',
    description: 'ChatGPT、Gemini 与高清流媒体的网络环境及流量预算评估。',
    groupKey: 'ai',
  },
  {
    slug: 'troubleshooting',
    name: '故障排查',
    href: '/troubleshooting/',
    description: '断连、订阅更新失败、关闭代理后无法上网等常见故障定位与恢复。',
    groupKey: 'troubleshoot',
  },
  {
    slug: 'risk',
    name: '风险与长期使用',
    href: '/risk/',
    description: '长期订阅风险评估、年付核对清单、仿冒站识别与隐私注意事项。',
    groupKey: 'risk',
  },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));
