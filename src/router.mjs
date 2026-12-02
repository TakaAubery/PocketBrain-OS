/**
 * PocketBrain-OS · Unified Serverless & Node API Router (v2.0 · 4-Space Edition)
 * Zero external dependencies · 100% environment-variable driven (no hardcoded secrets)
 */

const FEISHU_HOST = 'https://base-api.feishu.cn';
const LEVELS = ['Lv0-新入库', 'Lv1-隔天', 'Lv2-4天', 'Lv3-7天', 'Lv4-15天', 'Lv5-已内化'];

export const PROMPTS = {
  corpus: `你是精通大学英语六级(CET-6)与雅思(IELTS)的母语级语料与语音教练。请严格按以下5对XML标签格式输出，绝不输出任何标签外的多余文字：
<意图>15字以内的中文表达意图或听力盲区提示，不出现英文答案</意图>
<模块>从以下4项中严格选1项原样输出：✍️ 写译输出、🎧 听力声音记忆、🔧 语法句式纠错、💬 口语日常表达</模块>
<题材>从以下4项中严格选1项原样输出：🏛️ 议论/学术正式、📰 新闻/讲座科普、☕ 校园/生活社交、🏮 中国文化/专有词</题材>
<优先级>从以下4项中严格选1项原样输出：P0-核心必背、P1-高频话题、P2-听读识义、P3-生活储蓄（判别标准：六级/雅思通用议论文骨架句式、高频动词词伙、语法错题为P0；传统文化翻译与核心话题词块、听力高频短语为P1；学科专有名词与冷门认知词为P2；纯生活美剧俚语为P3）</优先级>
<解析>【地道升级】判断原句是否地道/有无语法错误，给出1~2个高分地道词块(Chunk)
【语域边界】标明适合六级写译/雅思Task2书面，还是日常口语/仅听读识义
【声音记忆】拆解真实语流中的连读、弱读、失爆或吞音拟音（尤其是听力来源或口语短语，指出为何易听糊）
【考场例句】造1个贴合六级或雅思真题语境的地道例句并附中文翻译</解析>`,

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

  autoRouter: `你是个人全维知识库(PocketBrain-OS)的总控路由大脑。请先判断用户输入属于以下哪一类：
1. "corpus"：英语单词、短语、英语句子、中译英表达询问、听力连读或语法纠错；
2. "idea"：软件/脚本/工具开发点子、AI应用构想、商业变现/副业赚钱思路、效率工作流改造；
3. "reflection"：人际交往体会、情感关系困惑、自我反思、情绪倾诉、心态觉察或读书人生感悟。

请严格输出 JSON 对象，包含 "category" 字段及对应类别的完整分析字段：
- 若 category 为 "corpus"，必须包含：
  "intent"(15字内中文意图，不含英文答案), "module"("✍️ 写译输出"|"🎧 听力声音记忆"|"🔧 语法句式纠错"|"💬 口语日常表达"), "genre"("🏛️ 议论/学术正式"|"📰 新闻/讲座科普"|"☕ 校园/生活社交"|"🏮 中国文化/专有词"), "priority"("P0-核心必背"|"P1-高频话题"|"P2-听读识义"|"P3-生活储蓄"), "analysis"("【地道升级】...\\n【语域边界】...\\n【声音记忆】...\\n【考场例句】...")
- 若 category 为 "idea"，必须包含：
  "title"(12字内标题), "track"("💻 技术开发"|"💰 搞钱副业"|"🤖 AI与自动化"|"📦 效率产品"), "score"(1~10之间数字如8.4), "critique"("【核心亮点】...\\n【风险预警】..."), "mvpAction"(48h内2小时可完成的最小验证动作)
- 若 category 为 "reflection"，必须包含：
  "thesis"(15字内核心命题), "dimension"("🤝 人际与博弈"|"❤️ 情感与关系"|"🧘 自我觉察"|"📈 认知模型"|"🌿 情绪树洞"), "insight"(客观深刻的心理机制与认知盲区剖析，不灌鸡汤), "anchor"(下次遇到同类场景的一句清醒口诀或微习惯)`,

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
  const sections = { upgrade: '', register: '', sound: '', example: '' };
  if (!text) return sections;
  const grab = (label) => {
    const re = new RegExp(`【${label}】([\\s\\S]*?)(?=【(?:地道升级|语域边界|声音记忆|考场例句)】|$)`);
    const m = text.match(re);
    return m ? m[1].trim() : '';
  };
  sections.upgrade = grab('地道升级');
  sections.register = grab('语域边界');
  sections.sound = grab('声音记忆');
  sections.example = grab('考场例句');
  return sections;
}

function mapAttachments(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((a) => a && a.file_token)
    .map((a) => ({
      file_token: a.file_token,
      name: a.name || 'audio.webm',
      size: a.size || 0,
      type: a.type || 'audio/mpeg',
      url: `/api/media/${encodeURIComponent(a.file_token)}`,
    }));
}

export function normalizeCorpus(item) {
  const f = item.fields || {};
  const raw = extractText(f['原始记录']);
  const aiRaw = extractText(f['AI原始返回']);
  const analysis = extractText(f['地道表达与纠错解析']) || parseXmlTag(aiRaw, '解析');
  const initPrio = extractText(f['初始优先级']) || parseXmlTag(aiRaw, '优先级');
  const relapseCount = Number(f['复发次数'] || 0) || 0;
  const computedPrio =
    relapseCount >= 2 && !(initPrio || '').startsWith('P3')
      ? 'P0-核心必背'
      : initPrio || 'P1-高频话题';

  return {
    id: item.record_id || item.id,
    kind: 'corpus',
    raw,
    source: extractText(f['来源锚点']),
    createdAt: Number(f['记录日期']) || Date.now(),
    intent: extractText(f['触发意图']) || parseXmlTag(aiRaw, '意图'),
    analysis,
    sections: parseAnalysisSections(analysis),
    module: extractText(f['核心模块']) || parseXmlTag(aiRaw, '模块'),
    genre: extractText(f['题材与语域']) || parseXmlTag(aiRaw, '题材'),
    initPriority: initPrio,
    priority: extractText(f['动态优先级']) || computedPrio,
    relapseCount,
    level: extractText(f['掌握等级']) || 'Lv0-新入库',
    lastReview: f['上次复习日期'] || null,
    status: extractText(f['今日状态']) || '🔥 今日待刷',
    aiReady: Boolean(aiRaw || analysis),
    audios: mapAttachments(f['原声切片']),
  };
}

export function normalizeIdea(item) {
  const f = item.fields || {};
  const createdAt = Number(f['记录时间']) || Date.now();
  const updatedAt = Number(f['最后推进时间']) || createdAt;
  const stageHistory = safeJsonParse(extractText(f['状态流转轨迹']), []);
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
    audios: mapAttachments(f['语音备忘']),
  };
}

export function normalizeReflection(item) {
  const f = item.fields || {};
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
    audios: mapAttachments(f['语音独白']),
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

export async function handleApiRequest(request, env) {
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

    async function callDeepSeek(systemPrompt, userContent, jsonMode = false) {
      if (!DEEPSEEK_API_KEY) throw new Error('尚未配置 DEEPSEEK_API_KEY');
      const payload = {
        model: 'deepseek-chat',
        temperature: jsonMode ? 0.25 : 0.3,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent },
        ],
      };
      if (jsonMode) payload.response_format = { type: 'json_object' };
      const resp = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) throw new Error(`DeepSeek HTTP ${resp.status}`);
      const data = await resp.json();
      const content = (data.choices?.[0]?.message?.content || '').trim();
      return jsonMode ? JSON.parse(content || '{}') : content;
    }

    async function insertCorpusRecord({ raw, source, fileTokens, aiXml, parsedObj }) {
      let xml = aiXml || '';
      if (!xml && parsedObj) {
        xml = `<意图>${parsedObj.intent || ''}</意图>\n<模块>${parsedObj.module || '✍️ 写译输出'}</模块>\n<题材>${parsedObj.genre || '🏛️ 议论/学术正式'}</题材>\n<优先级>${parsedObj.priority || 'P1-高频话题'}</优先级>\n<解析>${parsedObj.analysis || ''}</解析>`;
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
      return normalizeCorpus(d.record);
    }

    async function insertIdeaRecord({ raw, context, fileTokens, aiData }) {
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
      return normalizeIdea(d.record);
    }

    async function insertReflectionRecord({ raw, context, fileTokens, aiData }) {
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
      return normalizeReflection(d.record);
    }

    // ================= ROUTES =================

    // 1. GET /api/bootstrap — load all 4 spaces in parallel
    if (request.method === 'GET' && pathname === '/api/bootstrap') {
      const [rawCorpus, rawIdeas, rawReflections, rawReviews] = await Promise.all([
        listAllRecords(TBL_CORPUS),
        listAllRecords(TBL_IDEAS).catch(() => []),
        listAllRecords(TBL_REFLECTIONS).catch(() => []),
        listAllRecords(TBL_REVIEWS).catch(() => []),
      ]);
      return jsonResp(200, {
        ok: true,
        corpus: rawCorpus.map(normalizeCorpus).filter((x) => x.raw.length > 0),
        ideas: rawIdeas.map(normalizeIdea).filter((x) => x.raw.length > 0),
        reflections: rawReflections.map(normalizeReflection).filter((x) => x.raw.length > 0),
        reviews: rawReviews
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

    // 2. POST /api/capture — Unified Quick Capture
    if (request.method === 'POST' && (pathname === '/api/capture' || pathname === '/api/cards')) {
      const body = await request.json();
      const raw = String(body.raw || '').trim();
      const context = String(body.context ?? body.source ?? '').trim();
      const fileTokens = Array.isArray(body.fileTokens) ? body.fileTokens : [];
      const mode = pathname === '/api/cards' ? 'corpus' : (body.mode || 'auto');

      if (!raw) return jsonResp(400, { ok: false, message: '请输入要记录的内容' });

      if (mode === 'auto') {
        const routed = await callDeepSeek(
          PROMPTS.autoRouter,
          `记录内容：${raw}\n补充背景/场景：${context || '无'}`,
          true
        );
        const detected = routed?.category || 'idea';
        if (detected === 'corpus') {
          const item = await insertCorpusRecord({ raw, source: context || '快捷智能录入', fileTokens, parsedObj: routed });
          return jsonResp(200, { ok: true, category: 'corpus', item, card: item });
        }
        if (detected === 'reflection') {
          const item = await insertReflectionRecord({ raw, context, fileTokens, aiData: routed });
          return jsonResp(200, { ok: true, category: 'reflection', item });
        }
        const item = await insertIdeaRecord({ raw, context, fileTokens, aiData: routed });
        return jsonResp(200, { ok: true, category: 'idea', item });
      }

      if (mode === 'corpus') {
        let aiXml = '';
        try {
          aiXml = (await callDeepSeek(PROMPTS.corpus, `原始记录：${raw}\n来源锚点：${context || '随手记'}`, false)) || '';
        } catch (_) {}
        const item = await insertCorpusRecord({ raw, source: context, fileTokens, aiXml });
        return jsonResp(200, { ok: true, category: 'corpus', item, card: item });
      }

      if (mode === 'idea') {
        const aiData = await callDeepSeek(PROMPTS.idea, `灵感原话：${raw}\n触发场景：${context || '日常闪念'}`, true).catch(() => null);
        const item = await insertIdeaRecord({ raw, context, fileTokens, aiData });
        return jsonResp(200, { ok: true, category: 'idea', item });
      }

      if (mode === 'reflection') {
        const aiData = await callDeepSeek(PROMPTS.reflection, `当下感悟：${raw}\n当时心境：${context || '日常感悟'}`, true).catch(() => null);
        const item = await insertReflectionRecord({ raw, context, fileTokens, aiData });
        return jsonResp(200, { ok: true, category: 'reflection', item });
      }

      return jsonResp(400, { ok: false, message: '未知记录类型' });
    }

    // 3. Single corpus card fetch
    const singleCorpusMatch = pathname.match(/^\/api\/cards\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'GET' && singleCorpusMatch) {
      const d = await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${singleCorpusMatch[1]}`);
      return jsonResp(200, { ok: true, card: normalizeCorpus(d.record) });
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

    // 7. Idea Status / Notes Update (with Stage Transition Audit Trail! Single-roundtrip fast path) & Delete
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
      if (body.notes !== undefined) fields['后续追加笔记'] = String(body.notes);

      const putData = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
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

    // 8. Reflection Star Update (Single-roundtrip fast path) & Delete
    const refUpdateMatch = pathname.match(/^\/api\/reflections\/([a-zA-Z0-9_-]+)\/update$/);
    if (request.method === 'POST' && refUpdateMatch) {
      const recId = refUpdateMatch[1];
      const body = await request.json();
      const fields = {};
      if (body.starred !== undefined) fields['收藏星标'] = Boolean(body.starred);
      const putData = await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      const updated = normalizeReflection(putData.record);
      if (body.starred !== undefined) updated.starred = Boolean(body.starred);
      return jsonResp(200, { ok: true, item: updated });
    }

    const refDelMatch = pathname.match(/^\/api\/reflections\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'DELETE' && refDelMatch) {
      await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${refDelMatch[1]}`, { method: 'DELETE' });
      return jsonResp(200, { ok: true });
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
      const allReviews = rawReviews.map(normalizeReview);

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
${ideaLines || '（本期暂无灵感记录）'}`;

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
          if (DEEPSEEK_API_KEY && raw) {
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
