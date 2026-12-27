export const siteContent = {
  "hero": {
    "name": "胡耀文",
    "greeting": "你好，我是胡耀文",
    "summary": "做面向用户的产品。",
    "belief": "相信产品的价值最终由多少人真的在用来决定。",
    "interests": "关注具身和脑机方向。",
    "email": "yaowen_hu@foxmail.com",
    "wechat": { "qr": "assets/wechat-personal-qr.png" },
    "bonjour": { "title": "Bonjour", "url": "https://bonjour.bio/bqn7t4" },
    "watcha": { "title": "观猹", "url": "https://watcha.cn/@yaowenhu" },
    "photo": "assets/hero-photo.jpg"
  },
  "experiences": [
  {
    "date": "2026.09 — 至今",
    "company": "成都通约科技",
    "role": "Co-founder & 产品负责人",
    "summary": "主导 AI 投研工具的设计与迭代，帮助一级市场投资人筛选项目、跟踪企业的融资和业务进展。",
    "points": []
  },
  {
    "date": "2026.06.25 — 2026.08.25",
    "company": "潜入梦科技",
    "role": "AI 产品实习",
    "summary": "面向海外市场的 AI 角色养成 C 端产品，负责成长与经济数值体系：关系与虚拟货币双轨，升级曲线由留存窗口反推，而不是直接拍数值。",
    "points": []
  },
  {
    "date": "2026.06.01 — 2026.06.24",
    "company": "快手 · 商业化事业部",
    "role": "AI 产品实习",
    "summary": "短剧内容治理场景下的多模态 AI 标注平台建设，负责视频风险定位能力：把审核动作从“通读找错”收敛为“定点核对”。",
    "points": []
  },
  {
    "date": "2026.03 — 2026.05",
    "company": "百度 · 健康业务部",
    "role": "AI 产品实习",
    "summary": "负责 AI 医院后台的产品规划：把 AI 分导诊、AI 加号等核心能力做成医院可自主配置的形态，用一套产品承接不同医院的差异。",
    "points": []
  },
  {
    "date": "2025.11 — 2026.03",
    "company": "好未来 · 平台产品部",
    "role": "AI 产品实习",
    "summary": "学而思亲子 APP 家长社区从 0 到 1：覆盖发帖、审核、推荐、搜索等核心模块，用分阶段供给策略解决冷启动。",
    "points": []
  },
  {
    "date": "2025.07 — 2025.11",
    "company": "龙猫数据 · 大客户部",
    "role": "数据产品实习",
    "summary": "面向头部大模型客户交付多模态数据集，通过流程优化压缩单项目交付周期。",
    "points": []
  }
  ],
  "projects": [
  {
    "title": "AI Product Playbook",
    "description": "从三个产品问题开始读。怎样验证模型输出？任务超时后能重试吗？怎样判断团队真的用起来了？",
    "url": "https://yaowenhu.cn/ai-product-playbook/"
  },
  {
    "title": "Agent Skills 合集",
    "description": "按要交付的成果选工具，从产品一页纸、需求文档到调研报告，每个工具都有使用说明。",
    "url": "https://github.com/yaowenhu-pm/yaowenhu-skills"
  },
  {
    "title": "TeamLink",
    "description": "拖动太阳，画一条落叶路线，再请朋友扫码，一起改变同一片风景。",
    "url": "https://teamlink.yaowenhu.cn/"
  },
  {
    "title": "家长社区冷启动",
    "description": "第一批内容从哪里来？回顾招募 30 位种子家长和分城上线的过程。作品集收录截至 2026 年 5 月的经历。",
    "url": "https://yaowenhu.cn/pm-portfolio/"
  }
  ],
  "elsewhere": [
  {
    "title": "GitHub",
    "description": "开源项目与代码。",
    "url": "https://github.com/yaowenhu-pm",
    "profile": true
  },
  {
    "title": "公众号",
    "description": "长文与 AI 实践记录。",
    "qr": "assets/wechat-qr.jpg"
  },
  {
    "title": "小红书",
    "description": "AI 与产品内容分享。",
    "url": "https://www.xiaohongshu.com/user/profile/688f37480000000028027ee6"
  },
  {
    "title": "即刻",
    "description": "日常想法与动态。",
    "url": "https://okjk.co/NsEfZL"
  },
  {
    "title": "LinkedIn",
    "description": "职业经历和产品动态。",
    "url": "https://www.linkedin.com/in/yaowen-hu-295954408/",
    "profile": true
  },
  {
    "title": "知乎",
    "description": "AI 产品相关的文章和想法。",
    "url": "https://www.zhihu.com/people/hjjgcgh",
    "profile": true
  },
  {
    "title": "掘金",
    "description": "产品实践和技术笔记。",
    "url": "https://juejin.cn/user/3053781050724009",
    "profile": true
  },
  {
    "title": "X",
    "description": "产品和创业随想。",
    "url": "https://x.com/y113800",
    "profile": true
  }
  ],
  "education": {
    "school": "电子科技大学",
    "degree": "行政管理 · 本科 · 2023.09 — 2027.07"
  },
  "footer": {
    "slogan": "Bet on something, do it."
  },
  "style": {
    "accentColor": "#0c0d10",
    "cardRadius": 14,
    "sectionSpace": 64
  }
};

export const email = siteContent.hero.email;
export const experiences = siteContent.experiences;
export const projects = siteContent.projects;
export { thoughts } from "./thoughts-data.js";

// Kept outside siteContent so the profile editor preserves these translations.
export const englishContent = {
  "nav.label": "Main navigation",
  "nav.brand": "Yaowen Hu",
  "nav.home": "Yaowen Hu · Home",
  "nav.experience": "Experience",
  "nav.work": "Work",
  "nav.thoughts": "Thoughts",
  "theme.label": "Toggle light and dark mode",
  "hero.greeting": {
    "source": "你好，我是胡耀文",
    "translation": "Hi, I'm Yaowen Hu"
  },
  "hero.summary": {
    "source": "做面向用户的产品。",
    "translation": "I build products for people."
  },
  "hero.belief": {
    "source": "相信产品的价值最终由多少人真的在用来决定。",
    "translation": "I believe a product's value comes from how many people actually use it."
  },
  "hero.interests": {
    "source": "关注具身和脑机方向。",
    "translation": "I'm interested in embodied AI and brain-computer interfaces."
  },
  "hero.photo": "Photo of Yaowen Hu",
  "social.label": "Find me elsewhere",
  "social.xiaohongshu": "REDnote",
  "social.wechat": "WeChat",
  "social.wechatQr": "Personal WeChat QR code for Yaowen Hu",
  "social.official": "WeChat Official Account",
  "social.zhihu": "Zhihu",
  "social.jike": "Jike",
  "social.watcha": "Watcha",
  "contact.email": "Email",
  "contact.emailAddress": "Email address",
  "contact.copyEmail": "Copy email",
  "contact.openEmail": "Open mail app",
  "contact.emailHint": "Copy the address and write to me in your preferred mail app.",
  "contact.emailCopied": "Email copied. Paste it into your mail app.",
  "contact.emailFallback": "Press Ctrl/Cmd+C or long-press to copy the selected address.",
  "education.title": "Education",
  "education.school": {
    "source": "电子科技大学",
    "translation": "University of Electronic Science and Technology of China"
  },
  "education.degree": {
    "source": "行政管理 · 本科 · 2023.09 — 2027.07",
    "translation": "Public Administration · Undergraduate · Sep 2023 – Jul 2027"
  },
  "experience.title": "Work Experience",
  "experiences.0.date": {
    "source": "2026.09 — 至今",
    "translation": "Sep 2026 — Present"
  },
  "experiences.0.company": {
    "source": "成都通约科技",
    "translation": "Chengdu Tongyue Technology"
  },
  "experiences.0.role": {
    "source": "Co-founder & 产品负责人",
    "translation": "Co-founder & Head of Product"
  },
  "experiences.0.summary": {
    "source": "主导 AI 投研工具的设计与迭代，帮助一级市场投资人筛选项目、跟踪企业的融资和业务进展。",
    "translation": "Lead the design and ongoing development of an AI research tool that helps private market investors screen deals and track funding rounds and business milestones."
  },
  "experiences.1.company": {
    "source": "潜入梦科技",
    "translation": "infiDive"
  },
  "experiences.1.role": {
    "source": "AI 产品实习",
    "translation": "AI Product Intern"
  },
  "experiences.1.summary": {
    "source": "面向海外市场的 AI 角色养成 C 端产品，负责成长与经济数值体系：关系与虚拟货币双轨，升级曲线由留存窗口反推，而不是直接拍数值。",
    "translation": "Designed progression and economy systems for an AI companion product serving overseas users. Used separate relationship and currency tracks, with progression curves informed by retention windows."
  },
  "experiences.2.company": {
    "source": "快手 · 商业化事业部",
    "translation": "Kuaishou · Commercialization"
  },
  "experiences.2.role": {
    "source": "AI 产品实习",
    "translation": "AI Product Intern"
  },
  "experiences.2.summary": {
    "source": "短剧内容治理场景下的多模态 AI 标注平台建设，负责视频风险定位能力：把审核动作从“通读找错”收敛为“定点核对”。",
    "translation": "Worked on a multimodal AI annotation platform for short-drama moderation. Designed video risk localization to help reviewers verify flagged moments instead of searching entire videos."
  },
  "experiences.3.company": {
    "source": "百度 · 健康业务部",
    "translation": "Baidu · Healthcare"
  },
  "experiences.3.role": {
    "source": "AI 产品实习",
    "translation": "AI Product Intern"
  },
  "experiences.3.summary": {
    "source": "负责 AI 医院后台的产品规划：把 AI 分导诊、AI 加号等核心能力做成医院可自主配置的形态，用一套产品承接不同医院的差异。",
    "translation": "Planned an AI hospital administration platform, making AI triage and additional appointment slots configurable so one product could support different hospitals."
  },
  "experiences.4.company": {
    "source": "好未来 · 平台产品部",
    "translation": "TAL Education · Platform Products"
  },
  "experiences.4.role": {
    "source": "AI 产品实习",
    "translation": "AI Product Intern"
  },
  "experiences.4.summary": {
    "source": "学而思亲子 APP 家长社区从 0 到 1：覆盖发帖、审核、推荐、搜索等核心模块，用分阶段供给策略解决冷启动。",
    "translation": "Built a parent community for the Xueersi parenting app from zero to one, covering posting, moderation, recommendations, and search. Used a phased content supply strategy to address the cold start."
  },
  "experiences.5.company": {
    "source": "龙猫数据 · 大客户部",
    "translation": "Longmao Data · Key Accounts"
  },
  "experiences.5.role": {
    "source": "数据产品实习",
    "translation": "Data Product Intern"
  },
  "experiences.5.summary": {
    "source": "面向头部大模型客户交付多模态数据集，通过流程优化压缩单项目交付周期。",
    "translation": "Delivered multimodal datasets for leading foundation-model clients and improved workflows to shorten project delivery cycles."
  },
  "work.title": "Work",
  "projects.0.description": {
    "source": "从三个产品问题开始读。怎样验证模型输出？任务超时后能重试吗？怎样判断团队真的用起来了？",
    "translation": "How do you check a model’s answer, decide when to retry a task, and tell whether a team has adopted a tool?"
  },
  "projects.1.title": {
    "source": "Agent Skills 合集",
    "translation": "Agent Skills Collection"
  },
  "projects.1.description": {
    "source": "按要交付的成果选工具，从产品一页纸、需求文档到调研报告，每个工具都有使用说明。",
    "translation": "Choose a skill for your next product brief, requirements document or research report. Each one includes a guide."
  },
  "projects.2.description": {
    "source": "拖动太阳，画一条落叶路线，再请朋友扫码，一起改变同一片风景。",
    "translation": "Move the sun, draw a path for falling leaves, then invite a friend to join the same landscape with a QR code."
  },
  "projects.3.title": {
    "source": "家长社区冷启动",
    "translation": "Starting a parent community"
  },
  "projects.3.description": {
    "source": "第一批内容从哪里来？回顾招募 30 位种子家长和分城上线的过程。作品集收录截至 2026 年 5 月的经历。",
    "translation": "Where did the first posts come from? A look at recruiting 30 parents and launching city by city. This portfolio covers my work through May 2026."
  },
  "elsewhere.title": "Find me elsewhere",
  "elsewhere.0.description": {
    "source": "开源项目与代码。",
    "translation": "Open-source projects and code."
  },
  "elsewhere.1.title": {
    "source": "公众号",
    "translation": "WeChat Official Account"
  },
  "elsewhere.1.description": {
    "source": "长文与 AI 实践记录。",
    "translation": "Long-form writing and notes on AI practice."
  },
  "elsewhere.2.title": {
    "source": "小红书",
    "translation": "REDnote"
  },
  "elsewhere.2.description": {
    "source": "AI 与产品内容分享。",
    "translation": "Writing about AI and products."
  },
  "elsewhere.3.title": {
    "source": "即刻",
    "translation": "Jike"
  },
  "elsewhere.3.description": {
    "source": "日常想法与动态。",
    "translation": "Everyday thoughts and updates."
  },
  "elsewhere.4.description": {
    "source": "职业经历和产品动态。",
    "translation": "Professional experience and product updates."
  },
  "elsewhere.5.title": {
    "source": "知乎",
    "translation": "Zhihu"
  },
  "elsewhere.5.description": {
    "source": "AI 产品相关的文章和想法。",
    "translation": "Articles and notes on AI products."
  },
  "elsewhere.6.title": {
    "source": "掘金",
    "translation": "Juejin"
  },
  "elsewhere.6.description": {
    "source": "产品实践和技术笔记。",
    "translation": "Notes on product development and technology."
  },
  "elsewhere.7.description": {
    "source": "产品和创业随想。",
    "translation": "Notes on building products and startups."
  },
  "thoughts.title": "Thoughts",
  "thoughts.intro": "Selected notes from my WeChat Moments, reflecting on everyday life.",
  "thoughts.empty": "No notes published yet.",
  "thoughts.languageNote": "Translated from the original Chinese.",
  "footer.copyright": "© Yaowen Hu",
  "pages.experience.title": "Yaowen Hu (胡耀文) | AI Product Manager",
  "pages.experience.description": "Yaowen Hu studies public administration at the University of Electronic Science and Technology of China. He is an AI product manager and a co-founder and head of product at Tongyue Tech, building AI research tools for private-market investors.",
  "pages.work.title": "AI Product Projects | Yaowen Hu",
  "pages.work.description": "AI Product Playbook, open-source agent skills, and other projects by AI product manager Yaowen Hu.",
  "pages.thoughts.title": "Notes on Products and Startups | Yaowen Hu",
  "pages.thoughts.description": "Yaowen Hu's personal notes on building AI products, working at a startup, and studying at the University of Electronic Science and Technology of China."
};
