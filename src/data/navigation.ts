export interface NavItem {
  label: string;
  href: string;
  description?: string;
  icon?: 'compass' | 'layers' | 'search' | 'laptop' | 'book' | 'wrench';
  children?: NavItem[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '梯子推荐',
    href: '/recommend/',
    icon: 'compass',
    children: [
      { label: '年度梯子推荐', href: '/recommend/', description: '按预算与使用场景筛选入口' },
      { label: '稳定梯子', href: '/guides/how-to-choose-stable-ladder/', description: '影响长期连接稳定性的核心要素' },
      { label: '便宜梯子', href: '/guides/are-cheap-airports-worth-it/', description: '低价套餐成本结构与适用边界' },
      { label: '新手选购', href: '/guides/first-time-buyer-checklist/', description: '第一次购买前必须核对的清单' },
      { label: '长期使用指南', href: '/guides/2026-2027-ladder-buying-guide/', description: '2026–2027 选购总纲与避坑方法' },
    ],
  },
  {
    label: '机场排行',
    href: '/ranking/',
    icon: 'layers',
    children: [
      { label: '机场排行榜', href: '/ranking/', description: '编辑推荐排序与核心参数总览' },
      { label: '全部30家品牌', href: '/brands/', description: '多维筛选与排序的完整品牌库' },
      { label: '独立品牌评测', href: '/reviews/', description: '重点推荐品牌套餐与条件解析' },
      { label: '重点品牌推荐', href: '/reviews/kuaili-review/', description: 'TOP 01 快狸套餐与专线深度解析' },
      { label: '优惠码查询', href: '/coupons/', description: '最新可用优惠码与适用范围核对' },
    ],
  },
  {
    label: '查询与对比',
    href: '/pricing/',
    icon: 'search',
    children: [
      { label: '套餐价格查询', href: '/pricing/', description: '按预算区间与周期检索套餐' },
      { label: '月付套餐', href: '/pricing/?cycle=monthly', description: '按月计费灵活试用方案' },
      { label: '年付套餐', href: '/pricing/?cycle=annual', description: '年度订阅实付金额与折算参考' },
      { label: '一次性套餐', href: '/pricing/?cycle=one-time', description: '不限时流量包与长期备用储备' },
      { label: '多品牌对比', href: '/compare/', description: '2–4 家品牌关键指标并排对照' },
      { label: '预算选择', href: '/budget/', description: '10 元内至 50 元以上预算指南' },
    ],
  },
  {
    label: '软件指南',
    href: '/software/',
    icon: 'laptop',
    children: [
      { label: 'Windows', href: '/software/windows-client-guide/', description: 'Clash Verge Rev 与 v2rayN 选型' },
      { label: 'macOS', href: '/software/macos-chip-compatibility/', description: 'Apple Silicon 与 Intel 兼容说明' },
      { label: 'iPhone', href: '/software/iphone-client-guide/', description: 'Shadowrocket 与外区安装要点' },
      { label: 'iPad', href: '/software/ipad-multi-device-guide/', description: '平板多设备在线限制与分流' },
      { label: 'Android', href: '/software/android-client-compatibility/', description: 'ARM64 架构与后台保活配置' },
    ],
  },
  {
    label: '网络百科',
    href: '/knowledge/',
    icon: 'book',
    children: [
      { label: '节点与线路', href: '/knowledge/iepl-vs-iplc-lines/', description: 'IEPL、IPLC 与普通中转线路差异' },
      { label: '流量倍率', href: '/knowledge/traffic-multiplier-explained/', description: '1 倍、2 倍与 3 倍扣减计算方式' },
      { label: '网络稳定性', href: '/stability/', description: '延迟、丢包、抖动与晚高峰波动' },
      { label: 'AI与影音', href: '/ai-streaming/', description: 'ChatGPT、Gemini 与高清视频流量' },
      { label: '风险指南', href: '/risk/', description: '年付风险评估、防骗与退款注意' },
    ],
  },
  {
    label: '问题排查',
    href: '/troubleshooting/',
    icon: 'wrench',
    children: [
      { label: '连接异常', href: '/troubleshooting/sudden-connection-failure/', description: '突然无法连接或断流的排查顺序' },
      { label: '订阅异常', href: '/troubleshooting/subscription-update-failed/', description: '订阅拉取失败与 403/超时处理' },
      { label: '速度异常', href: '/troubleshooting/same-network-different-device-speed/', description: '同网络不同设备速率差异定位' },
      { label: '设备兼容', href: '/troubleshooting/client-stopped-working-new-device/', description: '更换设备后配置失效与权限恢复' },
    ],
  },
  { label: '工具箱', href: '/tools/' },
];

export const FOOTER_COLUMNS = {
  brand: {
    title: '梯子查',
    description:
      '专注于中文网络服务与机场参数检索的独立查询实验室，提供套餐比较、费用换算、客户端兼容说明与长期使用风险参考。',
    contact: 'contact@tizicha.mom',
  },
  explore: {
    title: '核心栏目',
    links: [
      { label: '梯子推荐', href: '/recommend/' },
      { label: '机场排行榜', href: '/ranking/' },
      { label: '品牌查询', href: '/brands/' },
      { label: '套餐查询', href: '/pricing/' },
      { label: '品牌对比', href: '/compare/' },
      { label: '优惠码查询', href: '/coupons/' },
      { label: '在线工具箱', href: '/tools/' },
      { label: '软件指南', href: '/software/' },
      { label: '网络百科', href: '/knowledge/' },
      { label: '故障排查', href: '/troubleshooting/' },
    ],
  },
  trust: {
    title: '站点规范',
    links: [
      { label: '关于梯子查', href: '/about/' },
      { label: '推荐与评测方法', href: '/methodology/' },
      { label: '资料更新记录', href: '/updates/' },
      { label: '纠错说明', href: '/corrections/' },
      { label: '隐私政策', href: '/privacy/' },
      { label: '使用条款', href: '/terms/' },
      { label: '免责声明', href: '/disclaimer/' },
      { label: 'HTML 网站地图', href: '/sitemap/' },
    ],
  },
};
