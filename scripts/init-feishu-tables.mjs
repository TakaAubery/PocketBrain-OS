#!/usr/bin/env node
/**
 * PocketBrain-OS · 飞书多维表格 3 秒一键初始化建表脚本（四表完整版）
 * -------------------------------------------------------------------
 * 自动创建或幂等升级以下 4 张结构化数据表：
 *   1. 🇬🇧 英语全维语料库 (TABLE_ID_CORPUS)
 *   2. 💡 技术与搞钱灵感库 (TABLE_ID_IDEAS — 含状态流转轨迹与最后推进时间)
 *   3. 🪞 随想与人生复盘馆 (TABLE_ID_REFLECTIONS)
 *   4. 📊 周期进化复盘档案馆 (TABLE_ID_REVIEWS — 月度/季度/年度多维对比复盘)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const idx = t.indexOf('=');
    if (idx > 0) {
      const k = t.slice(0, idx).trim();
      const v = t.slice(idx + 1).trim();
      if (!(k in process.env)) process.env[k] = v;
    }
  }
}

const TOKEN = process.env.FEISHU_PERSONAL_BASE_TOKEN;
const APP_TOKEN = process.env.FEISHU_APP_TOKEN;

if (!TOKEN || !APP_TOKEN) {
  console.error('❌ 请先在 .env 或环境变量中配置 FEISHU_PERSONAL_BASE_TOKEN 和 FEISHU_APP_TOKEN');
  process.exit(1);
}

const BASE_API = `https://base-api.feishu.cn/open-apis/bitable/v1/apps/${APP_TOKEN}`;

async function api(pathname, method = 'GET', body = null) {
  const opts = {
    method,
    headers: { Authorization: `Bearer ${TOKEN}` },
  };
  if (body) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(`${BASE_API}${pathname}`, opts).then((r) => r.json());
  if (res.code !== 0) {
    throw new Error(`[Feishu ${res.code}] ${res.msg}`);
  }
  return res.data;
}

const CORPUS_SCHEMA = {
  name: '🇬🇧 英语全维语料库',
  fields: [
    { field_name: '原始记录', type: 1 },
    { field_name: '来源锚点', type: 1 },
    { field_name: '原声切片', type: 17 },
    { field_name: '记录日期', type: 1001 },
    { field_name: '触发意图', type: 1 },
    { field_name: '地道表达与纠错解析', type: 1 },
    { field_name: '核心模块', type: 1 },
    { field_name: '题材与语域', type: 1 },
    { field_name: '初始优先级', type: 1 },
    { field_name: '复发次数', type: 2, property: { formatter: '0' } },
    { field_name: '动态优先级', type: 1 },
    {
      field_name: '掌握等级',
      type: 3,
      property: {
        options: [
          { name: 'Lv0-新入库' },
          { name: 'Lv1-隔天' },
          { name: 'Lv2-4天' },
          { name: 'Lv3-7天' },
          { name: 'Lv4-15天' },
          { name: 'Lv5-已内化' },
        ],
      },
    },
    { field_name: '上次复习日期', type: 5, property: { date_formatter: 'yyyy/MM/dd', auto_fill: false } },
    { field_name: '今日状态', type: 1 },
    { field_name: 'AI原始返回', type: 1 },
  ],
};

const IDEAS_SCHEMA = {
  name: '💡 技术与搞钱灵感库',
  fields: [
    { field_name: '灵感原话', type: 1 },
    { field_name: '触发场景', type: 1 },
    { field_name: '浓缩标题', type: 1 },
    {
      field_name: '灵感赛道',
      type: 3,
      property: {
        options: [
          { name: '💻 技术开发' },
          { name: '💰 搞钱副业' },
          { name: '🤖 AI与自动化' },
          { name: '📦 效率产品' },
        ],
      },
    },
    { field_name: '综合评分', type: 2, property: { formatter: '0.0' } },
    {
      field_name: '推进状态',
      type: 3,
      property: {
        options: [
          { name: '🌱 刚冒头' },
          { name: '🔍 验证中' },
          { name: '🚀 实操推进' },
          { name: '💰 已落地' },
          { name: '🧊 冷冻库' },
        ],
      },
    },
    { field_name: 'AI毒舌评估', type: 1 },
    { field_name: '48h最小行动', type: 1 },
    { field_name: '后续追加笔记', type: 1 },
    { field_name: '最后推进时间', type: 5, property: { date_formatter: 'yyyy/MM/dd', auto_fill: false } },
    { field_name: '状态流转轨迹', type: 1 },
    { field_name: '语音备忘', type: 17 },
    { field_name: '记录时间', type: 1001 },
    { field_name: 'AI原始返回', type: 1 },
  ],
};

const REFLECTIONS_SCHEMA = {
  name: '🪞 随想与人生复盘馆',
  fields: [
    { field_name: '当下感悟', type: 1 },
    { field_name: '当时心境', type: 1 },
    { field_name: '核心命题', type: 1 },
    {
      field_name: '感悟维度',
      type: 3,
      property: {
        options: [
          { name: '🤝 人际与博弈' },
          { name: '❤️ 情感与关系' },
          { name: '🧘 自我觉察' },
          { name: '📈 认知模型' },
          { name: '🌿 情绪树洞' },
        ],
      },
    },
    { field_name: '收藏星标', type: 7 },
    { field_name: 'AI镜像洞察', type: 1 },
    { field_name: '破局微习惯', type: 1 },
    { field_name: '语音独白', type: 17 },
    { field_name: '记录时间', type: 1001 },
    { field_name: 'AI原始返回', type: 1 },
  ],
};

const REVIEWS_SCHEMA = {
  name: '📊 周期进化复盘档案馆',
  fields: [
    { field_name: '周期标识', type: 1 },
    {
      field_name: '周期维度',
      type: 3,
      property: {
        options: [
          { name: 'monthly' },
          { name: 'quarterly' },
          { name: 'yearly' },
        ],
      },
    },
    { field_name: '起始日期', type: 1 },
    { field_name: '结束日期', type: 1 },
    { field_name: '对照基线周期', type: 1 },
    { field_name: '阶段进化定调', type: 1 },
    { field_name: '认知破局分', type: 2, property: { formatter: '0.0' } },
    { field_name: '心理韧性分', type: 2, property: { formatter: '0.0' } },
    { field_name: '搞钱执行转化率', type: 2, property: { formatter: '0.0' } },
    { field_name: '硬指标统计快照', type: 1 },
    { field_name: '完整复盘结构化数据', type: 1 },
    { field_name: '下期追踪锚点', type: 1 },
    { field_name: '我的当期手记批注', type: 1 },
    { field_name: '生成时间', type: 1001 },
  ],
};

async function ensureFields(tableId, neededFields) {
  const fData = await api(`/tables/${tableId}/fields`);
  const existingNames = new Set((fData.items || []).map((f) => f.field_name));
  for (const fld of neededFields) {
    if (!existingNames.has(fld.field_name)) {
      await api(`/tables/${tableId}/fields`, 'POST', fld);
      console.log(`   ➕ 已为表 (${tableId}) 自动补齐追踪字段: ${fld.field_name}`);
    }
  }
}

async function main() {
  console.log('🚀 正在连接飞书多维表格并同步四表结构...');
  const listData = await api('/tables');
  const existing = listData.items || [];

  let corpusId = process.env.TABLE_ID_CORPUS || '';
  let ideasId = process.env.TABLE_ID_IDEAS || '';
  let reflectionsId = process.env.TABLE_ID_REFLECTIONS || '';
  let reviewsId = process.env.TABLE_ID_REVIEWS || '';

  for (const t of existing) {
    if (t.table_id === corpusId || t.name.includes('英语') || t.name.includes('语料') || (existing.length === 1 && t.name === '数据表')) {
      corpusId = t.table_id;
      console.log(`✅ 检测到语料表: ${t.name} (${corpusId})`);
    } else if (t.table_id === ideasId || t.name.includes('灵感')) {
      ideasId = t.table_id;
      console.log(`✅ 检测到灵感表: ${t.name} (${ideasId})`);
    } else if (t.table_id === reflectionsId || t.name.includes('随想')) {
      reflectionsId = t.table_id;
      console.log(`✅ 检测到随想表: ${t.name} (${reflectionsId})`);
    } else if (t.table_id === reviewsId || t.name.includes('周期进化') || t.name.includes('复盘档案馆')) {
      reviewsId = t.table_id;
      console.log(`✅ 检测到周期复盘表: ${t.name} (${reviewsId})`);
    }
  }

  if (!corpusId) {
    const created = await api('/tables', 'POST', { table: CORPUS_SCHEMA });
    corpusId = created.table_id;
    console.log(`✨ 已创建「🇬🇧 英语全维语料库」-> ${corpusId}`);
  }

  if (!ideasId) {
    const created = await api('/tables', 'POST', { table: IDEAS_SCHEMA });
    ideasId = created.table_id;
    console.log(`✨ 已创建「💡 技术与搞钱灵感库」-> ${ideasId}`);
  } else {
    await ensureFields(ideasId, [
      { field_name: '最后推进时间', type: 5, property: { date_formatter: 'yyyy/MM/dd', auto_fill: false } },
      { field_name: '状态流转轨迹', type: 1 },
    ]);
  }

  if (!reflectionsId) {
    const created = await api('/tables', 'POST', { table: REFLECTIONS_SCHEMA });
    reflectionsId = created.table_id;
    console.log(`✨ 已创建「🪞 随想与人生复盘馆」-> ${reflectionsId}`);
  }

  if (!reviewsId) {
    const created = await api('/tables', 'POST', { table: REVIEWS_SCHEMA });
    reviewsId = created.table_id;
    console.log(`✨ 已创建「📊 周期进化复盘档案馆」-> ${reviewsId}`);
  }

  console.log('\n🎉 四大空间数据表全部同步完毕！环境变量如下：\n');
  console.log(`TABLE_ID_CORPUS=${corpusId}`);
  console.log(`TABLE_ID_IDEAS=${ideasId}`);
  console.log(`TABLE_ID_REFLECTIONS=${reflectionsId}`);
  console.log(`TABLE_ID_REVIEWS=${reviewsId}`);
}

main().catch((err) => {
  console.error('❌ 初始化失败:', err.message);
  process.exit(1);
});
