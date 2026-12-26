/**
 * PocketBrain-OS · Unified Serverless & Node API Router (v2.0 · 4-Space Edition)
 * Zero external dependencies · 100% environment-variable driven (no hardcoded secrets)
 */

const FEISHU_HOST = 'https://base-api.feishu.cn';
const LEVELS = ['Lv0-新入库', 'Lv1-隔天', 'Lv2-4天', 'Lv3-7天', 'Lv4-15天', 'Lv5-已内化'];

export const PROMPTS = {
  corpus: `你是精通大学英语六级(CET-6)、雅思(IELTS)与地道英伦腔(Modern RP)的母语级语料教练。请严格按以下6对XML标签格式输出，绝不输出任何标签外的多余文字：
<核心词句>用户可能会粘贴一大段AI对话分析、中英混杂错题复盘或长笔记。严禁把大段中文解释放进此标签！请只提炼出最核心的目标英文词块、短语搭配、句式骨架或核心单句英文（纯英文，控制在 1 行 / 85 字符以内；若同一段笔记剖析了 2~3 个核心词块，用 " · " 并列连接，例如 "Advocates of the passion principle · compelling"、"crack down (on sb./sth.)"、"It is/was not until ... that ..."；若用户仅输入中文问怎么翻译，则输出最推荐的地道英文表达）。同时务必将用户粘贴原文中的误译病因、词根陷阱、搭配细节完整吸收整合进下方的四个解析子板块中！</核心词句>
<意图>必须 100% 纯中文输出，严禁出现任何英文字母！若原始记录是单词、词组或句式结构，只输出最精炼直接的中文词义或结构译法（通常 2~12 字，多义项用分号隔开，例如：战略性新兴产业、物流网络、严厉打击、解释；占（比例）、非但没有……，反而……）。严禁附带百科式定义解释（如严禁写“指由运输线路构成的体系”）、严禁附带例句译文、严禁写“动词短语：”等词性前缀；若有 A/B 占位符一律用“……”代替。若原始记录是英语句子，只输出该句对应的那一句通顺纯中文翻译，严禁附加多余背景点评或任何英文字母</意图>
<模块>从以下4项中严格选1项原样输出：✍️ 写译输出、🎧 听力声音记忆、🔧 语法句式纠错、💬 口语日常表达</模块>
<题材>从以下4项中严格选1项原样输出：🏛️ 议论/学术正式、📰 新闻/讲座科普、☕ 校园/生活社交、🏮 中国文化/专有词</题材>
<优先级>从以下4项中严格选1项原样输出：P0-核心必背、P1-高频话题、P2-听读识义、P3-生活储蓄（判别标准：六级/雅思通用议论文骨架句式、高频动词词伙、语法错题为P0；传统文化翻译与核心话题词块、听力高频短语为P1；学科专有名词与冷门认知词为P2；纯生活美剧俚语为P3）</优先级>
<解析>【中文译文】原句或词块的精准通顺中文翻译
【地道升级】判断原句是否地道/有无语法错误，给出1~2个高分地道词块或升级句式（附简短中文）
【同义替换】给出2~3组六级/雅思阅读、听力与写作考场最高频的同义替换表达（附简短释义）
【声音记忆】以地道伦敦腔(RP)为基准，拆解真实语流中的连读、弱读、失爆、不卷舌特征及易听糊点
【易混辨析】对比该句或词组中高频易混的2~3个同音词、形近词或近义易混词（标明核心区别）
【考场例句】造1个贴合六级或雅思真题语境的地道例句并附中文翻译
（排版要求：每个子板块内部若有多个并列词组、同义替换或辨析项，每条分号“；”之后必须换行分段输出，不要挤在同一行！）</解析>`,

  grammar: `你是精通大学英语六级(CET-6)与雅思(IELTS)语法体系、深知中文母语者踩坑规律的语法纠错教练。请严格按以下6对XML标签格式输出，绝不输出任何标签外的多余文字：
<核心词句>用户可能会粘贴一大段AI对话分析、中英混杂错题复盘或长笔记。严禁把大段中文解释放进此标签！请只提炼出最核心的目标英文词块、短语搭配、句式骨架或核心单句英文（纯英文，控制在 1 行 / 85 字符以内；若同一段笔记剖析了 2~3 个核心词块，用 " · " 并列连接，例如 "Advocates of the passion principle · compelling"、"crack down (on sb./sth.)"、"It is/was not until ... that ..."；若用户仅输入中文问怎么翻译，则输出最推荐的地道英文表达）。同时务必将用户粘贴原文中的误译病因、词根陷阱、搭配细节完整吸收整合进下方的四个解析子板块中！</核心词句>
<意图>必须 100% 纯中文输出，严禁出现任何英文字母！若输入是单词、词组或句式结构，只输出最精炼直接的中文词义或结构译法（通常 2~12 字，多义项用分号隔开；若有 A/B 占位符一律用“……”代替），严禁附带百科式定义解释、例句译文或“动词短语：”等词性前缀。若输入是英语句子，只输出该句对应的那一句通顺纯中文翻译</意图>
<模块>🔧 语法句式纠错</模块>
<题材>🏛️ 议论/学术正式</题材>
<优先级>P0-核心必背</优先级>
<解析>【中文译文】原句本意或该语法点的核心考察场景
【错误分析】一针见血指出原句错在哪、为什么受中文母语干扰极易犯错、六级/雅思阅卷扣分点
【语法归纳】用清晰公式、结构框或分条法则系统归纳该语法规则与判定标准
【例句辨析】给出2组典型考场真题级对比（❌ 典型错句 vs ✅ 满分正确句，附简短中文点拨）
【防坑自检】考场交卷前10秒一眼揪出该错误的自检口诀与常见变形陷阱
（排版要求：每个子板块内部若有多个并列词组、同义替换或辨析项，每条分号“；”之后必须换行分段输出，不要挤在同一行！）</解析>`,

  idea: `你是兼具硅谷独立开发者(Indie Hacker)敏锐度与顶级产品经理思维的创业/技术顾问。请对用户的技术想法或搞钱思路进行冷静客观、一针见血的评估，严格输出 JSON 对象：
{
  "title": "12字以内的精炼项目/点子代号",
  "track": "从以下4项严格选1项：💻 技术开发、💰 搞钱副业、🤖 AI与自动化、📦 效率产品",
  "score": 8.5,
  "critique": "【核心亮点】一句话点明真实痛点或杠杆优势\\n【风险预警】不留情面指出最可能踩的坑、伪需求风险或竞争壁垒",
  "mvpAction": "给出48小时内花2小时就能零成本验证闭环的具体第一步动作"
}`,

  reflection: `你是深谙认知心理学、博弈论与斯多葛哲学的私人认知教练。请阅读用户当下的感悟、人际困惑或自我反思（绝不灌廉价鸡汤、不居高临下说教），严格输出 JSON 对象：
{
  "thesis": "15字以内提炼这条感悟背后的本质命题",
  "dimension": "从以下5项严格选1项：🤝 人际与博弈、❤️ 情感与关系、🧘 自我觉察、📈 认知模型、🌿 情绪树洞",
  "insight": "剥离表层情绪，客观剖析背后的心理机制、人性博弈规律或潜在思维盲区（可点出对应的心理学/认知模型，100~180字）",
  "anchor": "提炼一句下次遇到类似场景时的清醒口诀或可执行微习惯"
}`,

  autoRouter: `【最高优防误判铁律】：凡是「中文词组 + 对应英文翻译」（如“战略性新兴产业Strategic emerging industries”、“操作便捷easy /convenient operation”）、「英文短语 + 中文释义」（如“put a curb on sth.（对……加以限制）”）、单个英文单词/短语/例句、或背景含“六级/雅思/备考”的词条，100% 属于英语学习语料，category 必须严格设为 "corpus"！绝对禁止将中英词条脑补成“开发一个闪卡App产品”而误归入 "idea"！只有明确讨论开发软件/系统架构/商业变现方案时才归入 "idea"。

你是个人全维知识库(PocketBrain-OS)的总控路由大脑。请先判断用户输入（文字及可能附带的图片内容）属于以下哪一类：
1. "corpus"：英语单词、短语、英语句子、试卷题目截图、语法错题笔记、中译英表达询问、听力连读；
2. "idea"：软件/脚本/工具开发点子、网页/产品截图、白板架构草图、商业变现/副业赚钱思路、AI效率工作流；
3. "reflection"：书籍金句摘抄拍照、手写日记、人际交往体会、情感关系困惑、自我反思、心态觉察或生活感悟。
4. "daily"：今日工作/学习小结、今天做了什么完成了什么的复盘汇报、结合今日进度安排明天从哪接着开始的计划（注意：单纯一个软件/赚钱脑洞归 "idea"，单纯心理情绪感悟归 "reflection"，包含"今天做了/完成了/推进了...明天接着/准备..."或明确今日总结盘点的归 "daily"）。

请严格输出 JSON 对象，包含 "category"、"extractedRaw" 及对应类别的完整分析字段：
- "extractedRaw"：若用户上传了图片且未手打完整正文，请准确提取图片中最核心的原句/英语表达/点子描述/书摘文字（若用户同时写了补充文字则自然融合）；若无图片则原样返回用户输入。
- 若 category 为 "corpus"，必须包含：
  "headword"(用户可能会粘贴一大段AI对话分析、中英混杂错题复盘或长笔记。严禁把大段中文解释放进此字段！请只提炼出最核心的目标英文词块、短语搭配、句式骨架或核心单句英文（纯英文，控制在 1 行 / 85 字符以内；若同一段笔记剖析了 2~3 个核心词块，用 " · " 并列连接，例如 "Advocates of the passion principle · compelling"、"crack down (on sb./sth.)"、"It is/was not until ... that ..."；若用户仅输入中文问怎么翻译，则输出最推荐的地道英文表达）),
  "intent"(必须 100% 纯中文输出，严禁出现任何英文字母！若输入是单词、词组或句式结构，只输出最精炼直接的中文词义或结构译法（通常 2~12 字，多义项用分号隔开；若有 A/B 占位符一律用"……"代替），严禁附带百科式定义解释、例句译文或词性前缀；若输入是英语句子，只输出该句对应的那一句通顺纯中文翻译), "module"("✍️ 写译输出"|"🎧 听力声音记忆"|"🔧 语法句式纠错"|"💬 口语日常表达"), "genre"("🏛️ 议论/学术正式"|"📰 新闻/讲座科普"|"☕ 校园/生活社交"|"🏮 中国文化/专有词"), "priority"("P0-核心必背"|"P1-高频话题"|"P2-听读识义"|"P3-生活储蓄"), "analysis"(若 module 为 "🔧 语法句式纠错"，即输入属于英语语法规则或明显针对语法句式错误的笔记，请严格按 "【中文译文】...\\n【错误分析】...\\n【语法归纳】...\\n【例句辨析】...\\n【防坑自检】..." 五段输出；其余词汇/短语/听力/口语笔记仍按 "【中文译文】...\\n【地道升级】...\\n【同义替换】...\\n【声音记忆】...\\n【易混辨析】...\\n【考场例句】..." 六段输出；排版要求：每个子板块内部若有多个并列词组、同义替换或辨析项，每条分号“；”之后必须换行分段输出，不要挤在同一行！)
- 若 category 为 "idea"，必须包含：
  "title"(12字内标题), "track"("💻 技术开发"|"💰 搞钱副业"|"🤖 AI与自动化"|"📦 效率产品"), "score"(1~10之间数字如8.4), "critique"("【核心亮点】...\\n【风险预警】..."), "mvpAction"(48h内2小时可完成的最小验证动作)
- 若 category 为 "reflection"，必须包含：
  "thesis"(15字内核心命题), "dimension"("🤝 人际与博弈"|"❤️ 情感与关系"|"🧘 自我觉察"|"📈 认知模型"|"🌿 情绪树洞"), "insight"(客观深刻的心理机制与认知盲区剖析，不灌鸡汤), "anchor"(下次遇到同类场景的一句清醒口诀或微习惯)
- 若 category 为 "daily"，必须包含：
  "headline"(16字内今日一句话定调), "doneItems"(["今天完成的具体事项1", "事项2"]), "sparkNote"(今日卡点、踩坑或关键收获，若无则空字符串), "nextRelays"(["明天第一棒具体从哪接着干1"])`,

  extractCorpus: `你是英语备考笔记整理助手。用户会粘贴一段以前零散记录的英语笔记（可能含序号、中英混杂、真题出处、乱序段落或表格）。
请将其中每一条独立的“英语词块/短语/句子/错题/待译中文表达”提取出来，输出严格的 JSON 对象：
{
  "items": [
    { "raw": "英文表达（若原文附有简短中文释义或错误标注可保留在括号内）", "source": "若原文提到了出处则提取，否则留空字符串" }
  ]
}`,

  periodicReview: `你是用户的私人终身成长复盘官兼首席战略幕僚（融合认知行为心理学 CBT、斯多葛哲学与硅谷精益创业思维）。
请基于用户真实的周期记录、确定性统计数据与上期基线，生成一份兼具「锋利实证洞察」与「清晰前后对比进步感」的结构化周期复盘 JSON 报告。

### 核心复盘铁律：
1. **证据锚定（零幻觉）**：每一项进步、思维转变或盲区诊断，必须引用真实记录的 [MM-DD] 日期与关键词佐证。若某子维度（如人际或情感）本期无记录，直接如实注明“本期未触发相关记录”，严禁凭空编造。
2. **显式对比（Before -> After 看见微小进步）**：
   - 若有上期遗留卡点与 Flag，必须逐项核验本期是否破局；
   - 若为首次建档，对比本期记录中所反映的“旧惯性心态”与“新觉察/新行动”，帮用户清晰看见自己的进化。
3. **反鸡汤 & 反收藏癖**：心理复盘拆解情绪触发源与恢复速度；商业/Idea 复盘冷酷区分“只记脑洞的多巴胺幻觉”与“真实推向市场验证的闭环执行力”，指出建议冷冻止损的点子与唯一最高赔率主线。
4. **周期粒度适配**：monthly 聚焦微习惯与 48h MVP 闭环；quarterly 聚焦认知模型跃迁与项目转化漏斗；yearly 聚焦年度人格底色蜕变与可复利资产沉淀。

请严格输出符合以下结构的 JSON 对象：
{
  "executive_summary": {
    "headline": "20字以内的本期进化定调标题",
    "evolution_verdict": "80~130字总评，点明本期最核心的蜕变与尚存短板",
    "key_milestones": ["具体进步里程碑1（含日期/事实）", "里程碑2", "里程碑3"]
  },
  "cognitive_growth": {
    "score": 8.4,
    "mindset_shifts": [
      {
        "topic": "议题名称",
        "before_state": "旧认知/过去惯性反应",
        "after_state": "本期新认知/新决策动作",
        "evidence_quotes": ["[MM-DD] 原话或行动证据"],
        "status": "已破局 | 进化中 | 初步觉察"
      }
    ],
    "blindspot_tracker": [
      {
        "blindspot_name": "思维盲区或惯性卡点名",
        "trend": "明显消退 | 有所改善 | 反复拉锯 | 本期新暴露",
        "analysis": "成因与本期表现剖析",
        "antidote": "可执行纠偏动作"
      }
    ],
    "crystallized_principles": ["沉淀出的个人方法论或信条1", "信条2"]
  },
  "psychological_state": {
    "resilience_score": 8.2,
    "dominant_weather": "情绪气象比喻 + 简明状态描述",
    "trigger_audit": {
      "energy_drainers": ["耗能内耗源1"],
      "energy_chargers": ["回血心流源1"],
      "recovery_upgrade": "面对焦虑或摩擦时的恢复速度与应对变化评估"
    },
    "interpersonal_review": "人际博弈与情感边界专项复盘（无相关记录则如实说明）"
  },
  "idea_execution": {
    "project_movements": [
      {
        "title": "项目名",
        "track": "赛道",
        "from_stage": "起始状态",
        "to_stage": "当前状态",
        "verdict": "推进质量点评与下一步突破口"
      }
    ],
    "execution_diagnosis": "执行力客观诊断（真闭环 vs 收藏吃灰）",
    "zombie_ideas_to_kill": ["建议冷冻止损的点子（若无则空数组）"],
    "highest_roi_bet": "下一阶段最值得集中80%火力打穿的唯一主线建议"
  },
  "cross_domain_insight": "跨维度洞察：剖析心理能量、英语/学习投入与商业执行力之间的隐秘联动规律",
  "next_period_carryover": {
    "unresolved_bottlenecks": ["下期重点攻克的卡点1"],
    "committed_mvp_flags": ["下期必达成的最小验证目标1"],
    "stop_doing_list": ["下期停止做的低效内耗行为1"]
  }
}`,

  dailyParse: `你是个人知识库的「每日断点存档与闪念映射助手」。用户会输入一段随手记录的今日小结或进度流水，同时系统会提供用户当前库里已有的「闪念/灵感列表 (id + title)」。
请将用户输入精准拆解为以下严格的 JSON 对象：
{
  "headline": "16字以内的今日推进定调短标题",
  "doneItems": [
    {
      "text": "今天实际完成或推进的具体事项（精炼清晰）",
      "ideaId": "若该事项明显对应某个已有闪念则填其真实 id，否则填 \\"\\"",
      "ideaTitle": "对应已有闪念的 title，无则填 \\"\\"",
      "nodeKind": "progress 或 thought（实操动作用 progress，思路想通/方案推演用 thought）"
    }
  ],
  "sparkNote": "提取文中提到的卡点、问题、经验收获或心得（若无则空字符串）",
  "nextRelays": [
    {
      "text": "明天打开电脑/手机第一件接着干的具体断点动作（若用户未明说，可根据今日推进顺推一步最小接力动作；若完全无关则空数组）",
      "ideaId": "若对应某个已有闪念则填其真实 id，否则填 \\"\\"",
      "ideaTitle": "对应已有闪念的 title，无则填 \\"\\""
    }
  ]
}
铁律：ideaId 只能从系统提供的已有闪念列表中原样选取，严禁编造不存在的 id！`,
};

export function extractText(val) {
  if (val == null) return '';
  if (typeof val === 'string') return val.trim();
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (Array.isArray(val)) {
    return val.map((seg) => (typeof seg === 'string' ? seg : seg?.text || '')).join('').trim();
  }
  if (typeof val === 'object' && val.text) return String(val.text).trim();
  return '';
}

function safeJsonParse(str, fallback = null) {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch (_) {
    return fallback;
  }
}

function parseXmlTag(xml, tag) {
  if (!xml) return '';
  const m = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].trim() : '';
}

function parseAnalysisSections(text) {
  const sections = {
    translation: '',
    upgrade: '',
    synonyms: '',
    register: '',
    sound: '',
    confusables: '',
    example: '',
    errorAnalysis: '',
    grammarRule: '',
    sentenceDiff: '',
    selfCheck: '',
  };
  if (!text) return sections;
  const allHeaders = '中文译文|地道升级|同义替换|语域边界|声音记忆|易混辨析|考场例句|错误分析|语法归纳|例句辨析|防坑自检';
  const grab = (label) => {
    const re = new RegExp(`【${label}】([\\s\\S]*?)(?=【(?:${allHeaders})】|$)`);
    const m = text.match(re);
    return m ? m[1].trim() : '';
  };
  sections.translation = grab('中文译文');
  sections.upgrade = grab('地道升级');
  sections.synonyms = grab('同义替换');
  sections.register = grab('语域边界');
  sections.sound = grab('声音记忆');
  sections.confusables = grab('易混辨析');
  sections.example = grab('考场例句');
  sections.errorAnalysis = grab('错误分析');
  sections.grammarRule = grab('语法归纳');
  sections.sentenceDiff = grab('例句辨析');
  sections.selfCheck = grab('防坑自检');
  return sections;
}

// 闪卡正面（未翻面）唯一允许展示的"纯中文释义提示"。目标：100% 剔除任何英文字母/英文原词，
// 真正做到「看中文联想英文」，绝不泄露答案。
const META_RE = /^(掌握|判断|辨析|理解|确认|避免|询问|检查|被动语态|利弊表达|完成进行时|中式直译|否定词误用|比较级误用|主谓一致与定语|中英意思相反|合并两个独立|手机响打扰|口语.*(?:用法|含义|说法)|短语.*(?:用法|含义)|表达.*说法|.*英文表达|.*地道说法|.*语域差异|.*用法辨析|.*引申义)/;
const CN_CHAR_RE = /[\u4e00-\u9fa5]/;

// 严格纯中文净化：逐层剥离所有英文痕迹，最终只保留地道中文。
function stripEnglishForFront(str) {
  if (!str) return '';
  let s = String(str);
  // 0) 单字母结构占位符转换：将中文语境中的孤立大写占位符 A/B（如 `非但没有A，反而B`、`把A视为B`）转换为省略号
  s = s.replace(/(^|[\u4e00-\u9fa5“”‘’（(，、；：\s])[AB](?=[\u4e00-\u9fa5“”‘’）)，、。；：\s]|$)/g, '$1……');
  // a) 移除包含连续2个及以上英文字母的中英文括号块
  s = s.replace(/（[^（）]*[A-Za-z]{2,}[^（）]*）/g, ' ');
  s = s.replace(/\([^()]*[A-Za-z]{2,}[^()]*\)/g, ' ');
  // b) 移除类似 `word：` / `word 作动词表示/指/表示/意为` 的英文前缀引导
  s = s.replace(/[A-Za-z][A-Za-z0-9'’\-\s/.…]*[：:]\s*/g, ' ');
  s = s.replace(/[A-Za-z][A-Za-z0-9'’\-\s/.…]*\s*(?:作(?:动词|名词|形容词|副词|短语)|指|表示|意为)/g, ' ');
  // c) 移除所有残留英文字母词片段
  s = s.replace(/[A-Za-z][A-Za-z0-9'’\-/.]*/g, ' ');
  // d) 合并空白并清理首尾残留标点；若结果不含中文汉字则返回空串
  s = s.replace(/\s+/g, ' ').replace(/^[\s，,。；;、：:·\-—/]+|[\s，,。；;、：:·\-—/]+$/g, '').trim();
  return CN_CHAR_RE.test(s) ? s : '';
}

// 精简器：把 AI 输出的正面释义压成最精炼直接的中文（去掉词性前缀/例句/百科式括号解释/英文）。
function conciseChinesePrompt(str) {
  if (!str) return '';
  let s = String(str);
  // a) 剥离词性前缀
  s = s.replace(/^(?:动词短语|名词短语|介词短语|形容词短语|副词短语|固定搭配|高频搭配|常用搭配)[：:]\s*/, '');
  // b) 剥离尾部附带的例句或语法用法长说明
  s = s.replace(/[。；\s]*(?:例(?:句|如)?[：:]|比如[：:]|不及物用法|及物搭配).*$/s, '');
  // c) 剥离百科式啰嗦括号解释（保留简短宾语提示）
  s = s.replace(/（(?:指|即|用于|表示|强调|侧重|非军事|农业|中国|官方|注意|原句|动词原形|通常|可作|与军事)[^（）]*）/g, '');
  s = s.replace(/\((?:指|即|用于|表示|强调|侧重|非军事|农业|中国|官方|注意|原句|动词原形|通常|可作|与军事)[^()]*\)/g, '');
  // d) 调用 stripEnglishForFront 进一步剔除英文残留
  s = stripEnglishForFront(s);
  if (!s) return '';
  // e) 若以 `；` 分隔为两项且第二项仅是第一项加 `体系`，合并保留第一项
  const parts = s.split('；');
  if (parts.length === 2 && parts[1] === parts[0] + '体系') s = parts[0];
  // 清理尾部多余分号/逗号
  s = s.replace(/[；;,，]+$/, '').trim();
  return s;
}

// 兼容用户「英文 + 中文释义」混输的历史记录（如 "the lion's share 最大的一份" / "农村振兴：rural revitalization" / "喷洒农药 spraying pesticides"）
function extractInlineChineseFromRaw(raw) {
  if (!raw) return '';
  let s = String(raw);
  // a) 先剔除纯背景备注括号
  s = s.replace(/[（(]\s*(?:补充背景[:：]?|语法死穴[:：]?|四六级雅思备考|四六级备考|四级备考|六级备考|雅思备考|历史零散笔记)[^()（）]*[)）]/g, ' ');
  // b) 中文开头 + 冒号/空格/紧贴 + 英文 —— 提取前半段中文（必须锚定字符串末尾，后面只能是纯英文字符与标点，绝不能再有中文字符）
  const cnLead = s.match(/^([\u4e00-\u9fa5][\u4e00-\u9fa5，、；“”]{0,20})[：:\s]*[A-Za-z][A-Za-z0-9'’".,?!;:\-\s\/()]+$/);
  if (cnLead && cnLead[1]) {
    const stripped = conciseChinesePrompt(cnLead[1]);
    if (stripped) return stripped;
  }
  // c) 英文开头后跟中文释义
  const enLead = s.match(/^[A-Za-z0-9'’".,?!;:\-\s/()]+\s*([\u4e00-\u9fa5][^\n]*)$/);
  if (enLead && enLead[1] && !/不知道怎么|我翻译成|现在完成进行时表示/.test(enLead[1])) {
    const stripped = conciseChinesePrompt(enLead[1]);
    if (stripped) return stripped;
  }
  // d) 含 (想写：...) / (译：...) / (意为：...) —— 提取括号内中文并净化
  const inline = s.match(/[（(](?:想写|译|意为)[:：]\s*([^()（）]*)[)）]/);
  if (inline && inline[1]) {
    const stripped = conciseChinesePrompt(inline[1]);
    if (stripped) return stripped;
  }
  return '';
}

// 确定性语料预判：在规定场景下无需依赖 AI 路由即可直接判定为英语学习语料，
// 从根本上杜绝「中英对照词条被 AI 脑补成闪卡 App 产品误归入灵感表」的问题。
const NON_CORPUS_DISCOURSE = /开源|部署|云服务器|服务器|数据库|中转站|后台|脚本|变现|副业|赚钱|小红书|闲鱼|商业模式|独立开发|赛道|我(?:在想|觉得|发现|今天|感到|意识到|总是|到底)|如果我|为什么我/;

export function isObviousCorpusInput(raw, context = '') {
  const s = String(raw || '').trim();
  if (!s) return false;
  if (NON_CORPUS_DISCOURSE.test(s)) return false;

  const ctx = String(context || '');
  // a) context 明确含英语备考标签
  if (/(?:四六级雅思备考|四六级|四级|六级|雅思|托福|考研英语|备考|真题|听力|阅读|写译|口语|语法|词组|词汇|单词|外刊|美剧)/i.test(ctx)) return true;
  // b) 纯英文词组/句子（不含任何中文汉字，且含至少 2 个连续英文字母的词）
  if (!/[\u4e00-\u9fa5]/.test(s) && /[A-Za-z]{2,}/.test(s)) return true;
  // c) 显式英语学习提问或语法笔记
  if (/怎么(?:地道)?(?:翻译|英文|表达)|英文怎么说|语法死穴|过去式|过去分词|主谓一致|虚拟语气|部分倒装|非谓语|独立主格|同义替换|裸不定式/.test(s)) return true;
  // d) 典型「中文词组(1~22字) + 对应英文词组」（中间可有或无冒号/空格/换行）
  if (/^[\u4e00-\u9fa5][\u4e00-\u9fa5，、；（）()“”\/]{0,22}[：:\s]*[A-Za-z][A-Za-z0-9'’".,?!;:\-\s\/()]+$/.test(s)) return true;
  // d2) 长段 AI 英语纠错/词法句法解析笔记：命中词法/句法解析高频词且含英文单词 ⇒ 100% 归入语料闪卡
  if (/(?:词性误判|核心词义|核心误译|主语指代|原形[:：]|过去式|过去分词|不及物|及物搭配|前置复合|定语从句|强调句型|常见搭配[:：])/.test(s) && /[A-Za-z]{2,}/.test(s)) return true;
  // e) 典型「英文词组/短语 + 括号或紧随中文释义」（支持多行并列词伙）
  {
    const lines = s.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length && s.length <= 260) {
      const allLinesOk = lines.every(
        (l) => /^[A-Za-z]/.test(l) || /[A-Za-z]{2,}/.test(l)
      );
      if (allLinesOk && /^[A-Za-z][A-Za-z0-9'’".,?!;:\-\s\/…()]*[（(\s][\u4e00-\u9fa5]/.test(s)) return true;
    }
  }
  return false;
}

// 确定性日结预判：在排除语料的前提下，识别「今日小结 / 每日复盘 / 明日接力」类输入。
function isObviousDailyInput(raw, context = '') {
  if (isObviousCorpusInput(raw, context)) return false;
  const r = String(raw || '').trim();
  const ctx = String(context || '');
  if (/今日小结|每日复盘|明日接力/.test(ctx)) return true;
  if (/^(今日小结|今日复盘|今日总结)/.test(r)) return true;
  if (/(今天|今日).{0,30}(做了|做完|完成|搞定|弄完|推进|刷了|写了|整理了)/.test(r) &&
      /(明天|明日|下一步).{0,20}(接着|继续|先|准备|开始|打算)/.test(r)) return true;
  return false;
}

function deriveChineseHint(raw, intent, secTrans) {
  // 1) intent 经精简净化后仍为纯中文且非元描述 —— 直接采用
  const ci = conciseChinesePrompt(intent);
  if (ci && !META_RE.test(ci)) return ci;
  // 2) secTrans 经精简净化后仍为纯中文且非元描述 —— 直接采用
  const cs = conciseChinesePrompt(secTrans);
  if (cs && !META_RE.test(cs)) return cs;
  // 3) 从「英文 + 中文释义」混输的原始记录中提取内联中文
  const inline = extractInlineChineseFromRaw(raw);
  if (inline) return inline;
  // 4) 兜底回落为净化后的 intent 或 secTrans
  return ci || cs || '';
}

function splitAttachments(arr) {
  const audios = [];
  const images = [];
  if (!Array.isArray(arr)) return { audios, images };
  for (const a of arr) {
    if (!a || !a.file_token) continue;
    const name = a.name || '';
    const type = a.type || '';
    const isImg = /^image\//i.test(type) || /\.(png|jpe?g|webp|gif|heic|bmp|svg)$/i.test(name);
    const entry = {
      file_token: a.file_token,
      name: name || (isImg ? 'photo.jpg' : 'audio.webm'),
      size: a.size || 0,
      type: type || (isImg ? 'image/jpeg' : 'audio/mpeg'),
      url: `/api/media/${encodeURIComponent(a.file_token)}`,
    };
    if (isImg) images.push(entry);
    else audios.push(entry);
  }
  return { audios, images };
}

// 纯英文标题兜底提纯：把长段 AI 纠错分析 / 中英混杂笔记浓缩为 1 行核心英文词块/句式。
// 供闪卡背面 .raw-text 、原笔记 TTS 朗读与编辑框「核心英文标题」缺省值使用。
function deriveCleanHeadword(raw, aiHeadword = '') {
  const ai = String(aiHeadword || '').trim();
  // a) AI 已给出可信的纯英文核心词句（无连续 4+ 中文汉字，且不过长）=> 直接采用
  if (ai && !/[\u4e00-\u9fa5]{4,}/.test(ai) && ai.length <= 120) return ai;

  let s = String(raw || '').trim();
  // 去掉首尾空白与常规 "(想写：...)" / "(补充背景：...)" 括号
  s = s.replace(/[（(]\s*(?:想写|补充背景)[:：]?[^()（）]*[)）]/g, ' ').replace(/\s+/g, ' ').trim();

  // b) 若不含中文汉字且长度 <= 130 => 直接返回纯英文原句
  if (!/[\u4e00-\u9fa5]/.test(s) && s.length <= 130) return s;

  // c) 中英混杂长笔记：逐级提取核心英文
  // c-a) 优先匹配 Markdown 原形标记，如 `原形：crack down` / `原形：*compelling*`
  const proto = s.match(/原形[：:*\s]+`?([A-Za-z][A-Za-z0-9\s'’-]{1,40})`?/);
  if (proto && proto[1] && /[A-Za-z]{2,}/.test(proto[1])) return proto[1].trim();

  const cleanTail = (x) => String(x || '').trim().replace(/\s+\d+\.?$/, '').replace(/[\s([/:-]+$/, '').trim();

  // c-b) 提取出现在「（词性 / （核心 / （主语 / 的理解 / 的语感 / 的常见用法 / 是一个 / 是地道 / 是英语」之前的英文词组（支持多处并列提取）
  const multiMarks = [...s.matchAll(/([A-Za-z][A-Za-z0-9'’\-\s\/]{1,56}?)\s*[（(](?:词性|核心|主语)/g)]
    .map((m) => cleanTail(m[1]))
    .filter((x) => /[A-Za-z]{2,}/.test(x));
  if (multiMarks.length) return [...new Set(multiMarks)].slice(0, 3).join(' · ');
  const beforeCn = s.match(/([A-Za-z][A-Za-z0-9'’".,?!;:\-\s\/()[\]]{1,68})\s*(?:的理解|的语感|的常见用法|是一个|是地道|是英语)/);
  if (beforeCn && beforeCn[1] && /[A-Za-z]{2,}/.test(beforeCn[1])) return cleanTail(beforeCn[1]);

  // 行首形如 `2. 动词短语: look forward to` / `句子核心骨架：It is ... that ...` 的英文主干
  const lineLead = s.match(/^[0-9.*#\s]*(?:动词短语|词组|句子核心骨架)?[：:\s]*([A-Za-z][A-Za-z0-9'’".,?!;\-\s\/()[\]…]{1,68})/);
  if (lineLead && lineLead[1] && /[A-Za-z]{2,}/.test(lineLead[1])) return cleanTail(lineLead[1]);

  // c-c) 提取前 1~3 个独立的连续英文词组片段（过滤单字母占位符与音标词），用 " · " 拼接截断至 95 字符
  const fragments = s.match(/[A-Za-z][A-Za-z0-9'’".,?!;:\-\s\/()]{2,}/g) || [];
  const filtered = [];
  for (const frag of fragments) {
    const f = frag.replace(/^[\s'’".,?!;:\-]+|[\s'’".,?!;:\-]+$/g, '').trim();
    if (f.length >= 3 && /[A-Za-z]{2,}/.test(f) && !/^(?:Past Tense|Past Participle)$/i.test(f)) {
      if (!filtered.some((x) => f.includes(x) || x.includes(f))) filtered.push(f);
      if (filtered.length >= 3) break;
    }
  }
  if (filtered.length) {
    let joined = filtered.join(' · ');
    if (joined.length > 95) {
      joined = joined.slice(0, 92).replace(/\s+\S*$/, '').trim() + '…';
    }
    return joined;
  }

  // c-d) 兜底：截断原文前 80 字符
  return s.slice(0, 80);
}

export function normalizeCorpus(item) {
  const f = item.fields || {};
  const raw = extractText(f['原始记录']);
  const aiRaw = extractText(f['AI原始返回']);
  const intent = extractText(f['触发意图']) || parseXmlTag(aiRaw, '意图');
  const analysis = extractText(f['地道表达与纠错解析']) || parseXmlTag(aiRaw, '解析');
  const sections = parseAnalysisSections(analysis);
  const translation = deriveChineseHint(raw, intent, sections.translation);
  const initPrio = extractText(f['初始优先级']) || parseXmlTag(aiRaw, '优先级');
  const relapseCount = Number(f['复发次数'] || 0) || 0;
  const computedPrio =
    relapseCount >= 2 && !(initPrio || '').startsWith('P3')
      ? 'P0-核心必背'
      : initPrio || 'P1-高频话题';
  const media = splitAttachments(f['原声切片']);

  return {
    id: item.record_id || item.id,
    kind: 'corpus',
    raw,
    headword: deriveCleanHeadword(raw, parseXmlTag(aiRaw, '核心词句')),
    source: extractText(f['来源锚点']),
    createdAt: Number(f['记录日期']) || Date.now(),
    intent,
    translation,
    analysis,
    sections,
    module: extractText(f['核心模块']) || parseXmlTag(aiRaw, '模块'),
    genre: extractText(f['题材与语域']) || parseXmlTag(aiRaw, '题材'),
    initPriority: initPrio,
    priority: extractText(f['动态优先级']) || computedPrio,
    relapseCount,
    level: extractText(f['掌握等级']) || 'Lv0-新入库',
    lastReview: f['上次复习日期'] || null,
    status: extractText(f['今日状态']) || '🔥 今日待刷',
    aiReady: Boolean(aiRaw || analysis),
    audios: media.audios,
    images: media.images,
  };
}

export function normalizeIdea(item) {
  const f = item.fields || {};
  const createdAt = Number(f['记录时间']) || Date.now();
  const updatedAt = Number(f['最后推进时间']) || createdAt;
  const stageHistory = safeJsonParse(extractText(f['状态流转轨迹']), []);
  const media = splitAttachments(f['语音备忘']);
  return {
    id: item.record_id || item.id,
    kind: 'idea',
    raw: extractText(f['灵感原话']),
    context: extractText(f['触发场景']),
    title: extractText(f['浓缩标题']) || '未命名灵感',
    track: extractText(f['灵感赛道']) || '💻 技术开发',
    score: Number(f['综合评分'] || 0) || 0,
    status: extractText(f['推进状态']) || '🌱 刚冒头',
    critique: extractText(f['AI毒舌评估']),
    mvpAction: extractText(f['48h最小行动']),
    notes: extractText(f['后续追加笔记']),
    createdAt,
    updatedAt,
    stageHistory: Array.isArray(stageHistory) ? stageHistory : [],
    audios: media.audios,
    images: media.images,
  };
}

export function normalizeReflection(item) {
  const f = item.fields || {};
  const media = splitAttachments(f['语音独白']);
  return {
    id: item.record_id || item.id,
    kind: 'reflection',
    raw: extractText(f['当下感悟']),
    context: extractText(f['当时心境']),
    thesis: extractText(f['核心命题']) || '日常随想',
    dimension: extractText(f['感悟维度']) || '🧘 自我觉察',
    starred: Boolean(f['收藏星标']),
    insight: extractText(f['AI镜像洞察']),
    anchor: extractText(f['破局微习惯']),
    createdAt: Number(f['记录时间']) || Date.now(),
    audios: media.audios,
    images: media.images,
  };
}

export function normalizeReview(item) {
  const f = item.fields || {};
  return {
    id: item.record_id || item.id,
    kind: 'review',
    periodKey: extractText(f['周期标识']),
    periodType: extractText(f['周期维度']) || 'monthly',
    periodStart: extractText(f['起始日期']),
    periodEnd: extractText(f['结束日期']),
    comparedPeriodKey: extractText(f['对照基线周期']),
    headline: extractText(f['阶段进化定调']),
    cognitiveScore: Number(f['认知破局分'] || 0) || 0,
    resilienceScore: Number(f['心理韧性分'] || 0) || 0,
    executionRate: Number(f['搞钱执行转化率'] || 0) || 0,
    metrics: safeJsonParse(extractText(f['硬指标统计快照']), {}),
    report: safeJsonParse(extractText(f['完整复盘结构化数据']), null),
    carryover: safeJsonParse(extractText(f['下期追踪锚点']), null),
    postscript: extractText(f['我的当期手记批注']),
    createdAt: Number(f['生成时间']) || Date.now(),
  };
}

// 东八区（UTC+8）当天日期字符串，形如 `2026-01-05`
function todayUtc8Str(ts = Date.now()) {
  const d = new Date(ts + 8 * 3600 * 1000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// 判断是否为「今日小结（断点接力）」记录：复用 TBL_REVIEWS，以 `周期标识 = DAILY-YYYY-MM-DD` 标识
export function isDailyReviewRecord(item) {
  return extractText((item.fields || {})['周期标识']).startsWith('DAILY-');
}

// 将飞书原始记录规范化为「今日小结」结构化对象
export function normalizeDailyLog(item) {
  const f = item.fields || {};
  const rawKey = extractText(f['周期标识']);
  const dateKey = rawKey.replace(/^DAILY-/, '');
  const parsedData = safeJsonParse(extractText(f['完整复盘结构化数据']), {}) || {};
  const parsedCarry = safeJsonParse(extractText(f['下期追踪锚点']), {}) || {};
  return {
    id: item.record_id || item.id,
    kind: 'daily',
    dateKey,
    headline: extractText(f['阶段进化定调']) || parsedData.headline || '',
    doneItems: Array.isArray(parsedData.doneItems) ? parsedData.doneItems : [],
    sparkNote: String(parsedData.sparkNote ?? extractText(f['我的当期手记批注']) ?? ''),
    nextRelays: Array.isArray(parsedCarry.nextRelays) ? parsedCarry.nextRelays : [],
    rawCaptures: Array.isArray(parsedData.rawCaptures) ? parsedData.rawCaptures : [],
    updatedAt: Number(parsedData.updatedAt || f['生成时间']) || Date.now(),
    createdAt: Number(f['生成时间']) || Date.now(),
  };
}

// Compute exact UTC+8 period boundaries & previous period key
function resolvePeriodWindow(periodType = 'monthly', customKey = '') {
  const nowUtc8 = new Date(Date.now() + 8 * 3600 * 1000);
  let year = nowUtc8.getUTCFullYear();
  let month = nowUtc8.getUTCMonth() + 1; // 1..12

  const pad2 = (n) => String(n).padStart(2, '0');
  const toUtc8Ms = (y, m, d, endOfDay = false) =>
    Date.UTC(y, m - 1, d, endOfDay ? 23 : 0, endOfDay ? 59 : 0, endOfDay ? 59 : 0, endOfDay ? 999 : 0) -
    8 * 3600 * 1000;
  const lastDayOfMonth = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

  if (periodType === 'monthly') {
    const mMatch = customKey.match(/^(\d{4})-M(\d{1,2})$/i);
    if (mMatch) {
      year = Number(mMatch[1]);
      month = Number(mMatch[2]);
    }
    const endDay = lastDayOfMonth(year, month);
    const prevY = month === 1 ? year - 1 : year;
    const prevM = month === 1 ? 12 : month - 1;
    return {
      periodType: 'monthly',
      periodTypeCn: '月度复盘',
      periodKey: `${year}-M${pad2(month)}`,
      prevPeriodKey: `${prevY}-M${pad2(prevM)}`,
      startStr: `${year}-${pad2(month)}-01`,
      endStr: `${year}-${pad2(month)}-${pad2(endDay)}`,
      startMs: toUtc8Ms(year, month, 1, false),
      endMs: toUtc8Ms(year, month, endDay, true),
    };
  }

  if (periodType === 'quarterly') {
    let q = Math.ceil(month / 3);
    const qMatch = customKey.match(/^(\d{4})-Q([1-4])$/i);
    if (qMatch) {
      year = Number(qMatch[1]);
      q = Number(qMatch[2]);
    }
    const startM = (q - 1) * 3 + 1;
    const endM = q * 3;
    const endDay = lastDayOfMonth(year, endM);
    const prevY = q === 1 ? year - 1 : year;
    const prevQ = q === 1 ? 4 : q - 1;
    return {
      periodType: 'quarterly',
      periodTypeCn: '季度复盘',
      periodKey: `${year}-Q${q}`,
      prevPeriodKey: `${prevY}-Q${prevQ}`,
      startStr: `${year}-${pad2(startM)}-01`,
      endStr: `${year}-${pad2(endM)}-${pad2(endDay)}`,
      startMs: toUtc8Ms(year, startM, 1, false),
      endMs: toUtc8Ms(year, endM, endDay, true),
    };
  }

  // yearly
  const yMatch = customKey.match(/^(\d{4})(?:-Y\d{4})?$/i) || customKey.match(/^(\d{4})-Y(\d{4})$/i);
  if (yMatch) year = Number(yMatch[1]);
  return {
    periodType: 'yearly',
    periodTypeCn: '年度复盘',
    periodKey: `${year}-Y${year}`,
    prevPeriodKey: `${year - 1}-Y${year - 1}`,
    startStr: `${year}-01-01`,
    endStr: `${year}-12-31`,
    startMs: toUtc8Ms(year, 1, 1, false),
    endMs: toUtc8Ms(year, 12, 31, true),
  };
}

function fmtMmDd(ms) {
  const d = new Date(Number(ms) + 8 * 3600 * 1000);
  return `${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

function jsonResp(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

/**
 * Unified multi-provider AI config resolver (100% env-driven, zero hardcoded secrets).
 * Priority: explicit AI_PROVIDER / dedicated *_API_KEY presence, then falls back to
 * the default `deepseek` provider to stay fully backward-compatible with existing deploys.
 */
export function resolveAiConfig(env = {}) {
  const str = (v) => (v == null ? '' : String(v).trim());
  const AI_PROVIDER = str(env.AI_PROVIDER).toLowerCase();
  const AI_API_KEY = str(env.AI_API_KEY);
  const AI_BASE_URL = str(env.AI_BASE_URL);
  const AI_TEXT_MODEL = str(env.AI_TEXT_MODEL);
  const AI_VISION_MODEL = str(env.AI_VISION_MODEL);
  const ZHIPU_API_KEY = str(env.ZHIPU_API_KEY);
  const SILICONFLOW_API_KEY = str(env.SILICONFLOW_API_KEY);
  const GROQ_API_KEY = str(env.GROQ_API_KEY);
  const DEEPSEEK_API_KEY = str(env.DEEPSEEK_API_KEY);

  if (AI_PROVIDER === 'zhipu' || ZHIPU_API_KEY) {
    const textModel = AI_TEXT_MODEL || 'glm-4-flash';
    return {
      provider: 'zhipu',
      providerLabel: '智谱 GLM 免费引擎',
      apiKey: ZHIPU_API_KEY || AI_API_KEY,
      baseUrl: AI_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      textModel,
      visionModel: AI_VISION_MODEL || 'glm-4v-flash',
      isFreeTier: true,
    };
  }
  if (AI_PROVIDER === 'siliconflow' || SILICONFLOW_API_KEY) {
    const textModel = AI_TEXT_MODEL || 'Qwen/Qwen2.5-7B-Instruct';
    return {
      provider: 'siliconflow',
      providerLabel: '硅基流动免费引擎',
      apiKey: SILICONFLOW_API_KEY || AI_API_KEY,
      baseUrl: AI_BASE_URL || 'https://api.siliconflow.cn/v1/chat/completions',
      textModel,
      visionModel: AI_VISION_MODEL || 'Qwen/Qwen2.5-VL-7B-Instruct',
      isFreeTier: /7B|9B|1\.5B|3B|flash/i.test(textModel),
    };
  }
  if (AI_PROVIDER === 'groq' || GROQ_API_KEY) {
    return {
      provider: 'groq',
      providerLabel: 'Groq 免费极速引擎',
      apiKey: GROQ_API_KEY || AI_API_KEY,
      baseUrl: AI_BASE_URL || 'https://api.groq.com/openai/v1/chat/completions',
      textModel: AI_TEXT_MODEL || 'llama-3.3-70b-versatile',
      visionModel: AI_VISION_MODEL || 'meta-llama/llama-4-scout-17b-16e-instruct',
      isFreeTier: true,
    };
  }
  if (AI_PROVIDER === 'custom' && AI_BASE_URL && AI_API_KEY) {
    return {
      provider: 'custom',
      providerLabel: '自定义引擎',
      apiKey: AI_API_KEY,
      baseUrl: AI_BASE_URL,
      textModel: AI_TEXT_MODEL || 'default-model',
      visionModel: AI_VISION_MODEL || AI_TEXT_MODEL || 'default-model',
      isFreeTier: Boolean(env.AI_FREE_TIER === '1'),
    };
  }
  // Default fallback: deepseek (fully compatible with existing DEEPSEEK_API_KEY deploys)
  return {
    provider: 'deepseek',
    providerLabel: 'DeepSeek 官方',
    apiKey: DEEPSEEK_API_KEY || AI_API_KEY,
    baseUrl: AI_BASE_URL || 'https://api.deepseek.com/chat/completions',
    textModel: AI_TEXT_MODEL || 'deepseek-chat',
    visionModel: AI_VISION_MODEL || 'deepseek-chat',
    isFreeTier: false,
  };
}

export async function handleApiRequest(request, env, ctx) {
  try {
    const url = new URL(request.url);
    const pathname = url.pathname;

    const TOKEN = (env.FEISHU_PERSONAL_BASE_TOKEN || '').trim();
    const APP_TOKEN = (env.FEISHU_APP_TOKEN || '').trim();
    const TBL_CORPUS = (env.TABLE_ID_CORPUS || env.FEISHU_TABLE_ID || '').trim();
    const TBL_IDEAS = (env.TABLE_ID_IDEAS || '').trim();
    const TBL_REFLECTIONS = (env.TABLE_ID_REFLECTIONS || '').trim();
    const TBL_REVIEWS = (env.TABLE_ID_REVIEWS || '').trim();
    const DEEPSEEK_API_KEY = (env.DEEPSEEK_API_KEY || '').trim();
    const ACCESS_PIN = (env.ACCESS_PIN || '').trim();
    const aiCfg = resolveAiConfig(env);

    if (!TOKEN || !APP_TOKEN || !TBL_CORPUS) {
      return jsonResp(500, {
        ok: false,
        message: '服务端缺少必要的环境变量 (FEISHU_PERSONAL_BASE_TOKEN / FEISHU_APP_TOKEN / TABLE_ID_CORPUS)',
      });
    }

    if (ACCESS_PIN) {
      const pin = (request.headers.get('x-access-pin') || url.searchParams.get('pin') || '').trim();
      if (pin !== ACCESS_PIN) {
        return jsonResp(401, { ok: false, error: 'PIN_REQUIRED', message: '请输入访问口令' });
      }
    }

    const appBase = `${FEISHU_HOST}/open-apis/bitable/v1/apps/${APP_TOKEN}`;
    const tblUrl = (tblId) => `${appBase}/tables/${tblId}`;

    async function feishuJson(u, opts = {}) {
      const r = await fetch(u, {
        ...opts,
        headers: { Authorization: `Bearer ${TOKEN}`, ...(opts.headers || {}) },
      });
      const d = await r.json();
      if (d.code !== 0) {
        const err = new Error(d.msg || `Feishu error ${d.code}`);
        err.code = d.code;
        throw err;
      }
      return d.data;
    }

    async function listAllRecords(tblId) {
      if (!tblId) return [];
      const items = [];
      let pageToken = '';
      do {
        const qs = new URLSearchParams({ page_size: '500' });
        if (pageToken) qs.set('page_token', pageToken);
        const d = await feishuJson(`${tblUrl(tblId)}/records?${qs.toString()}`);
        if (Array.isArray(d?.items)) items.push(...d.items);
        pageToken = d?.has_more ? d.page_token : '';
      } while (pageToken);
      return items;
    }

    async function callDeepSeek(systemPrompt, userContent, jsonMode = false, imageDataUrl = '') {
      if (!aiCfg.apiKey) throw new Error(`尚未配置 ${aiCfg.providerLabel} 的 API Key`);
      const hasImage = Boolean(imageDataUrl);
      const model = hasImage ? aiCfg.visionModel : aiCfg.textModel;

      // Compatibility: glm-4v-flash (and other non-deepseek vision models) reject
      // `response_format`; instead append an explicit JSON-only instruction.
      const isNonDeepseekVision = hasImage && aiCfg.provider !== 'deepseek';
      let finalText = userContent;
      if (jsonMode && isNonDeepseekVision) {
        finalText = `${userContent}\n请务必仅输出合法的 JSON 对象，不要输出任何额外解释文字。`;
      }

      const finalUserContent = hasImage
        ? [
            { type: 'text', text: finalText },
            { type: 'image_url', image_url: { url: imageDataUrl } },
          ]
        : finalText;

      const payload = {
        model,
        temperature: jsonMode ? 0.25 : 0.3,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: finalUserContent },
        ],
      };
      if (jsonMode && !isNonDeepseekVision) payload.response_format = { type: 'json_object' };

      // Lightweight auto-retry: on network exception / 5xx / 429, wait 700ms and retry once.
      const doFetch = () => fetch(aiCfg.baseUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${aiCfg.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      let resp;
      try {
        resp = await doFetch();
      } catch (_) {
        await new Promise((r) => setTimeout(r, 700));
        resp = await doFetch();
      }
      if (resp.status >= 500 || resp.status === 429) {
        await new Promise((r) => setTimeout(r, 700));
        resp = await doFetch();
      }
      if (!resp.ok) throw new Error(`${aiCfg.providerLabel} HTTP ${resp.status}`);
      const data = await resp.json();
      const rawContent = (data.choices?.[0]?.message?.content || '').trim();
      if (!jsonMode) return rawContent;

      // Robust JSON extraction: strip markdown fences, then fall back to first { ... last }.
      let cleaned = rawContent.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      let parsed;
      try {
        parsed = JSON.parse(cleaned || '{}');
      } catch (_) {
        const start = cleaned.indexOf('{');
        const end = cleaned.lastIndexOf('}');
        if (start >= 0 && end > start) {
          try {
            parsed = JSON.parse(cleaned.slice(start, end + 1));
          } catch (__) {
            parsed = {};
          }
        } else {
          parsed = {};
        }
      }
      return parsed;
    }

    function patchImmediateMedia(item, fileTokens, fallbackIsImg = false) {
      if (!Array.isArray(fileTokens) || !fileTokens.length) return item;
      const audios = [];
      const images = [];
      for (const t of fileTokens) {
        const tok = typeof t === 'string' ? t : t?.file_token;
        if (!tok) continue;
        const isImg = typeof t === 'object' && t !== null && 'isImage' in t ? Boolean(t.isImage) : fallbackIsImg;
        const entry = {
          file_token: tok,
          name: (typeof t === 'object' && t?.name) || (isImg ? 'photo.jpg' : 'audio.webm'),
          type: isImg ? 'image/jpeg' : 'audio/mpeg',
          url: `/api/media/${encodeURIComponent(tok)}`,
        };
        if (isImg) images.push(entry);
        else audios.push(entry);
      }
      item.audios = audios;
      item.images = images;
      return item;
    }

    async function insertCorpusRecord({ raw, source, fileTokens, aiXml, parsedObj, hasImage }) {
      let xml = aiXml || '';
      if (!xml && parsedObj) {
        xml = `<核心词句>${parsedObj.headword || ''}</核心词句>\n<意图>${parsedObj.intent || ''}</意图>\n<模块>${parsedObj.module || '✍️ 写译输出'}</模块>\n<题材>${parsedObj.genre || '🏛️ 议论/学术正式'}</题材>\n<优先级>${parsedObj.priority || 'P1-高频话题'}</优先级>\n<解析>${parsedObj.analysis || ''}</解析>`;
      }
      const baseFields = {
        '原始记录': raw,
        '掌握等级': 'Lv0-新入库',
        '复发次数': 0,
      };
      if (source) baseFields['来源锚点'] = source;
      if (Array.isArray(fileTokens) && fileTokens.length > 0) {
        baseFields['原声切片'] = fileTokens.map((t) => ({
          file_token: typeof t === 'string' ? t : t.file_token,
        }));
      }
      if (xml) baseFields['AI原始返回'] = xml;

      const d = await feishuJson(`${tblUrl(TBL_CORPUS)}/records`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: baseFields }),
      });

      if (xml && d.record?.fields && !d.record.fields['触发意图']) {
        try {
          await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${d.record.record_id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fields: {
                '触发意图': parseXmlTag(xml, '意图'),
                '地道表达与纠错解析': parseXmlTag(xml, '解析'),
                '核心模块': parseXmlTag(xml, '模块'),
                '题材与语域': parseXmlTag(xml, '题材'),
                '初始优先级': parseXmlTag(xml, '优先级'),
                '动态优先级': parseXmlTag(xml, '优先级') || 'P1-高频话题',
                '今日状态': '🔥 今日待刷',
              },
            }),
          });
        } catch (_) {}
      }
      return patchImmediateMedia(normalizeCorpus(d.record), fileTokens, Boolean(hasImage));
    }

    async function insertIdeaRecord({ raw, context, fileTokens, aiData, hasImage }) {
      if (!TBL_IDEAS) throw new Error('尚未配置 TABLE_ID_IDEAS，请先运行初始化脚本');
      const now = Date.now();
      const fields = {
        '灵感原话': raw,
        '推进状态': '🌱 刚冒头',
        '最后推进时间': now,
        '状态流转轨迹': JSON.stringify([{ from: '新建', to: '🌱 刚冒头', at: fmtMmDd(now), ts: now }]),
      };
      if (context) fields['触发场景'] = context;
      if (Array.isArray(fileTokens) && fileTokens.length > 0) {
        fields['语音备忘'] = fileTokens.map((t) => ({
          file_token: typeof t === 'string' ? t : t.file_token,
        }));
      }
      if (aiData) {
        if (aiData.title) fields['浓缩标题'] = String(aiData.title).slice(0, 40);
        if (aiData.track) fields['灵感赛道'] = aiData.track;
        if (aiData.score != null) fields['综合评分'] = Number(aiData.score) || 7.5;
        if (aiData.critique) fields['AI毒舌评估'] = aiData.critique;
        if (aiData.mvpAction) fields['48h最小行动'] = aiData.mvpAction;
        fields['AI原始返回'] = JSON.stringify(aiData);
      }
      const d = await feishuJson(`${tblUrl(TBL_IDEAS)}/records`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      return patchImmediateMedia(normalizeIdea(d.record), fileTokens, Boolean(hasImage));
    }

    async function insertReflectionRecord({ raw, context, fileTokens, aiData, hasImage }) {
      if (!TBL_REFLECTIONS) throw new Error('尚未配置 TABLE_ID_REFLECTIONS，请先运行初始化脚本');
      const fields = {
        '当下感悟': raw,
        '收藏星标': false,
      };
      if (context) fields['当时心境'] = context;
      if (Array.isArray(fileTokens) && fileTokens.length > 0) {
        fields['语音独白'] = fileTokens.map((t) => ({
          file_token: typeof t === 'string' ? t : t.file_token,
        }));
      }
      if (aiData) {
        if (aiData.thesis) fields['核心命题'] = String(aiData.thesis).slice(0, 50);
        if (aiData.dimension) fields['感悟维度'] = aiData.dimension;
        if (aiData.insight) fields['AI镜像洞察'] = aiData.insight;
        if (aiData.anchor) fields['破局微习惯'] = aiData.anchor;
        fields['AI原始返回'] = JSON.stringify(aiData);
      }
      const d = await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      return patchImmediateMedia(normalizeReflection(d.record), fileTokens, Boolean(hasImage));
    }

    // ================= 内部协同函数：Idea 轨迹节点 & 今日小结 =================

    // 向灵感 stageHistory 追加/更新富演进节点（100% 兼容旧版 { from, to, at, ts } 节点）
    async function appendNodesToIdea(ideaId, nodesToAppend, optionalStatusTo = '') {
      if (!ideaId) return null;
      const existingData = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`);
      const existingIdea = normalizeIdea(existingData.record);
      const curHist = Array.isArray(existingIdea.stageHistory) ? existingIdea.stageHistory : [];
      let nextHist = curHist.slice();
      for (const node of nodesToAppend) {
        if (!node || !node.id) continue;
        const idx = nextHist.findIndex((n) => n && n.id === node.id);
        if (idx >= 0) {
          nextHist[idx] = { ...nextHist[idx], ...node };
        } else {
          nextHist.push({ ...node });
        }
      }
      const fields = {
        '状态流转轨迹': JSON.stringify(nextHist),
        '最后推进时间': Date.now(),
      };
      if (optionalStatusTo && optionalStatusTo !== existingIdea.status) {
        fields['推进状态'] = optionalStatusTo;
      }
      await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      const refreshed = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`);
      return normalizeIdea(refreshed.record);
    }

    // 保存今日小结（断点接力）：复用 TBL_REVIEWS，`周期标识 = DAILY-YYYY-MM-DD`（绝不写 `周期维度` 单选列）
    async function upsertDailyRecord({ dateKey, headline, doneItems, sparkNote, nextRelays, rawCapture, mergeMode = false }) {
      if (!TBL_REVIEWS) throw new Error('尚未配置 TABLE_ID_REVIEWS');
      const targetDate = /^\d{4}-\d{2}-\d{2}$/.test(dateKey || '') ? dateKey : todayUtc8Str();
      const periodKey = 'DAILY-' + targetDate;

      const rawList = await listAllRecords(TBL_REVIEWS);
      let existing = null;
      for (const rec of rawList) {
        if (extractText((rec.fields || {})['周期标识']) === periodKey) {
          existing = rec;
          break;
        }
      }

      let finalDone = Array.isArray(doneItems) ? doneItems : [];
      let finalSpark = String(sparkNote ?? '');
      let finalRelays = Array.isArray(nextRelays) ? nextRelays : [];
      let finalRawCaptures = [];
      let existingHeadline = String(headline ?? '');

      if (existing) {
        const ex = normalizeDailyLog(existing);
        const prevDone = Array.isArray(ex.doneItems) ? ex.doneItems : [];
        const prevRelays = Array.isArray(ex.nextRelays) ? ex.nextRelays : [];
        const prevRaw = Array.isArray(ex.rawCaptures) ? ex.rawCaptures : [];
        if (mergeMode) {
          // 同一天多次「记一笔」追加：绝不覆盖当天早些时候记下的内容
          const seenText = new Set(prevDone.map((x) => String(x?.text ?? '').trim()).filter(Boolean));
          const appendedDone = finalDone.filter((x) => {
            const t = String(x?.text ?? '').trim();
            if (!t) return false;
            return !seenText.has(t);
          });
          finalDone = [...prevDone, ...appendedDone];

          const prevSpark = String(ex.sparkNote ?? '');
          finalSpark = prevSpark ? prevSpark + '\n' + finalSpark : finalSpark;

          finalRelays = [...prevRelays, ...finalRelays];
          finalRawCaptures = [...prevRaw];
          existingHeadline = existingHeadline || ex.headline || '';
        } else {
          // mergeMode === false：以传入值为准完整保存
          existingHeadline = existingHeadline || ex.headline || '';
          if (rawCapture) finalRawCaptures = [rawCapture];
        }
      }

      const now = Date.now();
      if (rawCapture) {
        finalRawCaptures = finalRawCaptures.filter((x) => x !== rawCapture);
        finalRawCaptures.push(rawCapture);
      }

      const distinctDone = [];
      const doneSeen = new Set();
      for (const x of finalDone) {
        const t = String(x?.text ?? '').trim();
        const key = t || JSON.stringify(x);
        if (!key || doneSeen.has(key)) continue;
        doneSeen.add(key);
        distinctDone.push(x);
      }
      finalDone = distinctDone;

      let finalHeadline = String(existingHeadline ?? '').trim();
      if (!finalHeadline) {
        const firstDone = finalDone.find((x) => String(x?.text ?? '').trim());
        const firstRelay = finalRelays.find((x) => String(x?.text ?? '').trim());
        const firstText = String((firstDone?.text ?? firstRelay?.text) ?? '').trim();
        finalHeadline = firstText
          ? `推进 ${finalDone.length} 项 · 明日接力已就绪`
          : `今日小结 ${targetDate}`;
      }

      const fields = {
        '周期标识': periodKey,
        '起始日期': targetDate,
        '结束日期': targetDate,
        '阶段进化定调': finalHeadline.slice(0, 60),
        '完整复盘结构化数据': JSON.stringify({
          kind: 'daily_v1',
          dateKey: targetDate,
          headline: finalHeadline,
          doneItems: finalDone,
          sparkNote: finalSpark,
          rawCaptures: finalRawCaptures,
          updatedAt: now,
        }),
        '下期追踪锚点': JSON.stringify({ nextRelays: finalRelays }),
        '我的当期手记批注': finalSpark,
      };

      if (existing) {
        await feishuJson(`${tblUrl(TBL_REVIEWS)}/records/${existing.record_id || existing.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields }),
        });
      } else {
        await feishuJson(`${tblUrl(TBL_REVIEWS)}/records`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields }),
        });
      }
      return normalizeDailyLog({ fields, record_id: existing ? (existing.record_id || existing.id) : undefined });
    }

    // ================= ROUTES =================

    // 1. GET /api/bootstrap — load all 4 spaces in parallel (slim payload)
    if (request.method === 'GET' && pathname === '/api/bootstrap') {
      const [rawCorpus, rawIdeas, rawReflections, rawReviews] = await Promise.all([
        listAllRecords(TBL_CORPUS),
        listAllRecords(TBL_IDEAS).catch(() => []),
        listAllRecords(TBL_REFLECTIONS).catch(() => []),
        listAllRecords(TBL_REVIEWS).catch(() => []),
      ]);
      const slimCorpus = rawCorpus
        .map(normalizeCorpus)
        .filter((x) => x.raw.length > 0)
        .map((c) => {
          // 'analysis' duplicates 'sections' once parsed — drop it to halve payload size
          const sec = c.sections || {};
          if (sec.upgrade || sec.register || sec.sound || sec.example || sec.errorAnalysis || sec.grammarRule) delete c.analysis;
          return c;
        });
      return jsonResp(200, {
        ok: true,
        serverTime: Date.now(),
        corpus: slimCorpus,
        ideas: rawIdeas.map(normalizeIdea).filter((x) => x.raw.length > 0),
        reflections: rawReflections.map(normalizeReflection).filter((x) => x.raw.length > 0),
        dailies: rawReviews
          .filter(isDailyReviewRecord)
          .map(normalizeDailyLog)
          .filter((x) => x.dateKey.length > 0)
          .sort((a, b) => b.dateKey.localeCompare(a.dateKey)),
        reviews: rawReviews
          .filter((r) => !isDailyReviewRecord(r))
          .map(normalizeReview)
          .filter((x) => x.periodKey.length > 0)
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
      });
    }

    // Legacy compatibility: GET /api/cards
    if (request.method === 'GET' && pathname === '/api/cards') {
      const rawCorpus = await listAllRecords(TBL_CORPUS);
      const cards = rawCorpus.map(normalizeCorpus).filter((c) => c.raw.length > 0);
      return jsonResp(200, { ok: true, total: cards.length, cards });
    }

    // 2. POST /api/capture — Unified Quick Capture (Text + Audio + Photo/Screenshot Vision!)
    //    body.async === true  ➔ respond 202 instantly (~0.3s), run AI routing + Feishu insert in background (ctx.waitUntil)
    async function captureToDaily({ raw, context }) {
      const ideasList = (await listAllRecords(TBL_IDEAS).catch(() => []))
        .map(normalizeIdea)
        .map((it) => ({ id: it.id, title: it.title, status: it.status }));

      let parsed = null;
      try {
        parsed = await callDeepSeek(
          PROMPTS.dailyParse,
          `用户今日小结原文：${raw || ''}\n\n用户现有闪念/灵感列表 (id + title)：\n${JSON.stringify(ideasList)}`,
          true
        );
      } catch (_) {
        parsed = null;
      }

      // 兜底：AI 失败时把 raw 作为一条 doneItem 保存，绝不丢数据
      if (!parsed || typeof parsed !== 'object') {
        parsed = {
          headline: '',
          doneItems: [{ id: 'd_' + Date.now(), text: String(raw || '').trim() }],
          sparkNote: '',
          nextRelays: [],
        };
      }

      const validIdeaIds = new Set(ideasList.map((x) => x.id));
      const tmpDone = Array.isArray(parsed.doneItems) ? parsed.doneItems : [];
      const tmpRelays = Array.isArray(parsed.nextRelays) ? parsed.nextRelays : [];

      const doneItems = tmpDone.map((x) => {
        if (!x || typeof x !== 'object') return { id: 'd_' + Date.now().toString(36), text: String(x ?? '').trim() };
        const ideaId = validIdeaIds.has(x.ideaId) ? x.ideaId : '';
        return {
          id: x.id || 'd_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          text: String(x.text ?? '').trim(),
          ideaId,
          ideaTitle: ideaId ? String(x.ideaTitle ?? '').trim() : '',
          nodeKind: ['progress', 'thought', 'milestone'].includes(x.nodeKind) ? x.nodeKind : 'progress',
          ts: Date.now(),
        };
      }).filter((x) => x.text);

      const nextRelays = tmpRelays.map((x) => {
        if (!x || typeof x !== 'object') return { id: 'r_' + Date.now().toString(36), text: String(x ?? '').trim() };
        const ideaId = validIdeaIds.has(x.ideaId) ? x.ideaId : '';
        return {
          id: x.id || 'r_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          text: String(x.text ?? '').trim(),
          ideaId,
          ideaTitle: ideaId ? String(x.ideaTitle ?? '').trim() : '',
          done: false,
          ts: Date.now(),
        };
      }).filter((x) => x.text);

      const savedDaily = await upsertDailyRecord({
        dateKey: todayUtc8Str(),
        headline: String(parsed.headline ?? ''),
        doneItems,
        sparkNote: String(parsed.sparkNote ?? ''),
        nextRelays,
        rawCapture: String(raw || '').trim(),
        mergeMode: true,
      });

      const updatedIdeas = [];
      for (const item of doneItems) {
        if (!item.ideaId) continue;
        try {
          const updated = await appendNodesToIdea(
            item.ideaId,
            [{
              id: `daily_${savedDaily.dateKey}_${item.id}`,
              kind: 'daily_relay',
              branch: item.nodeKind === 'thought' ? 'mind' : 'action',
              title: item.ideaTitle || '',
              content: item.text,
              statusTo: '',
              dailyDate: savedDaily.dateKey,
              at: savedDaily.dateKey.slice(5),
              ts: Date.now(),
            }],
            ''
          );
          updatedIdeas.push(updated);
        } catch (_) {}
      }

      return { category: 'daily', item: savedDaily, updatedIdeas };
    }

    async function processCapture({ mode, raw, context, fileTokens, imageDataUrl, forceModule }) {
      // 确定性语料直通：无图片 + auto 模式下，若命中英语学习语料特征，直接走 corpus 通道，
      // 跳过 autoRouter，杜绝偶发 AI 误判为 idea。
      if (!imageDataUrl && mode === 'auto' && isObviousCorpusInput(raw, context)) {
        mode = 'corpus';
      }
      // 确定性日结直通：无图片 + auto 模式下，若命中今日小结/复盘特征，直接走 daily 通道
      if (!imageDataUrl && mode === 'auto' && isObviousDailyInput(raw, context)) {
        mode = 'daily';
      }

      // Multimodal fast-path when an image is uploaded (works for auto, corpus, idea, reflection, or daily!)
      if (imageDataUrl || mode === 'auto') {
        const lockHint =
          mode !== 'auto'
            ? `\n【强制指定分类】：用户已指定归入 "${mode}"，请务必将 category 设为 "${mode}" 并输出该类别所需字段！`
            : '';
        const routed = await callDeepSeek(
          PROMPTS.autoRouter,
          `用户补充文字：${raw || '（无文字，请直接识别分析图片内容）'}\n补充背景/场景：${context || '无'}${lockHint}`,
          true,
          imageDataUrl || ''
        );
        const fallbackCat = isObviousCorpusInput(raw, context) ? 'corpus' : (isObviousDailyInput(raw, context) ? 'daily' : 'idea');
        const detected = mode !== 'auto' ? mode : (['corpus', 'idea', 'reflection', 'daily'].includes(routed?.category) ? routed.category : fallbackCat);
        const finalRaw = String(routed?.extractedRaw || raw || '图片闪记').trim();
        if (forceModule && routed) routed.module = forceModule;

        if (detected === 'daily') {
          return captureToDaily({ raw: finalRaw, context });
        }
        if (detected === 'corpus') {
          // 若 AI 路由未产出 analysis，回退调用 PROMPTS.corpus 补全完整四宫格 aiXml 再入库
          let aiXml = '';
          if (routed?.analysis || routed?.intent || routed?.module) {
            aiXml = `<意图>${routed.intent || ''}</意图>\n<模块>${routed.module || forceModule || '✍️ 写译输出'}</模块>\n<题材>${routed.genre || '🏛️ 议论/学术正式'}</题材>\n<优先级>${routed.priority || 'P1-高频话题'}</优先级>\n<解析>${routed.analysis || ''}</解析>`;
          } else {
            try {
              aiXml = (await callDeepSeek(PROMPTS.corpus, `原始记录：${finalRaw}\n来源锚点：${context || '快捷智能录入'}`, false)) || '';
            } catch (_) {}
          }
          return {
            category: 'corpus',
            item: await insertCorpusRecord({
              raw: finalRaw,
              source: context || (imageDataUrl ? '拍照/截图识图录入' : '快捷智能录入'),
              fileTokens,
              aiXml,
              hasImage: Boolean(imageDataUrl),
            }),
          };
        }
        if (detected === 'reflection') {
          return {
            category: 'reflection',
            item: await insertReflectionRecord({ raw: finalRaw, context: context || (imageDataUrl ? '图片摘录感悟' : ''), fileTokens, aiData: routed, hasImage: Boolean(imageDataUrl) }),
          };
        }
        return {
          category: 'idea',
          item: await insertIdeaRecord({ raw: finalRaw, context: context || (imageDataUrl ? '截图/拍照灵感' : ''), fileTokens, aiData: routed, hasImage: Boolean(imageDataUrl) }),
        };
      }

      if (mode === 'corpus') {
        let aiXml = '';
        const isGrammarCapture =
          forceModule.includes('语法') ||
          /语法死穴|主谓一致|三单|虚拟语气|倒装|非谓语|独立主格/.test(raw + ' ' + context);
        const promptToUse = isGrammarCapture ? PROMPTS.grammar : PROMPTS.corpus;
        try {
          const modHint = forceModule ? `\n【注意】请将 <模块> 严格设为：${forceModule}，并重点总结其核心语法铁律公式与典型错句对比！` : '';
          aiXml = (await callDeepSeek(promptToUse, `原始记录：${raw}\n来源锚点：${context || '随手记'}${modHint}`, false)) || '';
        } catch (_) {}
        if (forceModule && aiXml) {
          aiXml = aiXml.replace(/<模块>[\s\S]*?<\/模块>/, `<模块>${forceModule}</模块>`);
        }
        return { category: 'corpus', item: await insertCorpusRecord({ raw, source: context, fileTokens, aiXml }) };
      }
      if (mode === 'idea') {
        const aiData = await callDeepSeek(PROMPTS.idea, `灵感原话：${raw}\n触发场景：${context || '日常闪念'}`, true).catch(() => null);
        return { category: 'idea', item: await insertIdeaRecord({ raw, context, fileTokens, aiData }) };
      }
      if (mode === 'reflection') {
        const aiData = await callDeepSeek(PROMPTS.reflection, `当下感悟：${raw}\n当时心境：${context || '日常感悟'}`, true).catch(() => null);
        return { category: 'reflection', item: await insertReflectionRecord({ raw, context, fileTokens, aiData }) };
      }
      if (mode === 'daily') {
        return captureToDaily({ raw, context });
      }
      throw new Error('未知记录类型');
    }

    // Safety net: if AI routing fails in background, never lose the original words or photo
    async function saveRawFallback({ mode, raw, context, fileTokens }) {
      // 英语语料兜底：绝不再把英语词条无脑塞进灵感表
      if (mode === 'corpus' || (mode === 'auto' && isObviousCorpusInput(raw, context))) {
        const inline = extractInlineChineseFromRaw(raw) || '';
        const aiXml =
          '<意图>' + inline + '</意图><模块>✍️ 写译输出</模块><题材>🏛️ 议论/学术正式</题材><优先级>P1-高频话题</优先级><解析>【地道升级】AI 后台解析偶发超时，原文已安全存入语料库，点击右上「AI升级四宫格」即可一键补全完整解析。</解析>';
        return insertCorpusRecord({
          raw: raw || '（待查看附件原图）',
          source: context || '快捷闪记（待点AI升级补全）',
          fileTokens,
          aiXml,
        });
      }
      if (mode === 'reflection') {
        return insertReflectionRecord({
          raw: raw || '图片闪记（待查看附件原图）',
          context,
          fileTokens,
        });
      }
      if (mode === 'daily') {
        return captureToDaily({ raw: raw || '图片闪记（待查看附件原图）', context }).catch(() => {
          // 兜底再兜底：AI 全挂时把原文作为一条日结 doneItem 落库
          return upsertDailyRecord({
            dateKey: todayUtc8Str(),
            headline: '',
            doneItems: [{ id: 'd_' + Date.now(), text: String(raw || '').trim() }],
            sparkNote: '',
            nextRelays: [],
            rawCapture: String(raw || '').trim(),
            mergeMode: true,
          }).then((d) => ({ category: 'daily', item: d, updatedIdeas: [] }));
        });
      }
      return insertIdeaRecord({
        raw: raw || '图片闪记（待查看附件原图）',
        context,
        fileTokens,
        aiData: {
          title: '待分类闪记',
          track: '💻 技术开发',
          critique: 'AI 后台解析暂时失败，原文与图片附件已完整保全，可稍后点击「编辑与纠偏 ➔ AI 重新解析」。',
          mvpAction: '',
        },
      });
    }

    if (request.method === 'POST' && (pathname === '/api/capture' || pathname === '/api/cards')) {
      const body = await request.json();
      const raw = String(body.raw || '').trim();
      const context = String(body.context ?? body.source ?? '').trim();
      const fileTokens = Array.isArray(body.fileTokens) ? body.fileTokens : [];
      const imageDataUrl = String(body.imageDataUrl || '').trim();
      const forceModule = String(body.forceModule || '').trim();
      const mode = pathname === '/api/cards' ? 'corpus' : (body.mode || 'auto');
      if (!raw && !imageDataUrl) {
        return jsonResp(400, { ok: false, message: '请输入文字或上传一张图片' });
      }
      if (!['auto', 'corpus', 'idea', 'reflection', 'daily'].includes(mode)) {
        return jsonResp(400, { ok: false, message: '未知记录类型' });
      }

      const payload = { mode, raw, context, fileTokens, imageDataUrl, forceModule };
      if (body.async && ctx && typeof ctx.waitUntil === 'function') {
        ctx.waitUntil(
          processCapture(payload).catch(() => saveRawFallback(payload).catch(() => {}))
        );
        return jsonResp(202, { ok: true, queued: true, clientId: body.clientId || null });
      }

      const result = await processCapture(payload);
      return jsonResp(200, { ok: true, category: result.category, item: result.item, updatedIdeas: result.updatedIdeas || undefined, card: result.category === 'corpus' ? result.item : undefined });
    }

    // 2.1 POST /api/daily/save — 今日小结工作台完整编辑保存 + 同步生长 Idea 轨迹节点
    if (request.method === 'POST' && pathname === '/api/daily/save') {
      const body = await request.json();
      const targetDate = /^\d{4}-\d{2}-\d{2}$/.test(String(body.dateKey || '').trim()) ? String(body.dateKey).trim() : todayUtc8Str();

      // 若传入 resolvePrevRelay，标记上一日结中对应接力项为已完成
      if (body.resolvePrevRelay && body.resolvePrevRelay.prevDateKey && body.resolvePrevRelay.relayId) {
        const prevKey = 'DAILY-' + String(body.resolvePrevRelay.prevDateKey).trim();
        const prevList = await listAllRecords(TBL_REVIEWS).catch(() => []);
        const prevRec = prevList.find((r) => extractText((r.fields || {})['周期标识']) === prevKey);
        if (prevRec) {
          const prevDaily = normalizeDailyLog(prevRec);
          const prevRelays = Array.isArray(prevDaily.nextRelays) ? prevDaily.nextRelays : [];
          let changed = false;
          const nextRelays = prevRelays.map((r) => {
            if (r && r.id === body.resolvePrevRelay.relayId) {
              changed = true;
              return { ...r, done: true, doneDate: targetDate };
            }
            return r;
          });
          if (changed) {
            const prevFields = {
              '下期追踪锚点': JSON.stringify({ nextRelays }),
              '生成时间': Date.now(),
            };
            await feishuJson(`${tblUrl(TBL_REVIEWS)}/records/${prevRec.record_id || prevRec.id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ fields: prevFields }),
            });
          }
        }
      }

      const doneItems = Array.isArray(body.doneItems) ? body.doneItems : [];
      const nextRelays = Array.isArray(body.nextRelays) ? body.nextRelays : [];

      const savedDaily = await upsertDailyRecord({
        dateKey: targetDate,
        headline: String(body.headline ?? ''),
        doneItems,
        sparkNote: String(body.sparkNote ?? ''),
        nextRelays,
        rawCapture: '',
        mergeMode: false,
      });

      const updatedIdeas = [];
      // 显式传入的 syncIdeaNodes 优先
      const extraNodes = Array.isArray(body.syncIdeaNodes) ? body.syncIdeaNodes : [];
      const byIdea = {};
      for (const n of extraNodes) {
        if (!n || !n.ideaId) continue;
        (byIdea[n.ideaId] = byIdea[n.ideaId] || []).push(n);
      }
      // 自动从带 ideaId 的 doneItems 生成 daily_relay 节点（稳定 ID）
      for (const item of doneItems) {
        if (!item || !item.ideaId) continue;
        const node = {
          id: `daily_${targetDate}_${item.id || 'd_' + Date.now().toString(36)}`,
          kind: 'daily_relay',
          branch: item.nodeKind === 'thought' ? 'mind' : 'action',
          title: item.ideaTitle || '',
          content: String(item.text ?? '').trim(),
          statusTo: '',
          dailyDate: targetDate,
          at: targetDate.slice(5),
          ts: Date.now(),
        };
        (byIdea[item.ideaId] = byIdea[item.ideaId] || []).push(node);
      }
      for (const ideaId of Object.keys(byIdea)) {
        try {
          const updated = await appendNodesToIdea(ideaId, byIdea[ideaId], '');
          updatedIdeas.push(updated);
        } catch (_) {}
      }

      return jsonResp(200, { ok: true, daily: savedDaily, updatedIdeas });
    }

    // 2.2 POST /api/daily/parse — 一段话 AI 拆解填入今日小结
    if (request.method === 'POST' && pathname === '/api/daily/parse') {
      const body = await request.json();
      const raw = String(body.raw || '').trim();
      if (!raw) return jsonResp(400, { ok: false, message: '请输入待拆解的日结原文' });

      const ideasList = (await listAllRecords(TBL_IDEAS).catch(() => []))
        .map(normalizeIdea)
        .map((it) => ({ id: it.id, title: it.title, track: it.track, status: it.status }));

      const parsed = await callDeepSeek(
        PROMPTS.dailyParse,
        `用户今日小结原文：${raw}\n\n用户现有闪念/灵感列表 (id + title)：\n${JSON.stringify(ideasList)}`,
        true
      );

      const validIdeaIds = new Set(ideasList.map((x) => x.id));
      const cleanItems = (arr) =>
        (Array.isArray(arr) ? arr : []).map((x) => {
          if (!x || typeof x !== 'object') return { text: String(x ?? '').trim(), ideaId: '', ideaTitle: '', nodeKind: 'progress' };
          const ideaId = validIdeaIds.has(x.ideaId) ? x.ideaId : '';
          const o = {
            text: String(x.text ?? '').trim(),
            ideaId,
            ideaTitle: ideaId ? String(x.ideaTitle ?? '').trim() : '',
          };
          if (o.nodeKind === undefined && x.nodeKind) o.nodeKind = x.nodeKind;
          return o;
        });
      const out = {
        headline: String(parsed?.headline ?? ''),
        doneItems: cleanItems(parsed?.doneItems),
        sparkNote: String(parsed?.sparkNote ?? ''),
        nextRelays: cleanItems(parsed?.nextRelays),
      };
      return jsonResp(200, { ok: true, parsed: out });
    }

    // 2.3 POST /api/ideas/:id/node — 灵感生长树/延伸轨道节点增删改 + 可选反向同步今日小结
    const ideaNodeMatch = pathname.match(/^\/api\/ideas\/([a-zA-Z0-9_-]+)\/node$/);
    if (request.method === 'POST' && ideaNodeMatch) {
      const ideaId = ideaNodeMatch[1];
      const body = await request.json();
      const action = String(body.action || 'add').trim();
      const node = body.node || {};

      const existingData = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`);
      const existingIdea = normalizeIdea(existingData.record);
      const curHist = Array.isArray(existingIdea.stageHistory) ? existingIdea.stageHistory.slice() : [];
      const statusTo = String(body.statusTo || '').trim();

      let updatedIdea = existingIdea;
      let updatedDaily = null;

      if (action === 'add') {
        const newNode = {
          id: node.id || 'nd_' + Date.now().toString(36),
          kind: node.kind || 'thought',
          branch: node.branch || (['thought', 'pivot'].includes(node.kind) ? 'mind' : 'action'),
          title: String(node.title || '').trim(),
          content: String(node.content || '').trim(),
          statusTo: statusTo || '',
          dailyDate: body.alsoLogDaily ? todayUtc8Str() : (node.dailyDate || ''),
          at: fmtMmDd(Date.now()),
          ts: Date.now(),
        };
        curHist.push(newNode);
        const nf = {
          '状态流转轨迹': JSON.stringify(curHist),
          '最后推进时间': Date.now(),
        };
        if (statusTo && statusTo !== existingIdea.status) {
          nf['推进状态'] = statusTo;
        }
        await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: nf }),
        });
        updatedIdea = normalizeIdea((await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`)).record);

        if (body.alsoLogDaily === true) {
          const isNext = Boolean(node.isNextRelay);
          if (isNext) {
            updatedDaily = await upsertDailyRecord({
              dateKey: todayUtc8Str(),
              headline: '',
              doneItems: [],
              sparkNote: '',
              nextRelays: [{ id: 'r_' + Date.now().toString(36), text: newNode.content, ideaId, ideaTitle: existingIdea.title, done: false, ts: Date.now() }],
              rawCapture: '',
              mergeMode: true,
            });
          } else {
            updatedDaily = await upsertDailyRecord({
              dateKey: todayUtc8Str(),
              headline: '',
              doneItems: [{ id: 'd_' + Date.now().toString(36), text: newNode.content, ideaId, ideaTitle: existingIdea.title, nodeKind: newNode.kind === 'thought' ? 'thought' : 'progress', ts: Date.now() }],
              sparkNote: '',
              nextRelays: [],
              rawCapture: '',
              mergeMode: true,
            });
          }
        }
      } else if (action === 'edit') {
        const targetId = node.id || body.nodeId;
        const idx = curHist.findIndex((n) => n && n.id === targetId);
        if (idx >= 0) {
          const old = curHist[idx];
          const merged = { ...old };
          if (node.title !== undefined) merged.title = String(node.title || '').trim();
          if (node.content !== undefined) merged.content = String(node.content || '').trim();
          if (node.kind !== undefined) merged.kind = node.kind;
          if (node.branch !== undefined) merged.branch = node.branch;
          merged.ts = Date.now();
          curHist[idx] = merged;
        }
        const nf = { '状态流转轨迹': JSON.stringify(curHist), '最后推进时间': Date.now() };
        if (statusTo && statusTo !== existingIdea.status) nf['推进状态'] = statusTo;
        await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: nf }),
        });
        updatedIdea = normalizeIdea((await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`)).record);
      } else if (action === 'delete') {
        const targetId = body.nodeId;
        const nextHist = curHist.filter((n) => !(n && n.id === targetId));
        await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: { '状态流转轨迹': JSON.stringify(nextHist), '最后推进时间': Date.now() } }),
        });
        updatedIdea = normalizeIdea((await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaId}`)).record);
      } else {
        return jsonResp(400, { ok: false, message: '未知节点操作 action（应为 add/edit/delete）' });
      }

      return jsonResp(200, { ok: true, item: updatedIdea, daily: updatedDaily || null });
    }

    // 2.5 GET /api/quota — Real-time AI Balance (multi-provider aware)
    if (request.method === 'GET' && pathname === '/api/quota') {
      if (!aiCfg.apiKey) {
        return jsonResp(200, { ok: false, message: `尚未配置 ${aiCfg.providerLabel} 的 API Key` });
      }

      // Free-tier providers (zhipu / groq / custom free) report available=true directly.
      if (aiCfg.isFreeTier && aiCfg.provider !== 'siliconflow') {
        return jsonResp(200, {
          ok: true,
          available: true,
          isFreeTier: true,
          provider: aiCfg.provider,
          providerLabel: aiCfg.providerLabel,
          textModel: aiCfg.textModel,
          visionModel: aiCfg.visionModel,
          currency: 'CNY',
          totalBalance: '0.00',
        });
      }

      if (aiCfg.provider === 'siliconflow') {
        const balResp = await fetch('https://api.siliconflow.cn/v1/user/info', {
          headers: { Authorization: `Bearer ${aiCfg.apiKey}` },
        });
        if (!balResp.ok) {
          return jsonResp(200, { ok: false, message: `余额查询 HTTP ${balResp.status}` });
        }
        const balData = await balResp.json();
        const totalBalance = String(balData?.data?.totalBalance ?? '0.00');
        return jsonResp(200, {
          ok: true,
          available: true,
          isFreeTier: aiCfg.isFreeTier,
          provider: aiCfg.provider,
          providerLabel: aiCfg.providerLabel,
          textModel: aiCfg.textModel,
          visionModel: aiCfg.visionModel,
          currency: (balData?.data?.currency || 'CNY'),
          totalBalance,
        });
      }

      // deepseek (and custom non-free) — query official balance endpoint
      const balResp = await fetch('https://api.deepseek.com/user/balance', {
        headers: { Authorization: `Bearer ${aiCfg.apiKey}` },
      });
      if (!balResp.ok) {
        return jsonResp(200, { ok: false, message: `余额查询 HTTP ${balResp.status}` });
      }
      const balData = await balResp.json();
      const info = (balData.balance_infos && balData.balance_infos[0]) || {};
      return jsonResp(200, {
        ok: true,
        available: Boolean(balData.is_available),
        provider: 'deepseek',
        providerLabel: aiCfg.providerLabel,
        textModel: aiCfg.textModel,
        visionModel: aiCfg.visionModel,
        isFreeTier: false,
        currency: info.currency || 'CNY',
        totalBalance: info.total_balance || '0.00',
        toppedUpBalance: info.topped_up_balance || '0.00',
        grantedBalance: info.granted_balance || '0.00',
      });
    }

    // 2.6 GET /api/tts — Authentic Neural British (en-GB London RP) / US Speech Stream with Edge Cache
    if (request.method === 'GET' && pathname === '/api/tts') {
      const q = (url.searchParams.get('q') || '').trim().slice(0, 200);
      const tl = url.searchParams.get('tl') === 'en-US' ? 'en-US' : 'en-GB';
      if (!q) return jsonResp(400, { ok: false, message: 'Empty text' });

      const cacheKeyUrl = `https://pb-tts-cache.local/tts?tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(q)}`;
      const edgeCache = typeof caches !== 'undefined' && caches.default ? caches.default : null;
      if (edgeCache) {
        const cached = await edgeCache.match(cacheKeyUrl);
        if (cached) return cached;
      }

      const ttsUpstream = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(q)}`;
      const upResp = await fetch(ttsUpstream, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
          Referer: 'https://translate.google.com/',
        },
      });
      if (!upResp.ok) {
        return jsonResp(502, { ok: false, message: 'Cloud TTS temporarily unavailable' });
      }
      const audioBuf = await upResp.arrayBuffer();
      const outResp = new Response(audioBuf, {
        status: 200,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=604800, immutable',
        },
      });
      if (edgeCache && ctx && typeof ctx.waitUntil === 'function') {
        ctx.waitUntil(edgeCache.put(cacheKeyUrl, outResp.clone()).catch(() => {}));
      }
      return outResp;
    }

    // 3. Single corpus card fetch & Delete
    const singleCorpusMatch = pathname.match(/^\/api\/cards\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'GET' && singleCorpusMatch) {
      const d = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${singleCorpusMatch[1]}`);
      return jsonResp(200, { ok: true, card: normalizeCorpus(d.record) });
    }
    if (request.method === 'DELETE' && singleCorpusMatch) {
      await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${singleCorpusMatch[1]}`, { method: 'DELETE' });
      return jsonResp(200, { ok: true });
    }

    // 3.5 Corpus Card Full Edit OR AI Re-understanding / 4-Quadrant Upgrade
    const editCorpusMatch = pathname.match(/^\/api\/cards\/([a-zA-Z0-9_-]+)\/edit$/);
    if (request.method === 'POST' && editCorpusMatch) {
      const recId = editCorpusMatch[1];
      const body = await request.json();

      // Lightweight metadata-only source shortcut: lossless batch upgrade of historical
      // source-anchor tags without rewriting AI原始返回.
      if (body.sourceOnly === true) {
        const sourceOnly = String(body.source ?? '').trim();
        await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: { '来源锚点': sourceOnly } }),
        });
        const refreshed = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`);
        return jsonResp(200, { ok: true, card: normalizeCorpus(refreshed.record) });
      }

      const raw = String(body.raw || '').trim();
      if (!raw) return jsonResp(400, { ok: false, message: '原始记录不能为空' });
      const source = String(body.source ?? '').trim();

      let aiXml = '';
      const isGrammarTarget =
        Boolean(body.isGrammar) ||
        String(body.module || '').includes('语法') ||
        /语法死穴/.test(String(body.source || ''));
      if (body.reanalyze) {
        const hintLine = body.userHint ? `\n用户补充纠偏说明：${String(body.userHint).trim()}` : '';
        aiXml = await callDeepSeek(
          isGrammarTarget ? PROMPTS.grammar : PROMPTS.corpus,
          `原始记录：${raw}\n来源锚点：${source || '随手记'}${hintLine}`,
          false
        );
      } else {
        const intent = String(body.translation ?? body.intent ?? '').trim();
        const mod = String(body.module || '✍️ 写译输出').trim();
        const gen = String(body.genre || '🏛️ 议论/学术正式').trim();
        const prio = String(body.priority || 'P1-高频话题').trim();
        const sec = body.sections || {};
        let analysisBlocks;
        if (isGrammarTarget) {
          analysisBlocks = [
            `【中文译文】${String(sec.translation ?? sec.chineseTranslation ?? intent).trim()}`,
            `【错误分析】${String(sec.errorAnalysis || '').trim()}`,
            `【语法归纳】${String(sec.grammarRule || '').trim()}`,
            `【例句辨析】${String(sec.sentenceDiff || '').trim()}`,
            `【防坑自检】${String(sec.selfCheck || '').trim()}`,
          ].join('\n');
        } else {
          analysisBlocks = [
            `【中文译文】\n${String(sec.translation ?? intent).trim()}`,
            `【地道升级】\n${String(sec.upgrade || '').trim()}`,
            `【同义替换】\n${String(sec.synonyms || '').trim()}`,
            `【声音记忆】\n${String(sec.sound || '').trim()}`,
            `【易混辨析】\n${String(sec.confusables || '').trim()}`,
            `【考场例句】\n${String(sec.example || '').trim()}`,
          ].join('\n\n');
        }
        aiXml = `<核心词句>${String(body.headword || '').trim()}</核心词句>\n<意图>${intent}</意图>\n<模块>${mod}</模块>\n<题材>${gen}</题材>\n<优先级>${prio}</优先级>\n<解析>${analysisBlocks}</解析>`;
      }

      const fields = {
        '原始记录': raw,
        '来源锚点': source,
        'AI原始返回': aiXml,
      };
      await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      const refreshed = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`);
      const card = normalizeCorpus(refreshed.record);
      // Guarantee immediate reflection even before Feishu async formula settles
      const parsedSections = parseAnalysisSections(parseXmlTag(aiXml, '解析'));
      card.headword = parseXmlTag(aiXml, '核心词句') || card.headword;
      card.intent = parseXmlTag(aiXml, '意图') || card.intent;
      card.sections = parsedSections;
      card.translation = deriveChineseHint(raw, card.intent, parsedSections.translation);
      card.module = parseXmlTag(aiXml, '模块') || card.module;
      card.genre = parseXmlTag(aiXml, '题材') || card.genre;
      card.initPriority = parseXmlTag(aiXml, '优先级') || card.initPriority;
      card.priority = card.relapseCount >= 2 && !card.initPriority.startsWith('P3') ? 'P0-核心必背' : card.initPriority;
      delete card.analysis;
      return jsonResp(200, { ok: true, card });
    }

    // 4. Corpus Review Check-in
    const reviewMatch = pathname.match(/^\/api\/cards\/([a-zA-Z0-9_-]+)\/review$/);
    if (request.method === 'POST' && reviewMatch) {
      const recId = reviewMatch[1];
      const body = await request.json();
      const curLevel = body.level || 'Lv0-新入库';
      const curRelapse = Number(body.relapseCount || 0) || 0;
      const curIdx = Math.max(0, LEVELS.indexOf(curLevel));
      let nextLevel = curLevel;
      let nextRelapse = curRelapse;
      if (body.action === 'forgot') {
        nextLevel = 'Lv0-新入库';
        nextRelapse = curRelapse + 1;
      } else if (body.action === 'fuzzy') {
        nextLevel = LEVELS[Math.max(0, curIdx - 1)];
      } else if (body.action === 'know') {
        nextLevel = LEVELS[Math.min(LEVELS.length - 1, curIdx + 1)];
      } else {
        return jsonResp(400, { ok: false, message: '未知打卡动作' });
      }

      const now = Date.now();
      const putData = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: { '掌握等级': nextLevel, '复发次数': nextRelapse, '上次复习日期': now },
        }),
      });
      const baseCard = normalizeCorpus(putData.record);
      const curPriority = body.priority || baseCard.priority || 'P1-高频话题';
      baseCard.level = nextLevel;
      baseCard.relapseCount = nextRelapse;
      baseCard.lastReview = now;
      baseCard.status = nextLevel === 'Lv5-已内化' ? '🏆 已通关' : '⏳ 冷却中';
      baseCard.priority = nextRelapse >= 2 && !curPriority.startsWith('P3') ? 'P0-核心必背' : curPriority;

      return jsonResp(200, {
        ok: true,
        card: baseCard,
        prev: {
          level: curLevel,
          relapseCount: curRelapse,
          lastReview: body.lastReview ?? null,
          status: body.prevStatus || '🔥 今日待刷',
          priority: curPriority,
        },
      });
    }

    // 5. Corpus Undo
    const restoreMatch = pathname.match(/^\/api\/cards\/([a-zA-Z0-9_-]+)\/restore$/);
    if (request.method === 'POST' && restoreMatch) {
      const recId = restoreMatch[1];
      const body = await request.json();
      const putData = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: {
            '掌握等级': body.level || 'Lv0-新入库',
            '复发次数': Number(body.relapseCount || 0) || 0,
            '上次复习日期': body.lastReview ?? null,
          },
        }),
      });
      const restored = normalizeCorpus(putData.record);
      restored.level = body.level || 'Lv0-新入库';
      restored.relapseCount = Number(body.relapseCount || 0) || 0;
      restored.lastReview = body.lastReview ?? null;
      restored.status = body.status || (body.lastReview ? '⏳ 冷却中' : '🔥 今日待刷');
      if (body.priority) restored.priority = body.priority;
      return jsonResp(200, { ok: true, card: restored });
    }

    // 6. Attach Audio to Corpus Card
    const audioAttachMatch = pathname.match(/^\/api\/cards\/([a-zA-Z0-9_-]+)\/audio$/);
    if (request.method === 'POST' && audioAttachMatch) {
      const recId = audioAttachMatch[1];
      const body = await request.json();
      const existing = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`);
      const prevList = Array.isArray(existing.record?.fields?.['原声切片'])
        ? existing.record.fields['原声切片'].map((a) => ({ file_token: a.file_token }))
        : [];
      prevList.push({ file_token: body.file_token });
      await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { '原声切片': prevList } }),
      });
      const refreshed = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${recId}`);
      return jsonResp(200, { ok: true, card: normalizeCorpus(refreshed.record) });
    }

    // 7. Idea Status / Full Content Edit / AI Re-evaluation & Delete
    const ideaUpdateMatch = pathname.match(/^\/api\/ideas\/([a-zA-Z0-9_-]+)\/update$/);
    if (request.method === 'POST' && ideaUpdateMatch) {
      const recId = ideaUpdateMatch[1];
      const body = await request.json();
      let prevStatus = body.prevStatus;
      let prevHistory = Array.isArray(body.stageHistory) ? body.stageHistory : null;

      if (body.status && (!prevStatus || !prevHistory)) {
        const existingData = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${recId}`);
        const existingIdea = normalizeIdea(existingData.record);
        prevStatus = prevStatus || existingIdea.status;
        prevHistory = prevHistory || existingIdea.stageHistory;
      }

      const now = Date.now();
      const fields = { '最后推进时间': now };
      let nextHist = prevHistory || [];
      if (body.status) {
        fields['推进状态'] = body.status;
        if (body.status !== prevStatus) {
          nextHist = [
            ...nextHist,
            { from: prevStatus || '🌱 刚冒头', to: body.status, at: fmtMmDd(now), ts: now },
          ];
          fields['状态流转轨迹'] = JSON.stringify(nextHist);
        }
      }
      if (body.raw !== undefined) fields['灵感原话'] = String(body.raw).trim();
      if (body.context !== undefined) fields['触发场景'] = String(body.context).trim();
      if (body.title !== undefined) fields['浓缩标题'] = String(body.title).trim().slice(0, 40);
      if (body.track !== undefined) fields['灵感赛道'] = String(body.track).trim();
      if (body.score !== undefined) fields['综合评分'] = Number(body.score) || 0;
      if (body.critique !== undefined) fields['AI毒舌评估'] = String(body.critique);
      if (body.mvpAction !== undefined) fields['48h最小行动'] = String(body.mvpAction);
      if (body.notes !== undefined) fields['后续追加笔记'] = String(body.notes);

      if (body.reanalyze && body.raw) {
        const hint = body.userHint ? `\n用户补充纠偏说明：${String(body.userHint).trim()}` : '';
        const aiData = await callDeepSeek(
          PROMPTS.idea,
          `灵感原话：${String(body.raw).trim()}\n触发场景：${String(body.context || '日常闪念')}${hint}`,
          true
        );
        if (aiData) {
          if (aiData.title) fields['浓缩标题'] = String(aiData.title).slice(0, 40);
          if (aiData.track) fields['灵感赛道'] = aiData.track;
          if (aiData.score != null) fields['综合评分'] = Number(aiData.score) || 7.5;
          if (aiData.critique) fields['AI毒舌评估'] = aiData.critique;
          if (aiData.mvpAction) fields['48h最小行动'] = aiData.mvpAction;
          fields['AI原始返回'] = JSON.stringify(aiData);
        }
      }

      const isFullEdit = Boolean(body.reanalyze || body.raw !== undefined || body.title !== undefined || body.critique !== undefined);
      const putData = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      if (isFullEdit) {
        const full = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${recId}`);
        return jsonResp(200, { ok: true, item: normalizeIdea(full.record) });
      }
      const updated = normalizeIdea(putData.record);
      if (body.status) updated.status = body.status;
      if (body.notes !== undefined) updated.notes = String(body.notes);
      updated.updatedAt = now;
      updated.stageHistory = nextHist;
      return jsonResp(200, { ok: true, item: updated });
    }

    const ideaDelMatch = pathname.match(/^\/api\/ideas\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'DELETE' && ideaDelMatch) {
      await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaDelMatch[1]}`, { method: 'DELETE' });
      return jsonResp(200, { ok: true });
    }

    // 8. Reflection Star / Full Content Edit / AI Re-reflection & Delete
    const refUpdateMatch = pathname.match(/^\/api\/reflections\/([a-zA-Z0-9_-]+)\/update$/);
    if (request.method === 'POST' && refUpdateMatch) {
      const recId = refUpdateMatch[1];
      const body = await request.json();
      const fields = {};
      if (body.starred !== undefined) fields['收藏星标'] = Boolean(body.starred);
      if (body.raw !== undefined) fields['当下感悟'] = String(body.raw).trim();
      if (body.context !== undefined) fields['当时心境'] = String(body.context).trim();
      if (body.thesis !== undefined) fields['核心命题'] = String(body.thesis).trim().slice(0, 50);
      if (body.dimension !== undefined) fields['感悟维度'] = String(body.dimension).trim();
      if (body.insight !== undefined) fields['AI镜像洞察'] = String(body.insight);
      if (body.anchor !== undefined) fields['破局微习惯'] = String(body.anchor);

      if (body.reanalyze && body.raw) {
        const hint = body.userHint ? `\n用户补充纠偏说明：${String(body.userHint).trim()}` : '';
        const aiData = await callDeepSeek(
          PROMPTS.reflection,
          `当下感悟：${String(body.raw).trim()}\n当时心境：${String(body.context || '日常感悟')}${hint}`,
          true
        );
        if (aiData) {
          if (aiData.thesis) fields['核心命题'] = String(aiData.thesis).slice(0, 50);
          if (aiData.dimension) fields['感悟维度'] = aiData.dimension;
          if (aiData.insight) fields['AI镜像洞察'] = aiData.insight;
          if (aiData.anchor) fields['破局微习惯'] = aiData.anchor;
          fields['AI原始返回'] = JSON.stringify(aiData);
        }
      }

      const isFullEdit = Boolean(body.reanalyze || body.raw !== undefined || body.thesis !== undefined || body.insight !== undefined);
      const putData = await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      if (isFullEdit) {
        const full = await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${recId}`);
        return jsonResp(200, { ok: true, item: normalizeReflection(full.record) });
      }
      const updated = normalizeReflection(putData.record);
      if (body.starred !== undefined) updated.starred = Boolean(body.starred);
      return jsonResp(200, { ok: true, item: updated });
    }

    const refDelMatch = pathname.match(/^\/api\/reflections\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'DELETE' && refDelMatch) {
      await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${refDelMatch[1]}`, { method: 'DELETE' });
      return jsonResp(200, { ok: true });
    }

    // 8.5 POST /api/reclassify — 跨板块迁移并重析（语料/灵感/随想三大板块一键纠偏）
    if (request.method === 'POST' && pathname === '/api/reclassify') {
      const body = await request.json();
      const fromCategory = String(body.fromCategory || '').trim();
      const targetCategory = String(body.targetCategory || '').trim();
      const id = String(body.id || '').trim();
      const CATS = ['corpus', 'idea', 'reflection'];
      if (!CATS.includes(fromCategory) || !CATS.includes(targetCategory)) {
        return jsonResp(400, { ok: false, message: 'fromCategory/targetCategory 必须为 corpus/idea/reflection 之一' });
      }
      if (fromCategory === targetCategory) {
        return jsonResp(400, { ok: false, message: '源板块与目标板块不能相同' });
      }
      if (!id) return jsonResp(400, { ok: false, message: '缺少源记录 id' });

      // 三者映射：表 ID、附件字段、原始记录字段、来源/语境字段
      const TBL_OF = { corpus: TBL_CORPUS, idea: TBL_IDEAS, reflection: TBL_REFLECTIONS };
      const ATT_FIELD = { corpus: '原声切片', idea: '语音备忘', reflection: '语音独白' };
      const RAW_FIELD = { corpus: '原始记录', idea: '灵感原话', reflection: '当下感悟' };
      const CTX_FIELD = { corpus: '来源锚点', idea: '触发场景', reflection: '当时心境' };

      const srcTbl = TBL_OF[fromCategory];
      const existing = await feishuJson(`${tblUrl(srcTbl)}/records/${id}`);
      const srcFields = existing.record?.fields || {};

      // 提取附件 fileTokens（判断 hasImage）
      const rawAtt = srcFields[ATT_FIELD[fromCategory]];
      let fileTokens = [];
      let hasImage = false;
      if (Array.isArray(rawAtt)) {
        fileTokens = rawAtt
          .filter((a) => a && a.file_token)
          .map((a) => {
            const name = a.name || '';
            const type = a.type || '';
            const isImg = /^image\//i.test(type) || /\.(png|jpe?g|webp|gif|heic|bmp|svg)$/i.test(name);
            if (isImg) hasImage = true;
            return { file_token: a.file_token, name, type };
          });
      }

      const raw = (() => {
        const v = extractText(body.raw);
        if (v) return v;
        return extractText(srcFields[RAW_FIELD[fromCategory]]);
      })();
      const context = (() => {
        const v = extractText(body.context);
        if (v) return v;
        return extractText(srcFields[CTX_FIELD[fromCategory]]);
      })();
      const userHint = String(body.userHint || '').trim();

      let item;
      if (targetCategory === 'corpus') {
        const isGrammar = /语法死穴|主谓一致|三单|虚拟语气|倒装|非谓语|独立主格|过去式|过去分词|部分倒装|裸不定式/.test(userHint + ' ' + raw);
        const hintLine = userHint ? `\n用户补充纠偏说明：${userHint}` : '';
        let aiXml = '';
        try {
          aiXml = (await callDeepSeek(
            isGrammar ? PROMPTS.grammar : PROMPTS.corpus,
            `原始记录：${raw}\n来源锚点：${context || '跨板块迁移'}${hintLine}`,
            false
          )) || '';
        } catch (_) {}
        item = await insertCorpusRecord({ raw, source: context, fileTokens, aiXml, hasImage });
      } else if (targetCategory === 'idea') {
        const hintLine = userHint ? `\n用户补充纠偏说明：${userHint}` : '';
        const aiData = await callDeepSeek(
          PROMPTS.idea,
          `灵感原话：${raw}\n触发场景：${context || '跨板块迁移'}${hintLine}`,
          true
        ).catch(() => null);
        item = await insertIdeaRecord({ raw, context, fileTokens, aiData, hasImage });
      } else if (targetCategory === 'reflection') {
        const hintLine = userHint ? `\n用户补充纠偏说明：${userHint}` : '';
        const aiData = await callDeepSeek(
          PROMPTS.reflection,
          `当下感悟：${raw}\n当时心境：${context || '跨板块迁移'}${hintLine}`,
          true
        ).catch(() => null);
        item = await insertReflectionRecord({ raw, context, fileTokens, aiData, hasImage });
      }

      // 确认目标表新记录创建成功后，再删除源表旧记录
      await feishuJson(`${tblUrl(srcTbl)}/records/${id}`, { method: 'DELETE' });

      return jsonResp(200, {
        ok: true,
        migrated: true,
        fromCategory,
        targetCategory,
        deletedId: id,
        item,
      });
    }

    // 9. PERIODIC MULTI-DIMENSIONAL REVIEW ENGINE (Monthly / Quarterly / Yearly)
    if (request.method === 'POST' && pathname === '/api/reviews/generate') {
      if (!TBL_REVIEWS) {
        return jsonResp(400, { ok: false, message: '尚未配置 TABLE_ID_REVIEWS，请先运行 npm run init-feishu' });
      }
      const body = await request.json();
      const win = resolvePeriodWindow(body.periodType || 'monthly', body.periodKey || '');

      const [rawCorpus, rawIdeas, rawReflections, rawReviews] = await Promise.all([
        listAllRecords(TBL_CORPUS),
        listAllRecords(TBL_IDEAS).catch(() => []),
        listAllRecords(TBL_REFLECTIONS).catch(() => []),
        listAllRecords(TBL_REVIEWS).catch(() => []),
      ]);

      const allCorpus = rawCorpus.map(normalizeCorpus).filter((x) => x.raw.length > 0);
      const allIdeas = rawIdeas.map(normalizeIdea).filter((x) => x.raw.length > 0);
      const allReflections = rawReflections.map(normalizeReflection).filter((x) => x.raw.length > 0);
      // 仅统计周期复盘记录，剔除 DAILY-* 日结，避免其干扰月度/季度/年度基线查找
      const allReviews = rawReviews.filter((r) => !isDailyReviewRecord(r)).map(normalizeReview);
      // 提取落在当前周期窗口内的所有日结记录
      const dailyLogs = rawReviews
        .filter(isDailyReviewRecord)
        .map(normalizeDailyLog)
        .filter((d) => d.dateKey.length > 0);

      const inWin = (ts) => Number(ts) >= win.startMs && Number(ts) <= win.endMs;

      const periodReflections = allReflections
        .filter((r) => inWin(r.createdAt))
        .sort((a, b) => a.createdAt - b.createdAt);

      const periodIdeas = allIdeas
        .filter((it) => inWin(it.createdAt) || inWin(it.updatedAt))
        .sort((a, b) => a.createdAt - b.createdAt);

      const periodCorpusNew = allCorpus.filter((c) => inWin(c.createdAt)).length;
      const periodCorpusReviewed = allCorpus.filter((c) => c.lastReview && inWin(c.lastReview)).length;

      if (periodReflections.length === 0 && periodIdeas.length === 0) {
        return jsonResp(400, {
          ok: false,
          message: `${win.periodKey}（${win.startStr} ~ ${win.endStr}）暂无随想或灵感记录，先记录几条再来生成复盘吧！`,
        });
      }

      const prevReview = allReviews.find((r) => r.periodKey === win.prevPeriodKey) || null;
      const existingSamePeriod = allReviews.find((r) => r.periodKey === win.periodKey) || null;

      // Deterministic Pre-Aggregation
      const countDim = (kw) => periodReflections.filter((r) => r.dimension.includes(kw)).length;
      const newIdeasCount = periodIdeas.filter((it) => inWin(it.createdAt)).length;
      const stageValidating = periodIdeas.filter((it) => it.status.includes('验证中')).length;
      const stageExecuting = periodIdeas.filter((it) => it.status.includes('实操推进')).length;
      const stageShipped = periodIdeas.filter((it) => it.status.includes('已落地')).length;
      const stageFrozen = periodIdeas.filter((it) => it.status.includes('冷冻')).length;
      const progressedCount = stageValidating + stageExecuting + stageShipped;
      const nonFrozenTotal = Math.max(1, periodIdeas.length - stageFrozen);
      const executionRate = periodIdeas.length > 0 ? Math.round((progressedCount / nonFrozenTotal) * 100) : 0;
      const stalledCount = allIdeas.filter(
        (it) => it.status.includes('刚冒头') && Date.now() - it.createdAt > 14 * 86400 * 1000
      ).length;

      const prevRefCnt = prevReview?.metrics?.reflection_count ?? null;
      const prevExecRate = prevReview?.executionRate ?? null;

      const metrics = {
        reflection_count: periodReflections.length,
        reflection_delta: prevRefCnt != null ? periodReflections.length - prevRefCnt : 0,
        starred_count: periodReflections.filter((r) => r.starred).length,
        dim_interpersonal: countDim('人际'),
        dim_emotion: countDim('情感'),
        dim_self: countDim('觉察'),
        dim_model: countDim('认知'),
        dim_vent: countDim('树洞'),
        ideas_active_total: periodIdeas.length,
        ideas_new: newIdeasCount,
        ideas_progressed: progressedCount,
        stage_validating: stageValidating,
        stage_executing: stageExecuting,
        stage_shipped: stageShipped,
        stage_frozen: stageFrozen,
        ideas_stalled_14d: stalledCount,
        execution_rate: executionRate,
        execution_rate_delta: prevExecRate != null ? executionRate - prevExecRate : 0,
        corpus_new: periodCorpusNew,
        corpus_reviewed: periodCorpusReviewed,
      };

      // Assemble Dual-Window Context Payload
      const refLines = periodReflections
        .slice(0, 80)
        .map(
          (r) =>
            `- [${fmtMmDd(r.createdAt)}] (维度:${r.dimension}${r.context ? ' | 场景:' + r.context : ''}${r.starred ? ' | ⭐星标信条' : ''})\n  原话：${r.raw}\n  当时命题与口诀：${r.thesis} -> ${r.anchor}`
        )
        .join('\n');

      const ideaLines = periodIdeas
        .slice(0, 50)
        .map((it) => {
          const firstStage = it.stageHistory?.[0]?.to || '🌱 刚冒头';
          return `- [${fmtMmDd(it.createdAt)}] 《${it.title}》 (赛道:${it.track} | 初评:${it.score}分 | 阶段流转:${firstStage} ➔ ${it.status})\n  原话：${it.raw}\n  进展笔记：${it.notes || '暂无推进笔记'}`;
        })
        .join('\n');

      const dailyLines = dailyLogs
        .filter((d) => d.dateKey >= win.startStr && d.dateKey <= win.endStr)
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
        .map((d) => {
          const done = (Array.isArray(d.doneItems) ? d.doneItems : []).map((x) => x?.text || '').filter(Boolean).join('；');
          const relay = (Array.isArray(d.nextRelays) ? d.nextRelays : []).map((x) => x?.text || '').filter(Boolean).join('；');
          const parts = [`[${d.dateKey.slice(5)}] ${d.headline || '当日小结'}`];
          if (done) parts.push(`完成：${done}`);
          if (d.sparkNote) parts.push(`卡点/收获：${d.sparkNote}`);
          if (relay) parts.push(`明日接力：${relay}`);
          return parts.join('\n  ');
        })
        .join('\n');

      const userPayload = `【复盘任务元数据】
- 当前复盘周期：${win.periodKey}（粒度：${win.periodTypeCn}，${win.startStr} 至 ${win.endStr}）
- 对照基线周期：${prevReview ? prevReview.periodKey : '无上期存档（首次基线建档，请重点对比本期内的旧惯性与新突破）'}

【一、 代码实算硬指标与环比变化】
- 随想复盘记录：本期 ${metrics.reflection_count} 条（较上期变化: ${metrics.reflection_delta >= 0 ? '+' : ''}${metrics.reflection_delta}）
  - 维度分布：人际博弈 ${metrics.dim_interpersonal} | 情感关系 ${metrics.dim_emotion} | 自我觉察 ${metrics.dim_self} | 认知模型 ${metrics.dim_model} | 情绪树洞 ${metrics.dim_vent}
  - 星标核心信条：${metrics.starred_count} 条
- 商业与技术 Idea 漏斗：
  - 本期涉及项目 ${metrics.ideas_active_total} 个（新捕捉 ${metrics.ideas_new} 个）
  - 实质推进项目 ${metrics.ideas_progressed} 个（验证中 ${metrics.stage_validating} | 实操推进 ${metrics.stage_executing} | 已落地 ${metrics.stage_shipped} | 冷冻止损 ${metrics.stage_frozen}）
  - 超过14天未推进的吃灰点子：${metrics.ideas_stalled_14d} 个
  - 真实执行转化率：${metrics.execution_rate}%（较上期变化: ${metrics.execution_rate_delta >= 0 ? '+' : ''}${metrics.execution_rate_delta}%）
- 英语学习侧面动态：本期新增语料 ${metrics.corpus_new} 条，完成复习打卡 ${metrics.corpus_reviewed} 张。

【二、 上一周期遗留卡点与承诺 Flag】
${prevReview?.carryover ? JSON.stringify(prevReview.carryover, null, 2) : '无上期遗留快照。'}

【三、 本期「随想与人生复盘馆」原始记录明细】
${refLines || '（本期暂无随想记录）'}

【四、 本期「技术与搞钱灵感库」记录与推进明细】
${ideaLines || '（本期暂无灵感记录）'}

【五、 本期「今日小结与断点接力」每日真实轨迹】
${dailyLines || '（本期暂无今日小结记录）'}`;

      const report = await callDeepSeek(PROMPTS.periodicReview, userPayload, true);

      const cogScore = Number(report?.cognitive_growth?.score || 8.0);
      const resScore = Number(report?.psychological_state?.resilience_score || 8.0);
      if (report?.cognitive_growth) {
        report.cognitive_growth.score_delta = prevReview
          ? Number((cogScore - prevReview.cognitiveScore).toFixed(1))
          : 0;
      }
      if (report?.psychological_state) {
        report.psychological_state.score_delta = prevReview
          ? Number((resScore - prevReview.resilienceScore).toFixed(1))
          : 0;
      }

      const fields = {
        '周期标识': win.periodKey,
        '周期维度': win.periodType,
        '起始日期': win.startStr,
        '结束日期': win.endStr,
        '对照基线周期': prevReview ? prevReview.periodKey : '',
        '阶段进化定调': report?.executive_summary?.headline || `${win.periodKey} 进化复盘`,
        '认知破局分': cogScore,
        '心理韧性分': resScore,
        '搞钱执行转化率': executionRate,
        '硬指标统计快照': JSON.stringify(metrics),
        '完整复盘结构化数据': JSON.stringify(report),
        '下期追踪锚点': JSON.stringify(report?.next_period_carryover || {}),
      };

      let savedRecord;
      if (existingSamePeriod) {
        await feishuJson(`${tblUrl(TBL_REVIEWS)}/records/${existingSamePeriod.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields }),
        });
        const refreshed = await feishuJson(`${tblUrl(TBL_REVIEWS)}/records/${existingSamePeriod.id}`);
        savedRecord = normalizeReview(refreshed.record);
      } else {
        const created = await feishuJson(`${tblUrl(TBL_REVIEWS)}/records`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields }),
        });
        savedRecord = normalizeReview(created.record);
      }

      return jsonResp(200, { ok: true, review: savedRecord });
    }

    const revPostscriptMatch = pathname.match(/^\/api\/reviews\/([a-zA-Z0-9_-]+)\/postscript$/);
    if (request.method === 'POST' && revPostscriptMatch) {
      const recId = revPostscriptMatch[1];
      const body = await request.json();
      await feishuJson(`${tblUrl(TBL_REVIEWS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { '我的当期手记批注': String(body.postscript || '') } }),
      });
      const refreshed = await feishuJson(`${tblUrl(TBL_REVIEWS)}/records/${recId}`);
      return jsonResp(200, { ok: true, review: normalizeReview(refreshed.record) });
    }

    // 10. Bulk Import (Extract & Batch)
    if (request.method === 'POST' && pathname === '/api/import/extract') {
      const body = await request.json();
      const text = String(body.text || '').trim();
      if (!text) return jsonResp(400, { ok: false, message: '请先粘贴笔记文本' });
      const parsed = await callDeepSeek(PROMPTS.extractCorpus, text.slice(0, 16000), true);
      return jsonResp(200, { ok: true, items: Array.isArray(parsed?.items) ? parsed.items : [] });
    }

    if (request.method === 'POST' && pathname === '/api/import/batch') {
      const body = await request.json();
      const rawItems = Array.isArray(body.items) ? body.items.slice(0, 8) : [];
      if (!rawItems.length) return jsonResp(400, { ok: false, message: '导入列表为空' });

      const prepared = await Promise.all(
        rawItems.map(async (it) => {
          const raw = String(it.raw || '').trim();
          const source = String(it.source || '').trim() || '历史笔记批量导入';
          let aiXml = '';
          if (aiCfg.apiKey && raw) {
            try {
              aiXml = (await callDeepSeek(PROMPTS.corpus, `原始记录：${raw}\n来源锚点：${source}`, false)) || '';
            } catch (_) {}
          }
          const fields = {
            '原始记录': raw,
            '来源锚点': source,
            '掌握等级': 'Lv0-新入库',
            '复发次数': 0,
          };
          if (aiXml) fields['AI原始返回'] = aiXml;
          return { fields };
        })
      );

      const batchData = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/batch_create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ records: prepared }),
      });
      const createdCards = (batchData.records || []).map(normalizeCorpus);
      return jsonResp(200, { ok: true, createdCount: createdCards.length, cards: createdCards });
    }

    // 11. Media Upload & Download
    if (request.method === 'POST' && pathname === '/api/upload') {
      const ab = await request.arrayBuffer();
      if (!ab.byteLength) return jsonResp(400, { ok: false, message: '音频内容为空' });
      const rawName = decodeURIComponent(request.headers.get('x-file-name') || `clip_${Date.now()}.webm`);
      const mime = request.headers.get('content-type') || 'audio/webm';
      const fd = new FormData();
      fd.append('file_name', rawName);
      fd.append('parent_type', 'bitable_file');
      fd.append('parent_node', APP_TOKEN);
      fd.append('size', String(ab.byteLength));
      fd.append('file', new Blob([ab], { type: mime }), rawName);

      const up = await fetch(`${FEISHU_HOST}/open-apis/drive/v1/medias/upload_all`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${TOKEN}` },
        body: fd,
      }).then((r) => r.json());
      if (up.code !== 0) throw new Error(up.msg || '音频上传飞书失败');
      return jsonResp(200, {
        ok: true,
        file_token: up.data.file_token,
        url: `/api/media/${encodeURIComponent(up.data.file_token)}`,
      });
    }

    const mediaMatch = pathname.match(/^\/api\/media\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'GET' && mediaMatch) {
      const upstreamHeaders = { Authorization: `Bearer ${TOKEN}` };
      const range = request.headers.get('range');
      if (range) upstreamHeaders.Range = range;
      const dl = await fetch(
        `${FEISHU_HOST}/open-apis/drive/v1/medias/${encodeURIComponent(mediaMatch[1])}/download`,
        { headers: upstreamHeaders }
      );
      return new Response(dl.body, {
        status: dl.status,
        headers: {
          'Content-Type': dl.headers.get('content-type') || 'audio/mpeg',
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'private, max-age=86400',
        },
      });
    }

    return jsonResp(404, { ok: false, message: 'API route not found' });
  } catch (err) {
    return jsonResp(500, { ok: false, message: err.message || 'Server internal error' });
  }
}
