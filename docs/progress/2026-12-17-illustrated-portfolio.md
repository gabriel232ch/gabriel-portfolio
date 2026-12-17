# Gabriel Portfolio · 2026-12-17 发布记录

[正式站](https://gabrielchen.me/) · [发布记录与线上验收 #24](https://github.com/gabriel232ch/gabriel-portfolio/pull/24) · [已确认的预览](https://ba946ac3-gabriel-portfolio.gabrielchen.workers.dev/)

页面和资源以 [456948f](https://github.com/gabriel232ch/gabriel-portfolio/commit/456948ff5389b5d0c5360b11fd7c69af8654333e) 为验收版本。预览确认后的提交只增加本记录。正式构建的提交号取自 #24 合并到 `main` 后的提交，由[公开构建信息](https://gabrielchen.me/api/portfolio.json)中的 `build.commit` 核对。

## 首页

- 首屏介绍市场进入研究与 AI 产品实践。彩色纸飞机、放大镜和珠江厨房串起开场与三星案例，保留原有衬线字体和统一的数字字形。
- 三星案例按市场、价格带、容量展开。手动选择优先。产品组合缺口仍需核查供货情况，不能直接推导出新增机型的收益。
- YUYE 用咖啡消费与账户间转账演示草稿确认和支出判断。演示仅使用本地样例，不连接私人账户。
- Olist 票据按延迟天数同步更新比例和样本量。纸面倾斜、卷角和投影响应指针、轻点和选项切换。直达链接采用最后一次可见性判断，切换减弱动态效果时保留阅读位置。

## 研究页

每篇包含开场与正文两幅情境插画。插画用于讲述研究场景，研究结论仍以原始资料、计算和样本范围为依据。正文配图按需加载，离开视口时暂停环境动效。页尾可进入下一篇。

| 研究 | 画面与交互 | 保留的判断边界 |
| --- | --- | --- |
| [Olist](https://gabrielchen.me/work/olist-marketplace-analysis/) | 从里约街道到门口的包裹，切换收货前后的评价样本 | 至少晚到 8 天的订单中，1,723 条选定评价有 1,678 条在收货前提交。97.39% 描述评价时点，低分率另算。 |
| [Chanel](https://gabrielchen.me/work/luxury-handbag-pricing-architecture/) | 从巴黎橱窗到工坊，比较营收、利润、现金流及地区变化 | FY2025 可比营收同比增长 1.8%，报告美元营收为 FY2023 的 97.6%。价格快照无法独立解释集团业绩。 |
| [候选人研究](https://gabrielchen.me/work/why-some-people-choose-smaller-companies/) | 从办公楼到访谈桌，逐项展示回答编码 | 自发提及、引用官方来源和表达信息不足分别为 7/30、13/60、40/60。三个口径不能相加，也不能推断候选人的行为变化。 |

## 验收与维护

- `npm run verify:ci` 通过，包括 41 项单元测试、静态构建和发布完整性检查。
- Chromium 桌面与手机模拟共通过 128 项浏览器测试，另有 6 项按设备跳过。检查范围涵盖 320 至 1920 像素、明暗主题、键盘和触控、减弱动态效果、无脚本阅读及跨页导航。Linux 截图基线与仓库的 macOS 基线分开保存。尚未在真实 iPhone Safari 上验收。
- 保留中英文简历、照片、只读接口、Olist 汇总数据及复核材料。#23 的独立设计方案继续保留，后续开发从最新 `origin/main` 开始。
