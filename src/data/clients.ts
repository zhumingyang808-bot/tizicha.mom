export interface ClientApp {
  id: string;
  name: string;
  platforms: ('Windows' | 'macOS' | 'iPhone' | 'iPad' | 'Android')[];
  core: string;
  protocols: string[];
  license: string;
  summary: string;
  notes: string;
}

export const CLIENTS: ClientApp[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: ['Windows', 'macOS'],
    core: 'Mihomo (Clash Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    license: '开源桌面客户端（GPL-3.0）',
    summary: '基于 Tauri 与 Mihomo 内核的桌面客户端，支持 Windows 与 macOS（含 Apple Silicon），适合订阅管理与规则分流。',
    notes: '需从官方 GitHub Release 下载，使用 TUN 模式时可能需要系统管理员权限。',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    platforms: ['iPhone', 'iPad'],
    core: '自研核心',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    license: 'App Store 付费应用（非中国区账号）',
    summary: 'iOS 与 iPadOS 生态最常用的通用代理客户端，支持扫码、订阅导入与基础规则分流。',
    notes: '中国区 App Store 未上架，需使用合规外区 Apple ID 下载。',
  },
  {
    id: 'clash-meta-android',
    name: 'Clash Meta for Android',
    platforms: ['Android'],
    core: 'Mihomo (Clash Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    license: '开源 Android 客户端',
    summary: '兼容 Mihomo 内核与 VLESS 等新协议的安卓客户端，支持分应用代理与订阅自动更新。',
    notes: '建议从官方开源发布页核对签名安装包，避免使用来源不明的修改版。',
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    platforms: ['Windows', 'macOS'],
    core: 'Xray-core / sing-box / Mihomo',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    license: '开源客户端',
    summary: '老牌多内核代理前端，支持切换 Xray 与 sing-box 内核，适合需要灵活测试不同协议的桌面用户。',
    notes: 'Windows 下切换系统代理后若异常退出，需手动恢复系统代理设置。',
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    platforms: ['Android'],
    core: 'Xray-core',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks'],
    license: '开源 Android 客户端',
    summary: '轻量级安卓客户端，占用资源低，适合对复杂分流规则要求不高的移动用户。',
    notes: '支持导入通用订阅链接与单节点分享链接。',
  },
  {
    id: 'stash-surge',
    name: 'Stash / Loon / Surge',
    platforms: ['iPhone', 'iPad', 'macOS'],
    core: '各自独立内核',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks'],
    license: '商业付费软件',
    summary: '面向 Apple 生态的进阶网络工具，提供脚本重写、策略组测速与精细分流。',
    notes: '部分机场订阅若使用专属转换模板，需确认是否兼容 Clash 或 Surge 配置格式。',
  },
];

export const DEVICE_GUIDES = [
  {
    os: 'Windows',
    recommendedClients: ['Clash Verge Rev', 'v2rayN'],
    keyPoints: '注意区分 x64 与 ARM64 安装包；关闭客户端前先取消系统代理或退出 TUN 模式。',
    articleHref: '/software/windows-client-guide/',
  },
  {
    os: 'macOS',
    recommendedClients: ['Clash Verge Rev', 'v2rayN', 'Surge'],
    keyPoints: '区分 Apple Silicon（M1–M4）与 Intel 芯片版本；首次开启系统代理需授权。',
    articleHref: '/software/macos-chip-compatibility/',
  },
  {
    os: 'iPhone',
    recommendedClients: ['Shadowrocket', 'Stash', 'Loon'],
    keyPoints: '需要非国区 Apple ID 从 App Store 安装；切勿在设备设置中登录他人共享 iCloud。',
    articleHref: '/software/iphone-client-guide/',
  },
  {
    os: 'Android',
    recommendedClients: ['Clash Meta for Android', 'v2rayNG'],
    keyPoints: '注意区分 arm64-v8a 与 armeabi-v7a 架构；开启后台保活防止系统杀进程。',
    articleHref: '/software/android-client-compatibility/',
  },
  {
    os: 'iPad',
    recommendedClients: ['Shadowrocket', 'Stash'],
    keyPoints: '多数机场按同时在线设备数或 IP 限制，手机与 iPad 同时使用前需确认设备限制。',
    articleHref: '/software/ipad-multi-device-guide/',
  },
];
