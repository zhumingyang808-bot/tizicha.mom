export interface UpdateRecord {
  date: string;
  type: 'initial-audit' | 'price-check' | 'coupon-note' | 'system';
  typeLabel: string;
  brandName: string | null;
  summary: string;
  detail: string;
}

export const UPDATES: UpdateRecord[] = [
  {
    date: '2026-12-15',
    type: 'initial-audit',
    typeLabel: '首次建库核查',
    brandName: '全部 30 家品牌',
    summary: '完成梯子查 V1.0 品牌数据库首次全量建档与去重核查。',
    detail: '收录 30 家独立品牌（快狸、极连云、光年梯、大佬云、光速云、暮光加速及第 7–30 名全部品牌），统一核对注册链接、邀请码大小写与原始套餐口径。',
  },
  {
    date: '2026-12-15',
    type: 'price-check',
    typeLabel: '套餐口径核对',
    brandName: '快狸',
    summary: '录入快狸 8 款套餐并标注美国静态家宽周期待核实提示。',
    detail: '核实月狸 ¥15/66GB、小狸 ¥22/150GB、灵狸 ¥35/300GB、天狸 ¥130/1TB、森狸 ¥120/年、狸王 100G ¥99、狸王 300G ¥296；美国静态家宽 ¥700/500GB 因存在一次性与月付两种描述，已单列核实提示。',
  },
  {
    date: '2026-12-15',
    type: 'coupon-note',
    typeLabel: '优惠码差异记录',
    brandName: '极连云 / 光年梯 / edgenova / 速界',
    summary: '保留优惠码大小写及正文与汇总清单差异备注。',
    detail: '记录 jly888/JLY888、gnt80/GNT80 大小写差异，以及 edgenova（xk808）、速界（sujie888）正文标注暂无与汇总清单并存的情况，供用户在结算页实测确认。',
  },
  {
    date: '2026-12-15',
    type: 'system',
    typeLabel: '工具上线',
    brandName: null,
    summary: '上线 8 款网络费用、流量倍率与本地稳定性记录工具。',
    detail: '支持套餐周期折算、每 GB 成本核算、倍率换算、月流量估算、带宽下载换算、下载耗时、多品牌对比及浏览器本地稳定性样本统计。',
  },
];
