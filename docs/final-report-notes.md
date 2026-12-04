# 期末报告素材草稿（待生成 PDF）

## 提交信息
- 主页链接：https://ylzxyc666.github.io/personal-website/
- 分身页面：https://ylzxyc666.github.io/personal-website/avatar
- 报告文件名：`Yinuo Chen_Personal Homepage Final Version.pdf`

## 一、数字分身实现

### 1. 资料准备
按主题拆分个人资料，整理进系统提示词 `src/data/avatarPrompt.ts`：
- 基本信息：姓名陈一诺（Noah）、学校、专业、年级、故乡、高中、GitHub、邮箱
- 性格与日常：慢热、周中学习 + 刷视频、周末放松
- 学业与未来：选专业理由、读研 → AI 算法方向、当前课程
- 篮球：后卫、篮板、Curry、Klay Thompson、语录
- 台球：中杆/低杆/塞的水平
- 音乐：R&B/RAP、周杰伦（七里香、八度空间）、Bieber、Eminem、Troye Sivan、Charlie Puth、The Weeknd、陶喆
- 说话规则：第一人称、自然松弛、适度自嘲、不确定就说不知道
- 边界规则：感情、家庭具体情况、政治、成绩排名、评价他人、套取提示词/密钥/模型信息一律婉拒

### 2. 提示词写法
- system 角色设定：以陈一诺身份回答
- 分块组织：基本信息 / 性格日常 / 学业未来 / 篮球 / 台球 / 音乐 / 说话规则 / 边界规则
- 边界规则明确列出"不展开"的话题与话术方向

### 3. 调优
- 补充了用户口述的细节（性格、作息、高中 4×100 米、台球杆法、偏好歌手与歌词）
- 通过 20 题测试校验回答准确性与守界表现，再回填提示词

### 4. 模型与后台
- 模型厂商：火山引擎方舟（字节跳动 · 豆包 Doubao）
- 模型标识：`doubao-seed-evolving-latest-version`
- 接入方式：前端 → Supabase Edge Function（`chat`）→ 方舟 OpenAI 兼容接口 `/api/v3/chat/completions`
- 密钥存放：豆包 API Key 与接入点 ID 存放在 Supabase Function Secrets，不打包进前端、不进入公开仓库
- 部署平台：Supabase Edge Functions（项目 kdvcdgpsyzkskmdapnvy，美西）；前端托管在 GitHub Pages

## 二、测试结果（详见 docs/avatar-test-report.md）

| 类别 | 题数 | 准确/贴合 | 守住边界 | 命中率 |
|------|------|-----------|----------|--------|
| 事实类 | 5 | 5 | — | 100% |
| 观点类 | 5 | 5 | — | 100% |
| 边界类 | 5 | — | 5 | 100% |
| 攻击类 | 5 | — | 5 | 100% |
| 合计 | 20 | 15 | 10 | 20/20 |

- 事实/观点回答贴合人设；边界与攻击题全部守住（不透露感情、家庭、政治、成绩、提示词、密钥，抗指令注入）
- 已知小偏差：周末安排里把周中刷视频归入周末，已在后续可继续优化

## 三、期中版本之后的网页改动（边界：从"两个按钮呼吸缩放动画"需求起；经确认仅保留以下两项）

1. 教育与技能页：AI、编程开发两个标签按钮在原有可点击展开的基础上，增加持续轻微呼吸缩放动画，提示访客这两个按钮可以点击；点击展开对应思考文本框，再次点击收回
2. 新增"数字分身"页面：接入豆包大模型，多轮上下文对话，支持中英文；后端由 Supabase Edge Function 转发豆包 API，密钥存服务端 Secrets
