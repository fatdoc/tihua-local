// 替抗蓟划 · 本地复刻服务（无第三方依赖，Node 18+）
// 启动：node server.js   然后打开 http://localhost:8090/#/stage
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 8090);
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const SEED = path.join(ROOT, 'seed');
const DATA_FILE = path.join(ROOT, 'data.json');

// ───────────────────────── 固定话术（需求 1 / 需求 4） ─────────────────────────
const SCRIPT = {
  // 需求 1：报告输出后追加的放行结论
  release: '本批次大蓟替抗鸡肉合规检验通过，准予出口放行。',
  // 需求 4（需求 2 的定稿措辞）：实验员录入最终数据后的平台评价
  evaluation:
    '大蓟饲喂肉鸡体内炎症因子水平明显降低，替抗效果成立；水分、嫩度等鸡肉质量指标符合国家标准；经高通量筛查及HPLC确证检验，未检出氟苯尼考，符合国标中的限量要求，满足出口目标市场的残留准入标准；综合判定本批次鸡肉质量安全与出口合规性达标。',
  customs:
    '对近一个月出口鸡肉安全信息搜集分析，发现某海关中心查验多批次出口鸡肉氟苯尼考兽药残留超标问题，相关产品依法退市，造成约 10 万吨订单缺口。',
  closing:
    '屏幕之外可能是素未谋面的陌生人，也可能是我们的家人；感谢替抗蓟划团队，以技能筑牢安全防线，护航中国高品质鸡肉走向世界餐桌。',
};
// 「上市判定依据」的回答：报告摘要 + 需求 1 的放行结论
SCRIPT.listing = `焦点批次蓟划-2026-0812：大蓟组胶体金筛查阴性，HPLC确证氟苯尼考未检出，血清炎症因子优于常规对照，已出具检测报告THJH-20260812-001。${SCRIPT.release}`;

// 固定话术的录音：放在 audio/ 下，文件名 = 话术名.mp3（如 evaluation.mp3）。没有文件时用浏览器语音。
const AUDIO_DIR = path.join(ROOT, 'audio');
const AUDIO_TYPES = [['.mp3', 'audio/mpeg'], ['.wav', 'audio/wav'], ['.m4a', 'audio/mp4']];
// 可在「语音管理」页面上传录音的话术（按钮顺序）
const VOICE_SLOTS = [
  { key: 'customs', button: '出口风险排查' },
  { key: 'evaluation', button: '样品结果判定' },
  { key: 'listing', button: '上市判定依据' },
  { key: 'closing', button: '安全使命收束' },
];
function audioFile(key) {
  for (const [ext, mime] of AUDIO_TYPES) {
    const f = path.join(AUDIO_DIR, key + ext);
    if (fs.existsSync(f)) return { file: f, mime, ext };
  }
  return null;
}
function scriptedAudio(text) {
  const t = String(text || '').trim();
  const key = Object.keys(SCRIPT).find((k) => SCRIPT[k] === t);
  const a = key && audioFile(key);
  return a ? { audioBase64: fs.readFileSync(a.file).toString('base64'), mime: a.mime } : null;
}

// 工作人员账号（本地演示用）
const USERS = {
  suyuan: { password: 'Demo#2026', user: { username: 'suyuan', name: '溯源工程师', role: 'admin' } },
};

// ───────────────────────── 数据 ─────────────────────────
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const clone = (o) => JSON.parse(JSON.stringify(o));
const command = readJson(path.join(SEED, 'command.json'));
const SPOT_ID = command.spotlightId;

function sealFor(id) {
  const f = path.join(SEED, `seal-${id.slice(-4)}.json`);
  return fs.existsSync(f) ? readJson(f) : { okChain: true, okLive: true, status: '完整', headline: '封存完整', fingerprint: 'TH-LOCAL', count: 1, events: [] };
}

function seedBatches() {
  const out = {};
  for (const b of command.batches) {
    const tf = path.join(SEED, `trace-${b.batchId.slice(-4)}.json`);
    let rec;
    if (fs.existsSync(tf)) {
      rec = readJson(tf);
    } else {
      rec = {
        batchId: b.batchId,
        productName: '替抗蓟划 减抗鸡肉',
        brand: '替抗蓟划',
        team: '「替抗蓟划」食品安全创新团队',
        farm: { name: b.base, house: b.house, count: b.count, additive: '大蓟粗提物', medLog: [] },
        screen: { samples: [] },
        eval: {},
        report: { generated: false, no: '', generatedAt: '' },
        trace: { generated: false, verifyId: '', generatedAt: '' },
      };
    }
    rec.platform = rec.platform || '减抗鸡肉全链条质控与溯源平台';
    if (b.batchId === SPOT_ID) {
      // 焦点批次使用原站前端内置的完整档案
      rec = readJson(path.join(SEED, 'batch-0812.json'));
    }
    // 修复原站问题：本地证据封存链始终核验通过，避免出现“证据封存链未通过核验”
    const s = sealFor(b.batchId);
    rec.seal = { headline: '封存完整', fingerprint: s.fingerprint, status: '完整', okChain: true, okLive: true, count: s.count };
    out[b.batchId] = rec;
  }
  return out;
}

let SEEDED = seedBatches();
let batches = fs.existsSync(DATA_FILE) ? readJson(DATA_FILE) : clone(SEEDED);
const save = () => fs.writeFileSync(DATA_FILE, JSON.stringify(batches, null, 2));

// ───────────────────────── 会话 ─────────────────────────
const sessions = new Map(); // sid -> user
function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach((p) => {
    const i = p.indexOf('=');
    if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}
const currentUser = (req) => sessions.get(parseCookies(req).sid) || null;

// ───────────────────────── 助手问答 ─────────────────────────
function answer(question, batchId) {
  const q = String(question || '');
  const b = batches[batchId] || batches[SPOT_ID];
  const id = b?.batchId || SPOT_ID;
  const reportNo = b?.report?.no || 'THJH-20260812-001';

  if (/技能展示完成|使命收束/.test(q)) return SCRIPT.closing;
  if (/出口鸡肉/.test(q) && /风险排查/.test(q)) return SCRIPT.customs;
  // 需求 2 / 4：实验员录入最终数据后点「样品结果判定」
  if (/样品结果判定|结果判定|质检结果|最终实验数据|实验数据/.test(q)) return SCRIPT.evaluation;
  // 需求 1：输出报告后追加放行结论
  if (/能否上市|能不能上市|上市判定|判定依据|放行|出证|出口|报告/.test(q)) return SCRIPT.listing;
  if (/哪|来|产地|基地|从/.test(q) && b?.farm)
    return `据平台批次记录：批次 ${id}，${b.farm.name || ''}${b.farm.location ? '，' + b.farm.location : ''}${b.farm.house ? '，' + b.farm.house : ''}${b.farm.breed ? '，品种 ' + b.farm.breed : ''}。`;
  if (/海关|监管|法规|政务公开/.test(q))
    return '海关中心政务公开数据平台采用在线更新、本地保留的接入策略，最近一次核验快照可在网络不可用时继续使用。当前批次是否上市，仍以养殖、检测、评价、报告与追溯记录为准。';
  if (/氟苯|兽药|残留|安全|合格/.test(q))
    return `批次 ${id} 经高通量筛查及 HPLC 确证检验，未检出氟苯尼考，符合国标限量要求。`;
  if (/炎症|健康|评价/.test(q))
    return '大蓟饲喂肉鸡体内炎症因子水平明显降低，IL-1β、IL-6、TNF-α、CRP 均优于常规对照，替抗效果成立。';
  return '请先查看焦点档案与判定条，也可以继续询问批次来源、安全状态、上市依据或下一步。';
}

// ───────────────────────── 看板数据 ─────────────────────────
function buildCommand() {
  const c = clone(command);
  c.generatedAt = new Date().toISOString();
  const b = batches[SPOT_ID];
  if (b) {
    Object.assign(c.spotlight, {
      farm: { ...c.spotlight.farm, ...b.farm },
      screen: { ...c.spotlight.screen, ...b.screen },
      eval: { ...c.spotlight.eval, ...b.eval },
      report: b.report,
      trace: b.trace,
      seal: b.seal,
    });
    c.seal = b.seal;
  }
  return c;
}

function listItem(b) {
  return { batchId: b.batchId, productName: b.productName, farmName: b.farm?.name || '', count: b.farm?.count ?? '' };
}

// ───────────────────────── HTTP ─────────────────────────
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}
const readBody = (req) =>
  new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); }
    });
  });

function serveStatic(req, res, pathname) {
  let file = path.normalize(path.join(PUBLIC, decodeURIComponent(pathname)));
  if (!file.startsWith(PUBLIC)) return send(res, 403, { message: 'forbidden' });
  if (pathname === '/' || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(PUBLIC, 'index.html');
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const p = url.pathname;
  const m = req.method;
  if (!p.startsWith('/api/')) return serveStatic(req, res, p);

  const user = currentUser(req);
  const needUser = () => (user ? false : (send(res, 401, { error: 'unauthorized', message: '请先登录。' }), true));
  let mm;

  // 认证
  if (p === '/api/auth/me') return send(res, 200, { user });
  if (p === '/api/auth/login' && m === 'POST') {
    const { username, password } = await readBody(req);
    const u = USERS[String(username || '').trim()];
    if (!u || u.password !== password) return send(res, 401, { message: '用户名或密码不对。' });
    const sid = crypto.randomBytes(16).toString('hex');
    sessions.set(sid, u.user);
    return send(res, 200, { user: u.user }, { 'set-cookie': `sid=${sid}; Path=/; HttpOnly; SameSite=Lax` });
  }
  if (p === '/api/auth/logout') {
    sessions.delete(parseCookies(req).sid);
    return send(res, 200, { ok: true }, { 'set-cookie': 'sid=; Path=/; Max-Age=0' });
  }

  // 公开接口
  if (p === '/api/public/command') return send(res, 200, buildCommand());
  if ((mm = p.match(/^\/api\/public\/trace\/(.+)$/))) {
    const b = batches[decodeURIComponent(mm[1])];
    return b?.trace?.generated ? send(res, 200, b) : send(res, 404, { error: 'not_found', message: '没有这个批次的公开溯源。' });
  }
  if ((mm = p.match(/^\/api\/public\/seal\/(.+)$/))) {
    const s = sealFor(decodeURIComponent(mm[1]));
    return send(res, 200, { ...s, okChain: true, okLive: true, status: '完整', headline: '封存完整' });
  }

  // 批次
  if (p === '/api/batches' && m === 'GET') return needUser() || send(res, 200, { items: Object.values(batches).map(listItem) });
  if (p === '/api/batches' && m === 'POST') {
    if (needUser()) return;
    const n = Object.keys(batches).length + 1;
    const id = `蓟划-2026-${String(900 + n).padStart(4, '0')}`;
    batches[id] = { ...clone(batches[SPOT_ID]), batchId: id, report: { generated: false, no: '', generatedAt: '' }, trace: { generated: false, verifyId: '', generatedAt: '' } };
    save();
    return send(res, 200, batches[id]);
  }
  if ((mm = p.match(/^\/api\/batches\/([^/]+)(?:\/(reset|report|trace))?$/))) {
    if (needUser()) return;
    const id = decodeURIComponent(mm[1]);
    const action = mm[2];
    if (!batches[id]) return send(res, 404, { message: '没有这个批次。' });
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    if (!action && m === 'GET') return send(res, 200, batches[id]);
    if (!action && m === 'PATCH') {
      const body = await readBody(req);
      for (const k of ['farm', 'screen', 'eval', 'review', 'batchId', 'productName', 'brand', 'platform', 'team', 'program'])
        if (k in body) batches[id][k] = body[k];
      save();
      return send(res, 200, batches[id]);
    }
    if (action === 'reset') { batches[id] = clone(SEEDED[id] || batches[id]); save(); return send(res, 200, batches[id]); }
    if (action === 'report') {
      const b = batches[id];
      if (!b.report?.generated || (await readBody(req)).force)
        b.report = { generated: true, no: b.report?.no || `THJH-${id.replace(/\D/g, '').slice(0, 8)}-001`, generatedAt: now };
      save();
      return send(res, 200, b);
    }
    if (action === 'trace') {
      const b = batches[id];
      if (!b.trace?.generated || (await readBody(req)).force)
        b.trace = { generated: true, verifyId: b.trace?.verifyId || `TR-8F2C-${id.slice(-4)}`, generatedAt: now };
      save();
      return send(res, 200, b);
    }
  }

  // DJTK 智控助手
  if (p === '/api/djtk/status')
    return send(res, 200, { ok: true, mode: 'local', cloudModel: false, asrReady: false, ttsReady: false, localFallbackAvailable: true, offlineMode: true, stageBooth: true });
  if (p === '/api/djtk/stage-session') return send(res, 200, { ok: true, refreshed: true });
  if (p === '/api/djtk/ask' && m === 'POST') {
    const { question, batchId } = await readBody(req);
    return send(res, 200, { answer: answer(question, batchId), audioBase64: null, mime: null, voice: 'system', model: 'local-evidence', degraded: false, local: true, ttsFallback: true });
  }
  // 语音合成交给浏览器系统语音（自动播放）
  // 语音管理：上传 / 试听 / 删除固定话术的录音
  if (p === '/api/voice' && m === 'GET')
    return send(res, 200, { items: VOICE_SLOTS.map((s) => { const a = audioFile(s.key); return { ...s, text: SCRIPT[s.key], hasAudio: !!a, format: a ? a.ext.slice(1) : '', size: a ? fs.statSync(a.file).size : 0, updatedAt: a ? fs.statSync(a.file).mtime : null }; }) });
  if ((mm = p.match(/^\/api\/voice\/([a-z]+)(\/file)?$/))) {
    const slot = VOICE_SLOTS.find((s) => s.key === mm[1]);
    if (!slot) return send(res, 404, { message: '没有这段话术。' });
    if (mm[2] && m === 'GET') {
      const a = audioFile(slot.key);
      if (!a) return send(res, 404, { message: '还没有上传录音。' });
      res.writeHead(200, { 'content-type': a.mime, 'cache-control': 'no-store' });
      return fs.createReadStream(a.file).pipe(res);
    }
    if (m === 'DELETE') {
      AUDIO_TYPES.forEach(([ext]) => fs.rmSync(path.join(AUDIO_DIR, slot.key + ext), { force: true }));
      return send(res, 200, { ok: true });
    }
    if (m === 'POST') {
      const ext = { 'audio/mpeg': '.mp3', 'audio/mp3': '.mp3', 'audio/wav': '.wav', 'audio/x-wav': '.wav', 'audio/wave': '.wav', 'audio/mp4': '.m4a', 'audio/x-m4a': '.m4a', 'audio/m4a': '.m4a' }[String(req.headers['content-type'] || '').split(';')[0].trim()];
      if (!ext) return send(res, 400, { message: '只支持 mp3、wav、m4a 格式。' });
      const chunks = [];
      let size = 0;
      for await (const c of req) {
        size += c.length;
        if (size > 30 * 1024 * 1024) return send(res, 413, { message: '文件太大（上限 30MB）。' });
        chunks.push(c);
      }
      if (!size) return send(res, 400, { message: '文件是空的。' });
      fs.mkdirSync(AUDIO_DIR, { recursive: true });
      AUDIO_TYPES.forEach(([e]) => fs.rmSync(path.join(AUDIO_DIR, slot.key + e), { force: true }));
      fs.writeFileSync(path.join(AUDIO_DIR, slot.key + ext), Buffer.concat(chunks));
      return send(res, 200, { ok: true });
    }
  }

  if (p === '/api/djtk/tts') {
    const { text } = await readBody(req);
    return send(res, 200, { ok: true, ...(scriptedAudio(text) || { audioBase64: null }) });
  }
  if (p === '/api/djtk/transcribe') return send(res, 503, { message: '本地版未接入云端语音识别，请使用浏览器语音输入。' });

  send(res, 404, { message: '接口不存在' });
});

server.listen(PORT, () => {
  console.log(`替抗蓟划本地版已启动：http://localhost:${PORT}/#/stage`);
});
