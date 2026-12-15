export interface ToolMeta {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  description: string;
  formula: string;
  example: string;
  limits: string;
  faq: { q: string; a: string }[];
  relatedArticles: { title: string; href: string }[];
}

export const TOOLS: ToolMeta[] = [
  {
    id: 'plan-cost',
    number: '01',
    name: '套餐费用计算器',
    shortDesc: '月付、季付、年付折算与年度总支出核算',
    description: '输入套餐实付金额与计费周期，换算月均参考支出与 12 个月总费用，避免把年付折合月均价误当成实际月付门槛。',
    formula: '月均支出 = 实付金额 ÷ 周期月数；年化支出 = 月均支出 × 12',
    example: '109 元年付 ÷ 12 个月 ≈ 9.08 元/月；20 元月付 × 12 个月 = 240 元/年',
    limits: '仅做数学周期折算，不包含首购优惠后次年原价续费差异或手续费。',
    faq: [
      { q: '为什么年付折合月均不能直接当作月付价格？', a: '年付需要一次性预付全年费用且受限于服务商退款政策，实际资金占用和风险高于按月续费。' },
      { q: '一次性不限时套餐适用这个计算器吗？', a: '不适用。一次性流量包按总流量消耗结束，没有固定月度周期，应使用每 GB 成本计算器。' },
    ],
    relatedArticles: [
      { title: '月付、季付和年付哪个更划算', href: '/budget/monthly-vs-annual-plans/' },
      { title: '优惠码、首购折扣与续费价格有哪些区别', href: '/budget/coupons-and-renewal-pricing/' },
    ],
  },
  {
    id: 'cost-per-gb',
    number: '02',
    name: '每GB成本计算器',
    shortDesc: '按实付价格与有效流量计算单 GB 成本',
    description: '结合套餐价格、标称流量与节点倍率，核算每 1GB 实际可用流量的成本，用于横向比较不同档位套餐。',
    formula: '有效流量 = 标称流量 ÷ 节点倍率；每 GB 成本 = 套餐价格 ÷ 有效流量',
    example: '20 元购买 120GB（1 倍率）≈ 0.167 元/GB；若为 2 倍率则有效 60GB，约 0.333 元/GB',
    limits: '按统一倍率估算；若混合使用不同倍率节点，实际单价会随使用比例浮动。',
    faq: [
      { q: '每 GB 成本越低一定越划算吗？', a: '不一定。若流量远超个人每月实际消耗且月底清零，未用完的配额同样构成沉没成本。' },
    ],
    relatedArticles: [
      { title: '每月20元预算能买多少流量', href: '/budget/20-yuan-budget-traffic/' },
      { title: '一次性不限时流量包的真实成本', href: '/budget/pay-as-you-go-real-cost/' },
    ],
  },
  {
    id: 'multiplier',
    number: '03',
    name: '流量倍率计算器',
    shortDesc: '换算 1x/2x/3x 倍率下的实际可用流量',
    description: '根据套餐标称总流量与目标节点倍率，计算实际可传输的数据量以及单次任务扣减的账面流量。',
    formula: '实际可用流量 = 标称流量 ÷ 倍率；账面消耗 = 实际传输量 × 倍率',
    example: '120GB 套餐在 2 倍倍率节点下，实际可用流量为 60GB',
    limits: '不同服务商对特殊专线、家宽或高峰节点的倍率规则可能动态调整，使用前需在客户端节点列表确认。',
    faq: [
      { q: '为什么明明只下载了 10GB 文件，后台却显示消耗 20GB？', a: '因为所选节点设置了 2 倍流量倍率，后台按实际传输量乘以倍率进行扣减。' },
    ],
    relatedArticles: [
      { title: '流量倍率1倍、2倍和3倍如何计算', href: '/knowledge/traffic-multiplier-explained/' },
    ],
  },
  {
    id: 'monthly-demand',
    number: '04',
    name: '月流量需求估算器',
    shortDesc: '按 AI 对话、网页、视频与会议习惯估算月流量',
    description: '根据每日网页浏览、AI 工具使用、高清视频观看及视频会议时长，估算每月所需基础流量配额。',
    formula: '月需求 ≈ (日网页×0.08 + 日AI×0.03 + 日高清视频×1.5 + 日会议×0.9) × 30 天',
    example: '每天 1 小时 1080p 视频 + 2 小时网页/AI ≈ 每月约 50–65GB，建议预留 20% 冗余',
    limits: '不同视频平台码率差异较大（1080p 通常 1.2–3GB/小时，4K 可达 7GB/小时以上），估算结果仅供参考。',
    faq: [
      { q: '只用 ChatGPT、Gemini 和查资料需要买多大流量？', a: '纯文字与轻度网页浏览通常每月 20–50GB 即可满足，但若频繁上传下载大文件或看视频则需 100GB 以上。' },
    ],
    relatedArticles: [
      { title: '每月100GB流量可以使用多久', href: '/knowledge/how-long-100gb-lasts/' },
      { title: 'AI对话、网页浏览和视频流量预算比较', href: '/ai-streaming/ai-web-video-traffic-budget/' },
    ],
  },
  {
    id: 'bandwidth-speed',
    number: '05',
    name: '带宽与下载速度换算',
    shortDesc: 'Mbps 带宽与 MB/s 下载速率十进制换算',
    description: '将运营商或服务商常用的 Mbps（兆比特每秒）带宽指标换算为文件下载器常见的 MB/s（兆字节每秒）。',
    formula: '理论下载速度 (MB/s) = 带宽 (Mbps) ÷ 8（采用十进制网络传输单位：1 Byte = 8 bits）',
    example: '100Mbps 带宽理论最高下载速度为 12.50 MB/s',
    limits: '协议封装开销、TCP 拥塞控制与跨境路由丢包会使实际可用吞吐低于理论最大值。',
    faq: [
      { q: '为什么 100M 宽带下载显示最高只有 12MB/s 左右？', a: '宽带单位是比特（bit），文件大小单位是字节（Byte），1 字节等于 8 比特，因此需除以 8。' },
    ],
    relatedArticles: [
      { title: '为什么节点延迟低但网页加载慢', href: '/knowledge/low-ping-slow-loading/' },
    ],
  },
  {
    id: 'download-time',
    number: '06',
    name: '文件下载耗时计算器',
    shortDesc: '按文件大小与有效带宽估算下载耗时',
    description: '使用十进制网络传输单位（1GB = 1000MB = 8000Mb）估算指定体积文件在稳定有效速率下的传输时间。',
    formula: '耗时（秒）= 文件大小 (GB) × 8000 ÷ 有效带宽 (Mbps)',
    example: '以 100Mbps 稳定下载 5GB 文件：5 × 8000 ÷ 100 = 400 秒 = 6 分 40 秒',
    limits: '假设传输全程速率恒定，未计入服务器限速或本地磁盘写入瓶颈。',
    faq: [
      { q: '这里为什么按 1GB = 1000MB 计算而不是 1024？', a: '网络带宽（Mbps、Gbps）统一采用国际十进制标准（10^3），因此文件传输耗时按十进制换算最准确。' },
    ],
    relatedArticles: [
      { title: '高清视频每小时消耗多少流量', href: '/ai-streaming/hd-video-traffic-consumption/' },
    ],
  },
  {
    id: 'brand-compare',
    number: '07',
    name: '多品牌套餐对比工具',
    shortDesc: '2–4 家品牌首付、月均、倍率与每 GB 成本对照',
    description: '从已收录品牌中选择 2 至 4 家，并排对比入门套餐金额、折算月均、年化支出、流量倍率与购买条件。',
    formula: '基于各品牌数据库已核查字段实时横向对照',
    example: '同时对比快狸月狸、极连云入门版、光年梯年付、光速云月付的单 GB 成本差异',
    limits: '部分品牌暂未公布详细线路或倍率字段时以「暂未公布」标注，不以推测值填充。',
    faq: [
      { q: '为什么部分品牌某些对比格显示「暂未公布」？', a: '代表当前公开资料中未明确标注该字段，梯子查不会自行补造未确认的参数。' },
    ],
    relatedArticles: [
      { title: '机场推荐排行榜怎么看？价格与线路比较方法', href: '/guides/how-to-read-ranking-and-compare/' },
    ],
  },
  {
    id: 'stability-log',
    number: '08',
    name: '网络稳定性记录工具',
    shortDesc: '记录真实测速/延迟样本，自动统计均值与中位数',
    description: '由用户手动录入自己在不同时段测试的延迟（ms）或下载速度（Mbps），在本地浏览器保存并计算均值、中位数、极值与趋势。',
    formula: '均值 = 总和 ÷ 样本数；中位数 = 排序后中间值；支持本地 localStorage 持久化与删除',
    example: '录入早/中/晚三次真实延迟（如 45ms、52ms、88ms），自动得出均值 61.7ms、中位数 52ms',
    limits: '所有数据仅存储在当前浏览器本地，清除浏览器缓存会丢失；工具不生成任何预设或虚假测速样本。',
    faq: [
      { q: '记录的数据会上传到服务器吗？', a: '不会。所有记录仅保存在您本地浏览器的 localStorage 中，可随时单条删除或清空。' },
    ],
    relatedArticles: [
      { title: '网络延迟、丢包和抖动分别影响什么', href: '/stability/latency-packet-loss-jitter/' },
      { title: '为什么晚高峰网络体验容易下降', href: '/stability/evening-peak-congestion/' },
    ],
  },
];
