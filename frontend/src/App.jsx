import { useState, useRef, useEffect } from "react";

const i18n = {
  zh: {
    brand: "TST Predict",
    nav: { product: "产品", features: "功能", upload: "数据预测", api: "API 接入", pricing: "定价", dashboard: "控制台" },
    hero: {
      tag: "基于 Temporal Shift Transformer",
      title: "时序预测，\n重新定义精度。",
      subtitle: "上传历史数据，获取高精度时序预测与数据可用性分析报告。支持 Web 端交互与 Agent API 逐笔调用。",
      cta1: "立即体验",
      cta2: "查看 API 文档"
    },
    features: {
      title: "核心能力",
      subtitle: "从数据上传到洞察产出，端到端覆盖",
      items: [
        { icon: "⚡", title: "TST 模型推理", desc: "基于训练好的 Temporal Shift Transformer，支持多变量、多步长时序预测。自动适配数据频率与维度。" },
        { icon: "📊", title: "数据质量分析", desc: "自动检测缺失值、异常值、频率一致性、平稳性。输出数据可用性评分与改善建议。" },
        { icon: "📄", title: "智能报告生成", desc: "每次推理后自动生成分析报告，涵盖预测结果、置信区间、数据健康度及模型诊断。" },
        { icon: "🔌", title: "Agent API 接入", desc: "RESTful API 支持逐笔调用，按次计费。可作为 AI Agent 工具链中的预测节点，无缝集成。" },
        { icon: "🔒", title: "企业级安全", desc: "数据传输全程 TLS 加密，存储隔离。支持 VPC 部署与自定义数据保留策略。" },
        { icon: "🌐", title: "多语言支持", desc: "中英双语界面与 API 响应，报告支持多语言输出。面向全球客户无障碍交付。" }
      ]
    },
    upload: {
      title: "数据预测",
      subtitle: "上传历史时序数据，获取预测结果与分析报告",
      dropzone: "拖拽文件到此处，或点击上传",
      formats: "支持 CSV, JSON, Parquet · 最大 50MB",
      config: "预测配置",
      horizon: "预测步长",
      freq: "数据频率",
      freqOptions: ["自动检测", "分钟", "小时", "日", "周", "月"],
      confidence: "置信区间",
      target: "目标列",
      targetPlaceholder: "输入目标列名称",
      submit: "开始预测",
      processing: "模型推理中...",
      resultTitle: "预测结果",
      reportTitle: "数据质量报告",
      metrics: { score: "可用性评分", missing: "缺失率", outlier: "异常值", stationarity: "平稳性" },
      suggestions: "改善建议",
      suggestionItems: [
        "建议对第 3、17 行缺失值进行线性插值填充",
        "列 'revenue' 存在 2 个离群点（Z-score > 3），建议 Winsorize 处理",
        "数据整体平稳性良好，适合 TST 模型直接建模"
      ]
    },
    api: {
      title: "Agent API 接入",
      subtitle: "将 TST 预测能力集成到你的 AI Agent 工作流中",
      endpoint: "API 端点",
      reqTitle: "请求示例",
      resTitle: "响应示例",
      webhookTitle: "Webhook 回调",
      webhookDesc: "大批量推理支持异步模式，完成后 Webhook 通知",
      sdkLangs: ["Python", "Node.js", "Go", "Rust"]
    },
    pricing: {
      title: "灵活定价",
      subtitle: "按需使用，按量计费",
      plans: [
        { name: "Free", price: "¥0", period: "/月", desc: "个人探索与原型验证", features: ["100 次调用/月", "单文件 ≤5MB", "基础质量报告", "社区支持"], cta: "免费开始" },
        { name: "Pro", price: "¥299", period: "/月", desc: "中小团队与产品集成", features: ["10,000 次调用/月", "批量上传 ≤50MB", "完整报告 + PDF", "Webhook", "邮件支持"], cta: "开始试用", popular: true },
        { name: "Enterprise", price: "定制", period: "", desc: "大规模部署与定制需求", features: ["不限调用", "私有化部署", "模型微调", "SLA 99.9%", "专属支持", "VPC 隔离"], cta: "联系我们" }
      ]
    },
    dashboard: {
      title: "控制台",
      tabs: { overview: "概览", history: "历史报告", keys: "API Keys", models: "模型管理", sandbox: "数据沙箱", team: "团队", billing: "计费明细" },
      overview: {
        title: "使用概览",
        period: "本月",
        stats: [
          { label: "API 调用次数", value: "3,847", change: "+12.3%", up: true },
          { label: "成功率", value: "99.2%", change: "+0.1%", up: true },
          { label: "平均延迟", value: "1.2s", change: "-8.5%", up: true },
          { label: "本月费用", value: "¥186.40", change: "+5.2%", up: false }
        ],
        chartTitle: "近 7 日调用量"
      },
      history: {
        title: "历史报告",
        filterPlaceholder: "搜索报告...",
        cols: ["报告 ID", "文件名", "状态", "可用性评分", "时间", "操作"],
        rows: [
          { id: "rpt_7f3a", file: "sales_q4.csv", status: "完成", score: 92, time: "2 小时前" },
          { id: "rpt_8b2c", file: "sensor_data.json", status: "完成", score: 78, time: "5 小时前" },
          { id: "rpt_9d1e", file: "traffic_log.csv", status: "完成", score: 85, time: "1 天前" },
          { id: "rpt_4e5f", file: "inventory.parquet", status: "失败", score: null, time: "1 天前" },
          { id: "rpt_2a3b", file: "weather_hist.csv", status: "完成", score: 94, time: "3 天前" },
          { id: "rpt_6c7d", file: "stock_prices.csv", status: "完成", score: 88, time: "5 天前" }
        ],
        actions: { view: "查看", download: "下载", retry: "重试" }
      },
      keys: {
        title: "API Key 管理",
        createBtn: "创建新 Key",
        cols: ["名称", "Key", "权限", "调用次数", "创建时间", "状态"],
        rows: [
          { name: "Production", key: "tst_sk_prod_...7f3a", scope: "读写", calls: "3,201", created: "2026-01-15", active: true },
          { name: "Staging", key: "tst_sk_stg_...8b2c", scope: "读写", calls: "646", created: "2026-02-20", active: true },
          { name: "Read-only", key: "tst_sk_ro_...4e5f", scope: "只读", calls: "0", created: "2026-03-10", active: false }
        ],
        active: "活跃",
        inactive: "已禁用"
      },
      models: {
        title: "模型版本管理",
        current: "当前生产版本",
        versions: [
          { version: "v2.4.1", date: "2026-03-15", status: "生产", metrics: { mae: "0.0312", rmse: "0.0487", mape: "2.8%" }, notes: "优化长序列推理性能，降低 15% 延迟" },
          { version: "v2.3.0", date: "2026-02-01", status: "可用", metrics: { mae: "0.0341", rmse: "0.0523", mape: "3.1%" }, notes: "支持多变量输入，新增频率自动检测" },
          { version: "v2.2.0", date: "2026-01-10", status: "已归档", metrics: { mae: "0.0389", rmse: "0.0576", mape: "3.6%" }, notes: "基础 TST 模型，单变量预测" }
        ],
        cols: ["版本", "发布日期", "MAE", "RMSE", "MAPE", "状态"],
        changelog: "更新日志",
        rollback: "回滚"
      },
      sandbox: {
        title: "数据沙箱",
        desc: "使用预置示例数据集，零门槛体验 TST 预测能力",
        datasets: [
          { name: "航空旅客量", desc: "经典月度航空数据，144 条记录", rows: 144, cols: 2, freq: "月度", icon: "✈" },
          { name: "电力负荷", desc: "每小时电网负荷数据，含温度特征", rows: 8760, cols: 5, freq: "小时", icon: "⚡" },
          { name: "股票价格", desc: "A 股某标的日线 OHLCV 数据", rows: 2400, cols: 6, freq: "日", icon: "📈" },
          { name: "IoT 传感器", desc: "工业设备振动与温度流数据", rows: 50000, cols: 8, freq: "分钟", icon: "🏭" }
        ],
        tryBtn: "体验预测",
        info: { rows: "行数", cols: "列数", freq: "频率" }
      },
      team: {
        title: "团队管理",
        inviteBtn: "邀请成员",
        roles: { owner: "拥有者", admin: "管理员", member: "成员", viewer: "观察者" },
        cols: ["成员", "角色", "加入时间", "最近活跃", "状态"],
        members: [
          { name: "张明", email: "ming@company.com", role: "owner", joined: "2026-01-01", lastActive: "刚刚", avatar: "ZM" },
          { name: "李薇", email: "wei@company.com", role: "admin", joined: "2026-01-15", lastActive: "2 小时前", avatar: "LW" },
          { name: "王强", email: "qiang@company.com", role: "member", joined: "2026-02-20", lastActive: "1 天前", avatar: "WQ" },
          { name: "陈思", email: "si@company.com", role: "viewer", joined: "2026-03-05", lastActive: "3 天前", avatar: "CS" }
        ],
        online: "在线",
        offline: "离线"
      },
      billing: {
        title: "计费明细",
        summary: "本月账单摘要",
        exportBtn: "导出账单",
        alertBtn: "设置告警",
        summaryItems: [
          { label: "API 调用费", value: "¥153.60" },
          { label: "存储费用", value: "¥12.80" },
          { label: "报告生成", value: "¥20.00" },
          { label: "合计", value: "¥186.40", bold: true }
        ],
        recentTitle: "近期调用记录",
        recentCols: ["时间", "请求 ID", "类型", "耗时", "状态", "费用"],
        recentRows: [
          { time: "14:32:15", id: "req_a1b2", type: "forecast", duration: "0.8s", status: "成功", cost: "¥0.04" },
          { time: "14:28:03", id: "req_c3d4", type: "forecast", duration: "1.2s", status: "成功", cost: "¥0.04" },
          { time: "14:15:47", id: "req_e5f6", type: "batch", duration: "4.5s", status: "成功", cost: "¥0.20" },
          { time: "13:58:22", id: "req_g7h8", type: "forecast", duration: "0.9s", status: "成功", cost: "¥0.04" },
          { time: "13:42:10", id: "req_i9j0", type: "report", duration: "2.1s", status: "成功", cost: "¥0.08" },
          { time: "13:30:55", id: "req_k1l2", type: "forecast", duration: "—", status: "失败", cost: "¥0.00" }
        ],
        usageTitle: "用量趋势",
        alertTitle: "用量告警",
        alertDesc: "当月调用量超过阈值时发送通知",
        alertThreshold: "告警阈值",
        alertChannel: "通知渠道",
        alertChannels: ["邮件", "Webhook", "短信"]
      }
    },
    footer: {
      desc: "基于 Temporal Shift Transformer 的时序预测服务平台",
      col1: { title: "产品", links: ["功能介绍", "API 文档", "定价", "更新日志"] },
      col2: { title: "资源", links: ["快速开始", "技术博客", "模型论文", "常见问题"] },
      col3: { title: "公司", links: ["关于我们", "联系方式", "隐私政策", "服务条款"] },
      copyright: "© 2026 TST Predict. All rights reserved."
    }
  },
  en: {
    brand: "TST Predict",
    nav: { product: "Product", features: "Features", upload: "Predict", api: "API", pricing: "Pricing", dashboard: "Console" },
    hero: {
      tag: "Powered by Temporal Shift Transformer",
      title: "Time-series prediction,\nredefined.",
      subtitle: "Upload historical data to get high-accuracy forecasts and data usability reports. Web interface + Agent API with per-call billing.",
      cta1: "Try now",
      cta2: "View API docs"
    },
    features: {
      title: "Core capabilities",
      subtitle: "End-to-end coverage from data upload to insight delivery",
      items: [
        { icon: "⚡", title: "TST model inference", desc: "Powered by a trained Temporal Shift Transformer. Multi-variate, multi-horizon forecasting with automatic frequency and dimension adaptation." },
        { icon: "📊", title: "Data quality analysis", desc: "Auto-detect missing values, outliers, frequency consistency, and stationarity. Outputs a data usability score with actionable suggestions." },
        { icon: "📄", title: "Smart report generation", desc: "Auto-generated analysis report after each inference covering predictions, confidence intervals, data health, and model diagnostics." },
        { icon: "🔌", title: "Agent API access", desc: "RESTful API with per-call billing. Use as a prediction node in your AI Agent toolchain for seamless integration." },
        { icon: "🔒", title: "Enterprise security", desc: "End-to-end TLS encryption, isolated storage. Supports VPC deployment and custom data retention policies." },
        { icon: "🌐", title: "Multilingual support", desc: "Bilingual CN/EN interface and API responses. Reports available in multiple languages for global delivery." }
      ]
    },
    upload: {
      title: "Predict",
      subtitle: "Upload historical time-series data for forecasts and analysis",
      dropzone: "Drag & drop files here, or click to upload",
      formats: "CSV, JSON, Parquet supported · Max 50MB",
      config: "Prediction config",
      horizon: "Forecast horizon",
      freq: "Data frequency",
      freqOptions: ["Auto-detect", "Minute", "Hourly", "Daily", "Weekly", "Monthly"],
      confidence: "Confidence interval",
      target: "Target column",
      targetPlaceholder: "Enter target column name",
      submit: "Run prediction",
      processing: "Running inference...",
      resultTitle: "Prediction results",
      reportTitle: "Data quality report",
      metrics: { score: "Usability score", missing: "Missing rate", outlier: "Outliers", stationarity: "Stationarity" },
      suggestions: "Suggestions",
      suggestionItems: [
        "Linear interpolation recommended for missing values in rows 3 and 17",
        "Column 'revenue' has 2 outliers (Z-score > 3); Winsorize treatment suggested",
        "Overall stationarity is good; suitable for direct TST modeling"
      ]
    },
    api: {
      title: "Agent API",
      subtitle: "Integrate TST prediction into your AI Agent workflow",
      endpoint: "API endpoint",
      reqTitle: "Request example",
      resTitle: "Response example",
      webhookTitle: "Webhook callback",
      webhookDesc: "Async mode for batch inference — results via Webhook",
      sdkLangs: ["Python", "Node.js", "Go", "Rust"]
    },
    pricing: {
      title: "Flexible pricing",
      subtitle: "Pay as you go, scale as you grow",
      plans: [
        { name: "Free", price: "$0", period: "/mo", desc: "Exploration and prototyping", features: ["100 calls/month", "Single file ≤5MB", "Basic report", "Community support"], cta: "Get started" },
        { name: "Pro", price: "$39", period: "/mo", desc: "Teams and product integration", features: ["10,000 calls/month", "Batch upload ≤50MB", "Full report + PDF", "Webhook", "Email support"], cta: "Start trial", popular: true },
        { name: "Enterprise", price: "Custom", period: "", desc: "Large-scale deployment", features: ["Unlimited calls", "On-premise", "Model fine-tuning", "99.9% SLA", "Dedicated support", "VPC isolation"], cta: "Contact us" }
      ]
    },
    dashboard: {
      title: "Console",
      tabs: { overview: "Overview", history: "Reports", keys: "API Keys", models: "Models", sandbox: "Sandbox", team: "Team", billing: "Billing" },
      overview: {
        title: "Usage overview",
        period: "This month",
        stats: [
          { label: "API calls", value: "3,847", change: "+12.3%", up: true },
          { label: "Success rate", value: "99.2%", change: "+0.1%", up: true },
          { label: "Avg latency", value: "1.2s", change: "-8.5%", up: true },
          { label: "Monthly cost", value: "$24.80", change: "+5.2%", up: false }
        ],
        chartTitle: "Calls in past 7 days"
      },
      history: {
        title: "Report history",
        filterPlaceholder: "Search reports...",
        cols: ["Report ID", "Filename", "Status", "Score", "Time", "Actions"],
        rows: [
          { id: "rpt_7f3a", file: "sales_q4.csv", status: "Done", score: 92, time: "2 hours ago" },
          { id: "rpt_8b2c", file: "sensor_data.json", status: "Done", score: 78, time: "5 hours ago" },
          { id: "rpt_9d1e", file: "traffic_log.csv", status: "Done", score: 85, time: "1 day ago" },
          { id: "rpt_4e5f", file: "inventory.parquet", status: "Failed", score: null, time: "1 day ago" },
          { id: "rpt_2a3b", file: "weather_hist.csv", status: "Done", score: 94, time: "3 days ago" },
          { id: "rpt_6c7d", file: "stock_prices.csv", status: "Done", score: 88, time: "5 days ago" }
        ],
        actions: { view: "View", download: "Download", retry: "Retry" }
      },
      keys: {
        title: "API Key management",
        createBtn: "Create new key",
        cols: ["Name", "Key", "Scope", "Calls", "Created", "Status"],
        rows: [
          { name: "Production", key: "tst_sk_prod_...7f3a", scope: "Read/Write", calls: "3,201", created: "2026-01-15", active: true },
          { name: "Staging", key: "tst_sk_stg_...8b2c", scope: "Read/Write", calls: "646", created: "2026-02-20", active: true },
          { name: "Read-only", key: "tst_sk_ro_...4e5f", scope: "Read only", calls: "0", created: "2026-03-10", active: false }
        ],
        active: "Active",
        inactive: "Disabled"
      },
      models: {
        title: "Model versions",
        current: "Current production",
        versions: [
          { version: "v2.4.1", date: "2026-03-15", status: "Production", metrics: { mae: "0.0312", rmse: "0.0487", mape: "2.8%" }, notes: "Optimized long-sequence inference, 15% latency reduction" },
          { version: "v2.3.0", date: "2026-02-01", status: "Available", metrics: { mae: "0.0341", rmse: "0.0523", mape: "3.1%" }, notes: "Multi-variate support, auto frequency detection" },
          { version: "v2.2.0", date: "2026-01-10", status: "Archived", metrics: { mae: "0.0389", rmse: "0.0576", mape: "3.6%" }, notes: "Base TST model, univariate forecasting" }
        ],
        cols: ["Version", "Released", "MAE", "RMSE", "MAPE", "Status"],
        changelog: "Changelog",
        rollback: "Rollback"
      },
      sandbox: {
        title: "Data sandbox",
        desc: "Try TST predictions with pre-loaded sample datasets — no data required",
        datasets: [
          { name: "Airline passengers", desc: "Classic monthly airline data, 144 records", rows: 144, cols: 2, freq: "Monthly", icon: "✈" },
          { name: "Power load", desc: "Hourly grid load with temperature features", rows: 8760, cols: 5, freq: "Hourly", icon: "⚡" },
          { name: "Stock prices", desc: "Daily OHLCV data for a single ticker", rows: 2400, cols: 6, freq: "Daily", icon: "📈" },
          { name: "IoT sensors", desc: "Industrial vibration and temperature streams", rows: 50000, cols: 8, freq: "Minute", icon: "🏭" }
        ],
        tryBtn: "Try prediction",
        info: { rows: "Rows", cols: "Columns", freq: "Frequency" }
      },
      team: {
        title: "Team management",
        inviteBtn: "Invite member",
        roles: { owner: "Owner", admin: "Admin", member: "Member", viewer: "Viewer" },
        cols: ["Member", "Role", "Joined", "Last active", "Status"],
        members: [
          { name: "Zhang Ming", email: "ming@company.com", role: "owner", joined: "2026-01-01", lastActive: "Just now", avatar: "ZM" },
          { name: "Li Wei", email: "wei@company.com", role: "admin", joined: "2026-01-15", lastActive: "2 hours ago", avatar: "LW" },
          { name: "Wang Qiang", email: "qiang@company.com", role: "member", joined: "2026-02-20", lastActive: "1 day ago", avatar: "WQ" },
          { name: "Chen Si", email: "si@company.com", role: "viewer", joined: "2026-03-05", lastActive: "3 days ago", avatar: "CS" }
        ],
        online: "Online",
        offline: "Offline"
      },
      billing: {
        title: "Billing details",
        summary: "Monthly billing summary",
        exportBtn: "Export",
        alertBtn: "Set alert",
        summaryItems: [
          { label: "API call fees", value: "$20.40" },
          { label: "Storage", value: "$1.70" },
          { label: "Report generation", value: "$2.70" },
          { label: "Total", value: "$24.80", bold: true }
        ],
        recentTitle: "Recent call log",
        recentCols: ["Time", "Request ID", "Type", "Duration", "Status", "Cost"],
        recentRows: [
          { time: "14:32:15", id: "req_a1b2", type: "forecast", duration: "0.8s", status: "Success", cost: "$0.005" },
          { time: "14:28:03", id: "req_c3d4", type: "forecast", duration: "1.2s", status: "Success", cost: "$0.005" },
          { time: "14:15:47", id: "req_e5f6", type: "batch", duration: "4.5s", status: "Success", cost: "$0.025" },
          { time: "13:58:22", id: "req_g7h8", type: "forecast", duration: "0.9s", status: "Success", cost: "$0.005" },
          { time: "13:42:10", id: "req_i9j0", type: "report", duration: "2.1s", status: "Success", cost: "$0.01" },
          { time: "13:30:55", id: "req_k1l2", type: "forecast", duration: "—", status: "Failed", cost: "$0.00" }
        ],
        usageTitle: "Usage trend",
        alertTitle: "Usage alerts",
        alertDesc: "Get notified when monthly usage exceeds threshold",
        alertThreshold: "Alert threshold",
        alertChannel: "Notification channel",
        alertChannels: ["Email", "Webhook", "SMS"]
      }
    },
    footer: {
      desc: "Time-series prediction platform powered by Temporal Shift Transformer",
      col1: { title: "Product", links: ["Features", "API Docs", "Pricing", "Changelog"] },
      col2: { title: "Resources", links: ["Quick Start", "Blog", "Paper", "FAQ"] },
      col3: { title: "Company", links: ["About", "Contact", "Privacy", "Terms"] },
      copyright: "© 2026 TST Predict. All rights reserved."
    }
  }
};

const codeRequest = `curl -X POST https://api.tst-predict.com/v1/forecast \\
  -H "Authorization: Bearer tst_sk_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "data": [[1.2, 3.4], [1.5, 3.1], ...],
    "horizon": 24,
    "frequency": "hourly",
    "target_col": "value",
    "confidence": 0.95,
    "report": true
  }'`;

const codeResponse = `{
  "request_id": "req_7f3a...",
  "status": "completed",
  "forecast": {
    "values": [3.82, 3.91, 4.03, ...],
    "lower": [3.45, 3.52, 3.61, ...],
    "upper": [4.19, 4.30, 4.45, ...]
  },
  "data_quality": {
    "usability_score": 87,
    "missing_rate": 0.02,
    "outlier_count": 2,
    "stationarity": "good"
  },
  "report_url": "https://api.tst-predict.com/reports/rpt_9e..."
}`;

const sdkPython = `from tst_predict import TSTClient

client = TSTClient(api_key="tst_sk_...")

result = client.forecast(
    data=df,
    horizon=24,
    frequency="hourly",
    target_col="value",
    confidence=0.95
)

print(result.forecast.values)
print(result.data_quality.score)`;

const sdkNode = `import { TSTClient } from 'tst-predict';

const client = new TSTClient({
  apiKey: 'tst_sk_...'
});

const result = await client.forecast({
  data: csvBuffer,
  horizon: 24,
  frequency: 'hourly',
  targetCol: 'value',
  confidence: 0.95
});

console.log(result.forecast.values);`;

const P = "#534AB7";
const PL = "#EEEDFE";

function Badge({ children, color = P, bg = PL }) {
  return <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 10, background: bg, color, fontWeight: 500, fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap" }}>{children}</span>;
}

function Card({ children, style: s, ...props }) {
  return <div style={{ background: "var(--color-background-primary)", borderRadius: 12, border: "0.5px solid var(--color-border-tertiary)", ...s }} {...props}>{children}</div>;
}

function Th({ children }) {
  return <th style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-tertiary)", textAlign: "left", padding: "8px 12px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>{children}</th>;
}

function Td({ children, mono, style: s }) {
  return <td style={{ fontSize: 13, padding: "10px 12px", borderBottom: "0.5px solid var(--color-border-tertiary)", fontFamily: mono ? "'DM Mono', monospace" : "inherit", ...s }}>{children}</td>;
}

function StatusDot({ active, label }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12 }}>
    <span style={{ width: 6, height: 6, borderRadius: "50%", background: active ? "#1D9E75" : "var(--color-border-secondary)" }} />
    <span style={{ color: active ? "#1D9E75" : "var(--color-text-tertiary)" }}>{label}</span>
  </span>;
}

function MiniBarChart({ data, color = P, height = 100 }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height, padding: "0 4px" }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, background: i === data.length - 1 ? color : `${color}30`, borderRadius: "3px 3px 0 0", height: `${(v / max) * 100}%`, transition: "height .3s", minHeight: 2 }} />
      ))}
    </div>
  );
}

export default function TSTPlatform() {
  const [lang, setLang] = useState("zh");
  const [page, setPage] = useState("home");
  const [activeSection, setActiveSection] = useState("hero");
  const [dashTab, setDashTab] = useState("overview");
  const [file, setFile] = useState(null);
  const [horizon, setHorizon] = useState(24);
  const [freq, setFreq] = useState(0);
  const [confidence, setConfidence] = useState(95);
  const [target, setTarget] = useState("");
  const [processing, setProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [activeApiTab, setActiveApiTab] = useState("curl");
  const [historyFilter, setHistoryFilter] = useState("");
  const [alertThreshold, setAlertThreshold] = useState(8000);
  const fileRef = useRef(null);
  const t = i18n[lang];

  const scrollTo = (id) => {
    if (id === "dashboard") { setPage("dashboard"); return; }
    setPage("home");
    setActiveSection(id);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const handlePredict = () => {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setShowResult(true); }, 2500);
  };

  const mockChart = () => {
    const pts = []; let v = 40;
    for (let i = 0; i < 30; i++) { v += (Math.random() - 0.48) * 5; pts.push(v); }
    const pred = []; let lv = pts[pts.length - 1];
    for (let i = 0; i < 12; i++) { lv += (Math.random() - 0.45) * 4; pred.push(lv); }
    return { historical: pts, predicted: pred };
  };
  const [chartData] = useState(mockChart);
  const [dailyCalls] = useState(() => [420, 380, 510, 620, 550, 490, 680]);
  const dayLabels = lang === "zh" ? ["周一", "周二", "周三", "周四", "周五", "周六", "周日"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const allPts = [...chartData.historical, ...chartData.predicted];
  const minV = Math.min(...allPts) - 5;
  const maxV = Math.max(...allPts) + 5;
  const w = 560, h = 180;
  const toX = (i) => (i / (allPts.length - 1)) * w;
  const toY = (v) => h - ((v - minV) / (maxV - minV)) * h;
  const histPath = chartData.historical.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
  const predPath = chartData.predicted.map((v, i) => { const idx = chartData.historical.length - 1 + i; return `${i === 0 ? "M" : "L"}${toX(idx).toFixed(1)},${toY(v).toFixed(1)}`; }).join(" ");
  const connPath = `M${toX(chartData.historical.length - 1).toFixed(1)},${toY(chartData.historical[chartData.historical.length - 1]).toFixed(1)} L${toX(chartData.historical.length).toFixed(1)},${toY(chartData.predicted[0]).toFixed(1)}`;
  const upperBand = chartData.predicted.map((v, i) => `${toX(chartData.historical.length + i).toFixed(1)},${toY(v + 4 + i * 0.3).toFixed(1)}`);
  const lowerBand = [...chartData.predicted].reverse().map((v, i) => { const idx = chartData.historical.length + chartData.predicted.length - 1 - i; return `${toX(idx).toFixed(1)},${toY(v - 4 - (chartData.predicted.length - 1 - i) * 0.3).toFixed(1)}`; });
  const bandPath = `M${upperBand.join(" L")} L${lowerBand.join(" L")} Z`;

  const sectionIds = ["hero", "features", "upload", "api", "pricing"];
  useEffect(() => {
    if (page !== "home") return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { threshold: 0.3 });
    sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [page]);

  const roleColors = { owner: { bg: "#EEEDFE", color: P }, admin: { bg: "#E1F5EE", color: "#0F6E56" }, member: { bg: "#E6F1FB", color: "#185FA5" }, viewer: { bg: "#F1EFE8", color: "#5F5E5A" } };
  const statusColors = { "生产": { bg: "#E1F5EE", color: "#0F6E56" }, "Production": { bg: "#E1F5EE", color: "#0F6E56" }, "可用": { bg: "#E6F1FB", color: "#185FA5" }, "Available": { bg: "#E6F1FB", color: "#185FA5" }, "已归档": { bg: "#F1EFE8", color: "#5F5E5A" }, "Archived": { bg: "#F1EFE8", color: "#5F5E5A" } };

  const navItems = page === "dashboard"
    ? Object.entries(t.dashboard.tabs).map(([k, v]) => ({ key: k, label: v }))
    : Object.entries(t.nav).map(([k, v]) => ({ key: k, label: v }));

  /* ─── RENDER ─── */
  return (
    <div style={{ fontFamily: "'DM Sans', 'Noto Sans SC', sans-serif", color: "var(--color-text-primary)", background: "var(--color-background-tertiary)", minHeight: "100vh", lineHeight: 1.6 }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=DM+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet" />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade-in{animation:fadeIn .35s ease-out}`}</style>

      {/* ═══ NAV ═══ */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "var(--color-background-primary)", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 56, justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span onClick={() => { setPage("home"); setActiveSection("hero"); }} style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.5px", cursor: "pointer" }}>
              <span style={{ color: P }}>TST</span> Predict
            </span>
            {page === "dashboard" && (
              <button onClick={() => setPage("home")} style={{ fontSize: 12, color: "var(--color-text-tertiary)", background: "none", border: "none", cursor: "pointer" }}>
                ← {lang === "zh" ? "返回首页" : "Back to home"}
              </button>
            )}
            <div style={{ display: "flex", gap: 2 }}>
              {navItems.map(({ key, label }) => {
                const isActive = page === "dashboard" ? dashTab === key : (activeSection === key || (key === "product" && activeSection === "hero"));
                return (
                  <button key={key} onClick={() => {
                    if (page === "dashboard") setDashTab(key);
                    else scrollTo(key === "product" ? "hero" : key === "docs" ? "api" : key);
                  }} style={{ padding: "6px 10px", fontSize: 13, fontWeight: isActive ? 500 : 400, color: isActive ? P : "var(--color-text-secondary)", background: isActive ? PL : "transparent", border: "none", borderRadius: 6, cursor: "pointer", transition: "all .2s" }}>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={() => setLang(lang === "zh" ? "en" : "zh")} style={{ padding: "5px 12px", fontSize: 12, fontFamily: "'DM Mono', monospace", border: "0.5px solid var(--color-border-secondary)", borderRadius: 6, background: "transparent", cursor: "pointer", color: "var(--color-text-secondary)", fontWeight: 500 }}>
              {lang === "zh" ? "EN" : "中文"}
            </button>
            {page === "home" && <button onClick={() => setPage("dashboard")} style={{ padding: "6px 14px", fontSize: 13, fontWeight: 500, background: P, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>
              {lang === "zh" ? "控制台" : "Console"}
            </button>}
          </div>
        </div>
      </nav>

      {/* ═══ HOME PAGE ═══ */}
      {page === "home" && <>
        {/* HERO */}
        <section id="hero" style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 60px", textAlign: "center" }}>
          <Badge>{t.hero.tag}</Badge>
          <h1 style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-1.5px", margin: "20px auto 20px", maxWidth: 650, whiteSpace: "pre-line" }}>{t.hero.title}</h1>
          <p style={{ fontSize: 17, color: "var(--color-text-secondary)", maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.7 }}>{t.hero.subtitle}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button onClick={() => scrollTo("upload")} style={{ padding: "10px 28px", fontSize: 15, fontWeight: 500, background: P, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>{t.hero.cta1}</button>
            <button onClick={() => scrollTo("api")} style={{ padding: "10px 28px", fontSize: 15, fontWeight: 500, background: "transparent", color: "var(--color-text-primary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: 8, cursor: "pointer" }}>{t.hero.cta2}</button>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.8px", marginBottom: 8 }}>{t.features.title}</h2>
            <p style={{ color: "var(--color-text-secondary)", fontSize: 15 }}>{t.features.subtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {t.features.items.map((f, i) => (
              <Card key={i} style={{ padding: "24px 22px" }}>
                <div style={{ fontSize: 24, marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7 }}>{f.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* UPLOAD */}
        <section id="upload" style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.8px", marginBottom: 8 }}>{t.upload.title}</h2>
            <p style={{ color: "var(--color-text-secondary)", fontSize: 15 }}>{t.upload.subtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <Card style={{ padding: 24 }}>
              <div onClick={() => fileRef.current?.click()} style={{ border: "1.5px dashed var(--color-border-secondary)", borderRadius: 10, padding: "40px 20px", textAlign: "center", cursor: "pointer", background: "var(--color-background-secondary)" }}>
                <input ref={fileRef} type="file" accept=".csv,.json,.parquet" style={{ display: "none" }} onChange={(e) => setFile(e.target.files?.[0] || null)} />
                <div style={{ fontSize: 32, marginBottom: 8, opacity: 0.4 }}>↑</div>
                <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{file ? file.name : t.upload.dropzone}</p>
                <p style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>{t.upload.formats}</p>
              </div>
              <h4 style={{ fontSize: 12, fontWeight: 600, margin: "20px 0 12px", color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{t.upload.config}</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 4 }}>{t.upload.horizon}</label>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input type="range" min={1} max={96} value={horizon} onChange={(e) => setHorizon(+e.target.value)} style={{ flex: 1 }} />
                    <span style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", minWidth: 28, textAlign: "right" }}>{horizon}</span>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 4 }}>{t.upload.freq}</label>
                  <select value={freq} onChange={(e) => setFreq(+e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-primary)", fontSize: 13 }}>
                    {t.upload.freqOptions.map((o, i) => <option key={i} value={i}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 4 }}>{t.upload.confidence}</label>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input type="range" min={80} max={99} value={confidence} onChange={(e) => setConfidence(+e.target.value)} style={{ flex: 1 }} />
                    <span style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", minWidth: 32, textAlign: "right" }}>{confidence}%</span>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 4 }}>{t.upload.target}</label>
                  <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder={t.upload.targetPlaceholder} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--color-border-secondary)", fontSize: 13, boxSizing: "border-box" }} />
                </div>
              </div>
              <button onClick={handlePredict} disabled={processing} style={{ width: "100%", marginTop: 20, padding: "10px 0", fontSize: 14, fontWeight: 600, background: processing ? "var(--color-background-secondary)" : P, color: processing ? "var(--color-text-secondary)" : "#fff", border: "none", borderRadius: 8, cursor: processing ? "not-allowed" : "pointer" }}>
                {processing ? t.upload.processing : t.upload.submit}
              </button>
            </Card>
            <Card style={{ padding: 24, display: "flex", flexDirection: "column" }}>
              {!showResult ? (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-tertiary)", fontSize: 14 }}>
                  {processing ? (
                    <div style={{ textAlign: "center" }}>
                      <div style={{ width: 32, height: 32, border: "3px solid var(--color-border-tertiary)", borderTop: `3px solid ${P}`, borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 12px" }} />
                      <p>{t.upload.processing}</p>
                    </div>
                  ) : <p>{lang === "zh" ? "上传数据后，预测结果将展示在这里" : "Upload data to see prediction results here"}</p>}
                </div>
              ) : (
                <div className="fade-in">
                  <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>{t.upload.resultTitle}</h4>
                  <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", marginBottom: 16 }}>
                    <path d={bandPath} fill={P} opacity={0.1} />
                    <path d={histPath} fill="none" stroke="var(--color-text-secondary)" strokeWidth={1.5} />
                    <path d={connPath} fill="none" stroke={P} strokeWidth={1.5} strokeDasharray="4 3" />
                    <path d={predPath} fill="none" stroke={P} strokeWidth={2} />
                    <line x1={toX(chartData.historical.length - 1)} y1={0} x2={toX(chartData.historical.length - 1)} y2={h} stroke="var(--color-border-secondary)" strokeWidth={0.5} strokeDasharray="3 3" />
                    <text x={toX(chartData.historical.length - 1) - 4} y={12} fill="var(--color-text-tertiary)" fontSize={10} textAnchor="end" fontFamily="DM Mono, monospace">{lang === "zh" ? "预测起点" : "Forecast start"}</text>
                  </svg>
                  <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>{t.upload.reportTitle}</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
                    {[{ label: t.upload.metrics.score, value: "87/100", color: "#1D9E75" }, { label: t.upload.metrics.missing, value: "2.1%", color: "#BA7517" }, { label: t.upload.metrics.outlier, value: "2", color: "#D85A30" }, { label: t.upload.metrics.stationarity, value: lang === "zh" ? "良好" : "Good", color: "#1D9E75" }].map((m, i) => (
                      <div key={i} style={{ background: "var(--color-background-secondary)", borderRadius: 8, padding: "10px 12px" }}>
                        <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginBottom: 2 }}>{m.label}</div>
                        <div style={{ fontSize: 18, fontWeight: 600, color: m.color, fontFamily: "'DM Mono', monospace" }}>{m.value}</div>
                      </div>
                    ))}
                  </div>
                  <h5 style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: 8 }}>{t.upload.suggestions}</h5>
                  {t.upload.suggestionItems.map((s, i) => (
                    <div key={i} style={{ fontSize: 12, color: "var(--color-text-secondary)", padding: "6px 0", borderBottom: i < 2 ? "0.5px solid var(--color-border-tertiary)" : "none", display: "flex", gap: 8 }}>
                      <span style={{ color: i < 2 ? "#BA7517" : "#1D9E75", flexShrink: 0 }}>{i < 2 ? "⚠" : "✓"}</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </section>

        {/* API */}
        <section id="api" style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.8px", marginBottom: 8 }}>{t.api.title}</h2>
            <p style={{ color: "var(--color-text-secondary)", fontSize: 15 }}>{t.api.subtitle}</p>
          </div>
          <Card style={{ overflow: "hidden" }}>
            <div style={{ padding: "16px 24px", borderBottom: "0.5px solid var(--color-border-tertiary)", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>{t.api.endpoint}</span>
              <code style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, background: "var(--color-background-secondary)", padding: "4px 10px", borderRadius: 4, fontWeight: 500 }}>POST https://api.tst-predict.com/v1/forecast</code>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              <div style={{ borderRight: "0.5px solid var(--color-border-tertiary)" }}>
                <div style={{ padding: "12px 24px", borderBottom: "0.5px solid var(--color-border-tertiary)", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{t.api.reqTitle}</span>
                  <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
                    {["curl", "Python", "Node.js"].map((tab) => (
                      <button key={tab} onClick={() => setActiveApiTab(tab)} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 4, border: "0.5px solid var(--color-border-tertiary)", background: activeApiTab === tab ? PL : "transparent", color: activeApiTab === tab ? P : "var(--color-text-tertiary)", cursor: "pointer", fontFamily: "'DM Mono', monospace" }}>{tab}</button>
                    ))}
                  </div>
                </div>
                <pre style={{ padding: "16px 24px", margin: 0, fontSize: 11.5, lineHeight: 1.6, fontFamily: "'DM Mono', monospace", color: "var(--color-text-secondary)", overflow: "auto", maxHeight: 280 }}>
                  {activeApiTab === "curl" ? codeRequest : activeApiTab === "Python" ? sdkPython : sdkNode}
                </pre>
              </div>
              <div>
                <div style={{ padding: "12px 24px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{t.api.resTitle}</span>
                </div>
                <pre style={{ padding: "16px 24px", margin: 0, fontSize: 11.5, lineHeight: 1.6, fontFamily: "'DM Mono', monospace", color: "var(--color-text-secondary)", overflow: "auto", maxHeight: 280 }}>{codeResponse}</pre>
              </div>
            </div>
            <div style={{ borderTop: "0.5px solid var(--color-border-tertiary)", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><span style={{ fontSize: 13, fontWeight: 600 }}>{t.api.webhookTitle}</span><span style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginLeft: 8 }}>{t.api.webhookDesc}</span></div>
              <div style={{ display: "flex", gap: 6 }}>{t.api.sdkLangs.map((s) => <Badge key={s}>{s}</Badge>)}</div>
            </div>
          </Card>
        </section>

        {/* PRICING */}
        <section id="pricing" style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.8px", marginBottom: 8 }}>{t.pricing.title}</h2>
            <p style={{ color: "var(--color-text-secondary)", fontSize: 15 }}>{t.pricing.subtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, alignItems: "start" }}>
            {t.pricing.plans.map((plan, i) => (
              <Card key={i} style={{ padding: "28px 24px", position: "relative", border: plan.popular ? `2px solid ${P}` : undefined }}>
                {plan.popular && <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)", background: PL, color: P, fontSize: 11, fontWeight: 600, padding: "3px 12px", borderRadius: 12 }}>{lang === "zh" ? "最受欢迎" : "Most popular"}</div>}
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{plan.name}</h3>
                <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 4 }}>
                  <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1px" }}>{plan.price}</span>
                  <span style={{ fontSize: 14, color: "var(--color-text-tertiary)" }}>{plan.period}</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 20 }}>{plan.desc}</p>
                <button style={{ width: "100%", padding: "9px 0", fontSize: 13, fontWeight: 600, background: plan.popular ? P : "transparent", color: plan.popular ? "#fff" : "var(--color-text-primary)", border: plan.popular ? "none" : "0.5px solid var(--color-border-secondary)", borderRadius: 8, cursor: "pointer", marginBottom: 20 }}>{plan.cta}</button>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {plan.features.map((f, j) => <div key={j} style={{ fontSize: 13, color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: 8 }}><span style={{ color: "#1D9E75", fontSize: 14 }}>✓</span><span>{f}</span></div>)}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 24px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 32 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}><span style={{ color: P }}>TST</span> Predict</div>
              <p style={{ fontSize: 13, color: "var(--color-text-tertiary)", lineHeight: 1.6, maxWidth: 240 }}>{t.footer.desc}</p>
            </div>
            {[t.footer.col1, t.footer.col2, t.footer.col3].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>{col.title}</h4>
                {col.links.map((link, j) => <p key={j} style={{ fontSize: 13, color: "var(--color-text-tertiary)", margin: "6px 0", cursor: "pointer" }}>{link}</p>)}
              </div>
            ))}
          </div>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 24px", borderTop: "0.5px solid var(--color-border-tertiary)", fontSize: 12, color: "var(--color-text-tertiary)" }}>{t.footer.copyright}</div>
        </footer>
      </>}

      {/* ═══ DASHBOARD ═══ */}
      {page === "dashboard" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }} className="fade-in">

          {/* ── OVERVIEW ── */}
          {dashTab === "overview" && <>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{t.dashboard.overview.title}</h2>
              <Badge>{t.dashboard.overview.period}</Badge>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
              {t.dashboard.overview.stats.map((s, i) => (
                <Card key={i} style={{ padding: "16px 18px" }}>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'DM Mono', monospace", marginBottom: 2 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: s.up ? "#1D9E75" : "#D85A30" }}>{s.change} {lang === "zh" ? "较上月" : "vs last month"}</div>
                </Card>
              ))}
            </div>
            <Card style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600 }}>{t.dashboard.overview.chartTitle}</h3>
              </div>
              <MiniBarChart data={dailyCalls} height={120} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, padding: "0 4px" }}>
                {dayLabels.map((d, i) => <span key={i} style={{ fontSize: 11, color: "var(--color-text-tertiary)", flex: 1, textAlign: "center" }}>{d}</span>)}
              </div>
            </Card>
          </>}

          {/* ── HISTORY ── */}
          {dashTab === "history" && <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{t.dashboard.history.title}</h2>
              <input value={historyFilter} onChange={(e) => setHistoryFilter(e.target.value)} placeholder={t.dashboard.history.filterPlaceholder} style={{ padding: "6px 12px", borderRadius: 6, border: "0.5px solid var(--color-border-secondary)", fontSize: 13, width: 220 }} />
            </div>
            <Card style={{ overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr>{t.dashboard.history.cols.map((c, i) => <Th key={i}>{c}</Th>)}</tr></thead>
                <tbody>
                  {t.dashboard.history.rows.filter(r => !historyFilter || r.file.toLowerCase().includes(historyFilter.toLowerCase())).map((r, i) => (
                    <tr key={i}>
                      <Td mono>{r.id}</Td>
                      <Td>{r.file}</Td>
                      <Td><Badge color={r.status === "完成" || r.status === "Done" ? "#0F6E56" : "#993C1D"} bg={r.status === "完成" || r.status === "Done" ? "#E1F5EE" : "#FAECE7"}>{r.status}</Badge></Td>
                      <Td mono>{r.score !== null ? `${r.score}/100` : "—"}</Td>
                      <Td style={{ color: "var(--color-text-tertiary)" }}>{r.time}</Td>
                      <Td>
                        <div style={{ display: "flex", gap: 8 }}>
                          {r.score !== null && <button style={{ fontSize: 12, color: P, background: "none", border: "none", cursor: "pointer", padding: 0 }}>{t.dashboard.history.actions.view}</button>}
                          {r.score !== null && <button style={{ fontSize: 12, color: "var(--color-text-tertiary)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>{t.dashboard.history.actions.download}</button>}
                          {r.score === null && <button style={{ fontSize: 12, color: "#D85A30", background: "none", border: "none", cursor: "pointer", padding: 0 }}>{t.dashboard.history.actions.retry}</button>}
                        </div>
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </>}

          {/* ── API KEYS ── */}
          {dashTab === "keys" && <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{t.dashboard.keys.title}</h2>
              <button style={{ padding: "7px 16px", fontSize: 13, fontWeight: 500, background: P, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>{t.dashboard.keys.createBtn}</button>
            </div>
            <Card style={{ overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr>{t.dashboard.keys.cols.map((c, i) => <Th key={i}>{c}</Th>)}</tr></thead>
                <tbody>
                  {t.dashboard.keys.rows.map((r, i) => (
                    <tr key={i}>
                      <Td style={{ fontWeight: 500 }}>{r.name}</Td>
                      <Td mono>{r.key}</Td>
                      <Td><Badge>{r.scope}</Badge></Td>
                      <Td mono>{r.calls}</Td>
                      <Td style={{ color: "var(--color-text-tertiary)" }}>{r.created}</Td>
                      <Td><StatusDot active={r.active} label={r.active ? t.dashboard.keys.active : t.dashboard.keys.inactive} /></Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </>}

          {/* ── MODELS ── */}
          {dashTab === "models" && <>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>{t.dashboard.models.title}</h2>
            {t.dashboard.models.versions.map((v, i) => {
              const sc = statusColors[v.status] || { bg: "#F1EFE8", color: "#5F5E5A" };
              return (
                <Card key={i} style={{ padding: "20px 24px", marginBottom: 12, border: i === 0 ? `2px solid ${P}` : undefined, position: "relative" }}>
                  {i === 0 && <div style={{ position: "absolute", top: -10, right: 20 }}><Badge>{t.dashboard.models.current}</Badge></div>}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 16, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>{v.version}</span>
                      <Badge color={sc.color} bg={sc.bg}>{v.status}</Badge>
                    </div>
                    <span style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>{v.date}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 12 }}>{v.notes}</p>
                  <div style={{ display: "flex", gap: 24 }}>
                    {Object.entries(v.metrics).map(([k, val]) => (
                      <div key={k}>
                        <span style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase" }}>{k}</span>
                        <span style={{ fontSize: 14, fontWeight: 600, fontFamily: "'DM Mono', monospace", marginLeft: 6 }}>{val}</span>
                      </div>
                    ))}
                    {i > 0 && <button style={{ marginLeft: "auto", fontSize: 12, color: P, background: "none", border: `0.5px solid ${P}`, borderRadius: 5, padding: "4px 12px", cursor: "pointer" }}>{t.dashboard.models.rollback}</button>}
                  </div>
                </Card>
              );
            })}
          </>}

          {/* ── SANDBOX ── */}
          {dashTab === "sandbox" && <>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>{t.dashboard.sandbox.title}</h2>
              <p style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>{t.dashboard.sandbox.desc}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
              {t.dashboard.sandbox.datasets.map((ds, i) => (
                <Card key={i} style={{ padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ fontSize: 22 }}>{ds.icon}</span>
                      <h3 style={{ fontSize: 16, fontWeight: 600 }}>{ds.name}</h3>
                    </div>
                    <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 14 }}>{ds.desc}</p>
                    <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                      {[{ label: t.dashboard.sandbox.info.rows, value: ds.rows.toLocaleString() }, { label: t.dashboard.sandbox.info.cols, value: ds.cols }, { label: t.dashboard.sandbox.info.freq, value: ds.freq }].map((m, j) => (
                        <div key={j}>
                          <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{m.label}</div>
                          <div style={{ fontSize: 14, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => { setPage("home"); setTimeout(() => { scrollTo("upload"); }, 100); }} style={{ width: "100%", padding: "8px 0", fontSize: 13, fontWeight: 500, background: "transparent", color: P, border: `0.5px solid ${P}`, borderRadius: 6, cursor: "pointer" }}>{t.dashboard.sandbox.tryBtn}</button>
                </Card>
              ))}
            </div>
          </>}

          {/* ── TEAM ── */}
          {dashTab === "team" && <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{t.dashboard.team.title}</h2>
              <button style={{ padding: "7px 16px", fontSize: 13, fontWeight: 500, background: P, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>{t.dashboard.team.inviteBtn}</button>
            </div>
            <Card style={{ overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr>{t.dashboard.team.cols.map((c, i) => <Th key={i}>{c}</Th>)}</tr></thead>
                <tbody>
                  {t.dashboard.team.members.map((m, i) => {
                    const rc = roleColors[m.role];
                    const isOnline = i < 2;
                    return (
                      <tr key={i}>
                        <Td>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: "50%", background: rc.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: rc.color }}>{m.avatar}</div>
                            <div>
                              <div style={{ fontWeight: 500, fontSize: 13 }}>{m.name}</div>
                              <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{m.email}</div>
                            </div>
                          </div>
                        </Td>
                        <Td><Badge color={rc.color} bg={rc.bg}>{t.dashboard.team.roles[m.role]}</Badge></Td>
                        <Td style={{ color: "var(--color-text-tertiary)" }}>{m.joined}</Td>
                        <Td style={{ color: "var(--color-text-tertiary)" }}>{m.lastActive}</Td>
                        <Td><StatusDot active={isOnline} label={isOnline ? t.dashboard.team.online : t.dashboard.team.offline} /></Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>
          </>}

          {/* ── BILLING ── */}
          {dashTab === "billing" && <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{t.dashboard.billing.title}</h2>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ padding: "6px 14px", fontSize: 12, fontWeight: 500, background: "transparent", color: "var(--color-text-primary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: 6, cursor: "pointer" }}>{t.dashboard.billing.exportBtn}</button>
                <button style={{ padding: "6px 14px", fontSize: 12, fontWeight: 500, background: "transparent", color: P, border: `0.5px solid ${P}`, borderRadius: 6, cursor: "pointer" }}>{t.dashboard.billing.alertBtn}</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16, marginBottom: 20 }}>
              {/* Summary */}
              <Card style={{ padding: "20px 24px" }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>{t.dashboard.billing.summary}</h3>
                {t.dashboard.billing.summaryItems.map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: i > 0 ? "0.5px solid var(--color-border-tertiary)" : "none" }}>
                    <span style={{ fontSize: 13, color: item.bold ? "var(--color-text-primary)" : "var(--color-text-secondary)", fontWeight: item.bold ? 600 : 400 }}>{item.label}</span>
                    <span style={{ fontSize: 14, fontFamily: "'DM Mono', monospace", fontWeight: item.bold ? 700 : 500, color: item.bold ? P : "var(--color-text-primary)" }}>{item.value}</span>
                  </div>
                ))}
              </Card>
              {/* Alert config */}
              <Card style={{ padding: "20px 24px" }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{t.dashboard.billing.alertTitle}</h3>
                <p style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginBottom: 16 }}>{t.dashboard.billing.alertDesc}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 4 }}>{t.dashboard.billing.alertThreshold}</label>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input type="range" min={1000} max={50000} step={1000} value={alertThreshold} onChange={(e) => setAlertThreshold(+e.target.value)} style={{ flex: 1 }} />
                      <span style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", minWidth: 50, textAlign: "right" }}>{alertThreshold.toLocaleString()}</span>
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 4 }}>{t.dashboard.billing.alertChannel}</label>
                    <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                      {t.dashboard.billing.alertChannels.map((ch, i) => (
                        <button key={i} style={{ fontSize: 12, padding: "4px 12px", borderRadius: 5, border: "0.5px solid var(--color-border-secondary)", background: i === 0 ? PL : "transparent", color: i === 0 ? P : "var(--color-text-secondary)", cursor: "pointer" }}>{ch}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            {/* Recent calls */}
            <Card style={{ overflow: "hidden" }}>
              <div style={{ padding: "14px 24px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                <h3 style={{ fontSize: 14, fontWeight: 600 }}>{t.dashboard.billing.recentTitle}</h3>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr>{t.dashboard.billing.recentCols.map((c, i) => <Th key={i}>{c}</Th>)}</tr></thead>
                <tbody>
                  {t.dashboard.billing.recentRows.map((r, i) => (
                    <tr key={i}>
                      <Td mono>{r.time}</Td>
                      <Td mono>{r.id}</Td>
                      <Td><Badge>{r.type}</Badge></Td>
                      <Td mono>{r.duration}</Td>
                      <Td><Badge color={(r.status === "成功" || r.status === "Success") ? "#0F6E56" : "#993C1D"} bg={(r.status === "成功" || r.status === "Success") ? "#E1F5EE" : "#FAECE7"}>{r.status}</Badge></Td>
                      <Td mono>{r.cost}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </>}
        </div>
      )}
    </div>
  );
}
