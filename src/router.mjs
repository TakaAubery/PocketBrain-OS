/**
 * PocketBrain-OS · Unified Serverless & Node API Router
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
    createdAt: f['记录日期'] || Date.now(),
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
    createdAt: f['记录时间'] || Date.now(),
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
    createdAt: f['记录时间'] || Date.now(),
    audios: mapAttachments(f['语音独白']),
  };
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
      if (!DEEPSEEK_API_KEY) return null;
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

      // Support both Formula-column tables (owner setup) and Native-text-column tables (client script setup)
      const richFields = xml
        ? {
            ...baseFields,
            '触发意图': parseXmlTag(xml, '意图'),
            '地道表达与纠错解析': parseXmlTag(xml, '解析'),
            '核心模块': parseXmlTag(xml, '模块'),
            '题材与语域': parseXmlTag(xml, '题材'),
            '初始优先级': parseXmlTag(xml, '优先级'),
            '动态优先级': parseXmlTag(xml, '优先级') || 'P1-高频话题',
            '今日状态': '🔥 今日待刷',
          }
        : baseFields;

      try {
        const d = await feishuJson(`${tblUrl(TBL_CORPUS)}/records`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: baseFields }),
        });
        // Check if table uses native text columns (where formula didn't populate 触发意图)
        if (xml && d.record?.fields && !d.record.fields['触发意图']) {
          try {
            await feishuJson(`${tblUrl(TBL_CORPUS)}/records/${d.record.record_id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                fields: {
                  '触发意图': richFields['触发意图'],
                  '地道表达与纠错解析': richFields['地道表达与纠错解析'],
                  '核心模块': richFields['核心模块'],
                  '题材与语域': richFields['题材与语域'],
                  '初始优先级': richFields['初始优先级'],
                  '动态优先级': richFields['动态优先级'],
                  '今日状态': '🔥 今日待刷',
                },
              }),
            });
          } catch (_) {
            // Formula columns are read-only; safe to ignore!
          }
        }
        return normalizeCorpus(d.record);
      } catch (err) {
        throw err;
      }
    }

    async function insertIdeaRecord({ raw, context, fileTokens, aiData }) {
      if (!TBL_IDEAS) throw new Error('尚未配置 TABLE_ID_IDEAS，请先运行初始化脚本');
      const fields = {
        '灵感原话': raw,
        '推进状态': '🌱 刚冒头',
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

    // 1. GET /api/bootstrap — load all 3 spaces in parallel
    if (request.method === 'GET' && pathname === '/api/bootstrap') {
      const [rawCorpus, rawIdeas, rawReflections] = await Promise.all([
        listAllRecords(TBL_CORPUS),
        listAllRecords(TBL_IDEAS).catch(() => []),
        listAllRecords(TBL_REFLECTIONS).catch(() => []),
      ]);
      return jsonResp(200, {
        ok: true,
        corpus: rawCorpus.map(normalizeCorpus).filter((x) => x.raw.length > 0),
        ideas: rawIdeas.map(normalizeIdea).filter((x) => x.raw.length > 0),
        reflections: rawReflections.map(normalizeReflection).filter((x) => x.raw.length > 0),
      });
    }

    // Legacy compatibility: GET /api/cards
    if (request.method === 'GET' && pathname === '/api/cards') {
      const rawCorpus = await listAllRecords(TBL_CORPUS);
      const cards = rawCorpus.map(normalizeCorpus).filter((c) => c.raw.length > 0);
      return jsonResp(200, { ok: true, total: cards.length, cards });
    }

    // 2. POST /api/capture — Unified Quick Capture (supports mode: auto | corpus | idea | reflection)
    if (request.method === 'POST' && (pathname === '/api/capture' || pathname === '/api/cards')) {
      const body = await request.json();
      const raw = String(body.raw || '').trim();
      const context = String(body.context ?? body.source ?? '').trim();
      const fileTokens = Array.isArray(body.fileTokens) ? body.fileTokens : [];
      let mode = pathname === '/api/cards' ? 'corpus' : (body.mode || 'auto');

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

    // 7. Idea Status / Notes Update & Delete
    const ideaUpdateMatch = pathname.match(/^\/api\/ideas\/([a-zA-Z0-9_-]+)\/update$/);
    if (request.method === 'POST' && ideaUpdateMatch) {
      const recId = ideaUpdateMatch[1];
      const body = await request.json();
      const fields = {};
      if (body.status) fields['推进状态'] = body.status;
      if (body.notes !== undefined) fields['后续追加笔记'] = String(body.notes);
      await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      const refreshed = await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${recId}`);
      return jsonResp(200, { ok: true, item: normalizeIdea(refreshed.record) });
    }

    const ideaDelMatch = pathname.match(/^\/api\/ideas\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'DELETE' && ideaDelMatch) {
      await feishuJson(`${tblUrl(TBL_IDEAS)}/records/${ideaDelMatch[1]}`, { method: 'DELETE' });
      return jsonResp(200, { ok: true });
    }

    // 8. Reflection Star Update & Delete
    const refUpdateMatch = pathname.match(/^\/api\/reflections\/([a-zA-Z0-9_-]+)\/update$/);
    if (request.method === 'POST' && refUpdateMatch) {
      const recId = refUpdateMatch[1];
      const body = await request.json();
      const fields = {};
      if (body.starred !== undefined) fields['收藏星标'] = Boolean(body.starred);
      await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${recId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      const refreshed = await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${recId}`);
      return jsonResp(200, { ok: true, item: normalizeReflection(refreshed.record) });
    }

    const refDelMatch = pathname.match(/^\/api\/reflections\/([a-zA-Z0-9_-]+)$/);
    if (request.method === 'DELETE' && refDelMatch) {
      await feishuJson(`${tblUrl(TBL_REFLECTIONS)}/records/${refDelMatch[1]}`, { method: 'DELETE' });
      return jsonResp(200, { ok: true });
    }

    // 9. Bulk Import (Extract & Batch)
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

    // 10. Media Upload & Download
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
