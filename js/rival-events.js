/* ROAD TO GRAMMY v1.27.8 — 라이벌 친밀도 이벤트
   - 단계 이벤트: 라이벌마다 친밀도 20·40·60·80을 처음 넘으면 한 번씩 확정으로 뜬다.
   - 무작위 이벤트: 분기마다 친밀도가 높은 라이벌일수록 자주 뜬다 (분기당 최대 1건, 단계 이벤트 포함).
   - 종류: 우정 인증·팬 반응 / 라이벌의 제안 / 힘들 때 도움 / 라이벌의 고민·사건.
   - 결과는 고른 뒤에만 알려 주고, 고른 선택이 가끔 역효과를 낸다.
   효과 fx: rel 친밀도, fans 팬덤 %, st:[명성,호감도,충성도,평판,건강,스트레스] 증감, s:{능력치 번호:증감}, cash 만원 */

const RIVAL_EV228 = {
  /* 우정 인증·팬 반응 */
  selfie: { min: 20, tag: '우정 인증', title: '{r}의 투샷 제안', desc: '음악방송 대기실에서 마주친 {r}이(가) 함께 사진을 찍어 SNS에 올려도 되냐고 묻습니다.',
    ch: [
      { label: '좋다고 하고 함께 올린다', p: .75,
        good: { msg: '두 사람의 투샷이 화제가 되며 양쪽 팬들이 반가워했습니다.', fx: { rel: 3, fans: 1.5, st: [0, 2, 1, 0, 0, -2] } },
        bad: { msg: '사진은 화제가 됐지만 양쪽 팬덤이 누가 더 잘나가는지를 두고 비교 논쟁을 벌였습니다.', fx: { rel: 2, fans: -.4, st: [0, -2, 0, 0, 0, 4] } } },
      { label: '웃으며 사양한다', p: 1, good: { msg: '{r}은(는) 아쉬워했지만 웃으며 넘어갔습니다.', fx: { rel: -1 } } }
    ] },
  nickname: { min: 40, tag: '팬 반응', title: '팬들이 붙여 준 두 사람의 별명', desc: '함께한 무대가 쌓이자 팬들이 {r}과(와) 나를 묶어 부르는 별명을 만들었습니다. 라이브 방송에서 이 별명에 대한 질문이 나왔습니다.',
    ch: [
      { label: '별명을 마음에 든다고 직접 언급한다', p: .7,
        good: { msg: '직접 언급한 장면이 퍼지며 팬들이 크게 반가워했습니다.', fx: { rel: 2, fans: 1, st: [0, 1, 2, 0, 0, 0] } },
        bad: { msg: '일부에서 인기를 위한 친분 마케팅이라는 비판이 나왔습니다.', fx: { st: [0, -1, 0, -2, 0, 3] } } },
      { label: '웃으며 다른 이야기로 넘어간다', p: 1, good: { msg: '가볍게 넘어갔고 별다른 반응은 없었습니다.', fx: {} } }
    ] },
  bff: { min: 80, tag: '우정 인증', title: '방송에서 나온 "절친" 질문', desc: '토크쇼 진행자가 업계에서 가장 친한 동료를 묻자 객석에서 {r}의 이름이 들립니다.',
    ch: [
      { label: '{r}이(가) 절친이라고 말한다', p: .7,
        good: { msg: '진심이 담긴 답변이 화제가 되며 두 사람 모두 호감을 얻었습니다.', fx: { rel: 4, fans: 1.5, st: [2, 3, 1, 1, 0, -2] } },
        bad: { msg: '답변이 확대 해석되며 열애설 기사가 나왔습니다. 소속사가 해명하느라 진땀을 뺐습니다.', fx: { rel: 2, st: [1, -2, -2, 0, 0, 6] } } },
      { label: '동료들 모두 친하다고 말한다', p: 1, good: { msg: '무난한 답변으로 넘어갔습니다. {r}은(는) 조금 서운해했습니다.', fx: { rel: -2 } } }
    ] },
  /* 라이벌의 제안 */
  variety: { min: 30, tag: '라이벌의 제안', title: '{r}의 예능 동반 출연 제안', desc: '{r}이(가) 고정 출연 중인 예능에 게스트로 함께 나와 달라고 부탁합니다.',
    ch: [
      { label: '흔쾌히 출연한다', p: .75, cost: { st: [0, 0, 0, 0, -2, 2] },
        good: { msg: '두 사람의 티키타카가 호평을 받으며 클립이 널리 퍼졌습니다.', fx: { rel: 4, fans: 2, st: [2, 2, 0, 0, 0, 0], s: { 7: 1 }, cash: 'fee' } },
        bad: { msg: '악마의 편집으로 내가 무례해 보이는 장면이 퍼져 비난을 받았습니다.', fx: { rel: 2, st: [0, -3, 0, 0, 0, 5], cash: 'fee' } } },
      { label: '일정을 이유로 거절한다', p: 1, good: { msg: '{r}은(는) 이해한다고 했지만 조금 서운한 눈치였습니다.', fx: { rel: -2 } } }
    ] },
  feat: { min: 40, tag: '라이벌의 제안', title: '{r}의 피처링 제안', desc: '{r}이(가) 새 앨범 수록곡에 내 목소리가 꼭 필요하다며 피처링을 제안했습니다.',
    ch: [
      { label: '수락하고 녹음에 참여한다', p: .7, cost: { st: [0, 0, 0, 0, -2, 3] },
        good: { msg: '피처링 곡이 좋은 반응을 얻으며 새로운 팬들이 나를 찾아왔습니다.', fx: { rel: 5, fans: 2.5, st: [2, 1, 0, 1, 0, 0], s: { 0: 1, 5: 1 }, cash: 'fee' } },
        bad: { msg: '곡은 나왔지만 내 파트가 묻혔다는 평이 많았고 큰 반응은 없었습니다.', fx: { rel: 3, st: [0, -1, 0, 0, 0, 3], cash: 'fee' } } },
      { label: '내 앨범 작업을 이유로 거절한다', p: 1, good: { msg: '{r}은(는) 다음에 꼭 함께하자며 아쉬워했습니다.', fx: { rel: -3 } } }
    ] },
  guest: { min: 60, tag: '라이벌의 제안', title: '{r}의 콘서트 게스트 초대', desc: '{r}이(가) 단독 콘서트의 깜짝 게스트로 무대에 서 달라고 부탁합니다.',
    ch: [
      { label: '게스트로 무대에 선다', p: .75, cost: { st: [0, 0, 0, 0, -3, 3] },
        good: { msg: '깜짝 등장에 공연장이 떠나갈 듯한 환호가 터졌습니다. {r}의 팬들도 나를 기억하게 됐습니다.', fx: { rel: 6, fans: 3, st: [2, 2, 1, 0, 0, 0], cash: 'fee' } },
        bad: { msg: '빠듯한 일정에 리허설을 무리하다 발목을 삐었습니다. 무대는 마쳤지만 한동안 고생했습니다.', fx: { rel: 4, fans: .5, st: [0, 0, 0, 0, -8, 5] } } },
      { label: '정중히 거절한다', p: 1, good: { msg: '{r}은(는) 아쉬워했지만 다음 기회를 기약했습니다.', fx: { rel: -2 } } }
    ] },
  /* 힘들 때 도움 */
  comfort: { min: 20, need: 'tired', tag: '힘들 때 도움', title: '{r}의 연락', desc: '요즘 많이 지쳐 보인다며 {r}이(가) 밥이라도 같이 먹자고 연락해 왔습니다.',
    ch: [
      { label: '만나서 이야기를 나눈다', p: .8,
        good: { msg: '오랜만에 마음 편히 웃었습니다. 같은 일을 하는 사람의 위로가 큰 힘이 됐습니다.', fx: { rel: 4, st: [0, 0, 0, 0, 2, -10], s: { 9: 1 } } },
        bad: { msg: '편한 자리였지만 두 사람이 만나는 사진이 찍혀 불화설과 열애설이 동시에 돌았습니다.', fx: { rel: 3, st: [0, -2, 0, 0, 0, -2] } } },
      { label: '고맙지만 혼자 쉬겠다고 답한다', p: 1, good: { msg: '마음만 고맙게 받고 조용히 쉬었습니다.', fx: { st: [0, 0, 0, 0, 0, -3] } } }
    ] },
  intro: { min: 50, need: 'idle', tag: '힘들 때 도움', title: '{r}의 소개', desc: '활동이 뜸한 걸 안 {r}이(가) 자신과 일하는 프로듀서를 소개해 주겠다고 합니다.',
    ch: [
      { label: '고맙게 소개를 받는다', p: .75,
        good: { msg: '프로듀서와 이야기가 잘 통했고 업계에 내 이름이 다시 오르내리기 시작했습니다.', fx: { rel: 3, st: [1, 0, 0, 3, 0, -2], s: { 4: 1, 5: 1 } } },
        bad: { msg: '좋은 만남이었지만 라이벌 인맥 덕을 본다는 뒷말이 돌았습니다.', fx: { rel: 2, st: [0, 0, 0, -2, 0, 3] } } },
      { label: '내 힘으로 해 보겠다고 사양한다', p: 1, good: { msg: '{r}은(는) 응원한다며 웃었습니다.', fx: { rel: 1, s: { 9: 1 } } } }
    ] },
  /* 라이벌의 고민·사건 */
  slump: { min: 40, tag: '라이벌의 고민', title: '{r}의 슬럼프', desc: '늦은 밤 {r}이(가) 요즘 무대에 서는 게 무섭다고 털어놓습니다.',
    ch: [
      { label: '연습실에 함께 나가 곁을 지킨다', p: .75, cost: { st: [0, 0, 0, 0, -2, 2] },
        good: { msg: '{r}은(는) 조금씩 자신감을 되찾았고 나에게 깊이 고마워했습니다.', fx: { rel: 8, s: { 9: 1 } } },
        bad: { msg: '{r}은(는) 힘을 얻었지만 내 일정이 밀리며 나까지 지쳐 버렸습니다.', fx: { rel: 5, st: [0, 0, 0, 0, -3, 5] } } },
      { label: '짧게 조언만 해 준다', p: 1, good: { msg: '{r}은(는) 이야기를 들어 줘서 고맙다고 했습니다.', fx: { rel: 2 } } }
    ] },
  scandal: { min: 50, tag: '라이벌의 사건', title: '논란에 휘말린 {r}', desc: '{r}이(가) 사실과 다른 루머로 비난을 받고 있습니다. 기자들이 내 입장을 묻습니다.',
    ch: [
      { label: '공개적으로 {r}을(를) 지지한다', p: .6,
        good: { msg: '루머가 거짓으로 밝혀지며 의리를 지킨 나에게도 박수가 쏟아졌습니다.', fx: { rel: 10, st: [1, 2, 2, 1, 0, 2] } },
        bad: { msg: '논란이 길어지며 나까지 함께 비난을 받았습니다.', fx: { rel: 7, fans: -1, st: [0, -4, 0, -2, 0, 6] } } },
      { label: '조용히 연락해 응원한다', p: 1, good: { msg: '{r}은(는) 연락을 받고 큰 힘이 됐다고 했습니다.', fx: { rel: 3 } } },
      { label: '거리를 두고 말을 아낀다', p: 1, good: { msg: '논란에서는 비켜 갔지만 {r}과(와)의 사이가 서먹해졌습니다.', fx: { rel: -6, st: [0, 0, 0, 1, 0, 0] } } }
    ] },
  leave: { min: 60, tag: '라이벌의 고민', title: '{r}의 활동 중단 고민', desc: '{r}이(가) 활동을 잠시 멈추고 쉬어야 할지 고민이라며 내 생각을 묻습니다.',
    ch: [
      { label: '조금만 더 버텨 보자고 설득한다', p: .6,
        good: { msg: '{r}은(는) 마음을 다잡았고 두 사람은 더 단단한 동료가 됐습니다.', fx: { rel: 6 } },
        bad: { msg: '{r}은(는) 무리하다 결국 쓰러졌고, 내 말이 부담이 됐던 것 같아 마음이 무거웠습니다.', fx: { rel: -3, st: [0, 0, 0, 0, 0, 6] } } },
      { label: '어떤 결정이든 존중한다고 말한다', p: 1, good: { msg: '{r}은(는) 마음이 한결 가벼워졌다며 고마워했습니다.', fx: { rel: 4 } } }
    ] }
};
const RIVAL_STEP228 = [[20, 'selfie'], [40, 'feat'], [60, 'guest'], [80, 'bff']];

function batchim228(n) {
  const c = String(n).trim().slice(-1), k = c.charCodeAt(0);
  if (k >= 0xAC00 && k <= 0xD7A3) return (k - 0xAC00) % 28 !== 0;
  if (/[0-9]/.test(c)) return '0136780'.includes(c);
  if (/[aeiouyhw]/i.test(c)) return false;
  return /[a-z]/i.test(c);
}
/* {r} 뒤의 이(가)·은(는)·을(를)·과(와)를 이름 받침에 맞춰 고른다 */
function rivalEvText228(t, r) {
  const b = batchim228(r.n), map = { '이(가)': b ? '이' : '가', '은(는)': b ? '은' : '는', '을(를)': b ? '을' : '를', '과(와)': b ? '과' : '와', '의': '의' };
  return String(t).replace(/\{r\}(이\(가\)|은\(는\)|을\(를\)|과\(와\))?/g, (m, j) => r.n + (j ? map[j] : ''));
}
function rivalEvNeed228(e) {
  if (e.need === 'tired') return G.st[5] >= 60 || G.st[4] <= 45;
  if (e.need === 'idle') return (G.drought || 0) >= 1;
  return true;
}

/* 분기 정산 끝에 호출. 이미 다른 선택 이벤트가 있으면 다음 분기로 넘긴다. */
function rivalEventCheck228() {
  if (!G.debut || G.rivalEvent228 || G.buzzEvent225) return;
  const list = (G.rivals || []).map((r, j) => ({ r, j })).filter(x => x.r.debut);
  if (!list.length) return;
  for (const { r, j } of list.slice().sort((a, b) => rivalRelation103(b.r) - rivalRelation103(a.r))) {
    r.revStep228 ??= [];
    const step = RIVAL_STEP228.find(([v, id]) => rivalRelation103(r) >= v && !r.revStep228.includes(v));
    if (step) { r.revStep228.push(step[0]); G.rivalEvent228 = { j, id: step[1], p: period() }; return; }
  }
  const x = list.slice().sort((a, b) => rivalRelation103(b.r) - rivalRelation103(a.r))[0], rel = rivalRelation103(x.r);
  const tired = G.st[5] >= 60 || G.st[4] <= 45;
  if (Math.random() * 100 >= Math.min(18, rel / 5) + (tired && rel >= 20 ? 12 : 0)) return;
  x.r.revSeen228 ??= {};
  const ids = Object.keys(RIVAL_EV228).filter(id => {
    const e = RIVAL_EV228[id];
    return !RIVAL_STEP228.some(s => s[1] === id) && rel >= e.min && rivalEvNeed228(e) && !(period() - (x.r.revSeen228[id] ?? -99) < 4);
  });
  if (!ids.length) return;
  const id = tired && ids.includes('comfort') ? 'comfort' : pick(ids);
  x.r.revSeen228[id] = period();
  G.rivalEvent228 = { j: x.j, id, p: period() };
}

function rivalEventPanel228() {
  const ev = G.rivalEvent228, e = RIVAL_EV228[ev.id], r = G.rivals[ev.j];
  return '<section class="panel event-dialog rival-ev228"><div class="tag">라이벌 · ' + esc(e.tag) + '</div><div class="rival-ev-head228"><img src="' + rivalFace226(r, ev.j) + '" alt=""><div><h2>' + esc(rivalEvText228(e.title, r)) + '</h2><small class="muted">친밀도 ' + rivalRelation103(r) + ' / 100</small></div></div><p>' + esc(rivalEvText228(e.desc, r)) + '</p>' +
    e.ch.map((c, k) => '<button class="full' + (k === 0 ? ' primary' : '') + '" onclick="rivalEventChoose228(' + k + ')">' + esc(rivalEvText228(c.label, r)) + '</button>').join('') + '</section>';
}

function rivalFx228(fx, r) {
  if (!fx) return;
  if (fx.rel) r.relation = clamp(rivalRelation103(r) + fx.rel);
  if (fx.fans) G.fans = Math.max(0, (G.fans || 0) + Math.round(Math.max(G.fans || 0, 2000) * fx.fans / 100));
  (fx.st || []).forEach((v, i) => { if (v) G.st[i] = clamp(G.st[i] + v); });
  Object.entries(fx.s || {}).forEach(([i, v]) => { G.s[i] = grow(+i, v, 0); });
  if (fx.cash === 'fee') G.cash += Math.round(60 + Math.max(G.st[0], r.fame || 0) * rnd(4, 8));
}

function rivalEventChoose228(k) {
  const ev = G.rivalEvent228;
  if (!ev) return;
  const e = RIVAL_EV228[ev.id], r = G.rivals[ev.j], c = e.ch[k];
  if (!e || !r || !c) { G.rivalEvent228 = null; render(); return; }
  const old = [...G.s], os = [...G.st], cash0 = G.cash, fans0 = G.fans || 0, rel0 = rivalRelation103(r);
  rivalFx228(c.cost, r);
  const ok = Math.random() < c.p, out = ok ? c.good : c.bad;
  rivalFx228(out.fx, r);
  const title = rivalEvText228(e.title, r) + ' · ' + rivalEvText228(c.label, r), desc = rivalEvText228(out.msg, r);
  G.history.unshift(G.age + '세 ' + quarterLabel111(G.half) + ' · ' + title + ' · ' + desc);
  G.rivalEvent228 = null;
  const ch = [['친밀도 (' + r.n + ')', rivalRelation103(r) - rel0], ...changes(old, os)].filter(x => x[1]);
  if ((G.fans || 0) !== fans0) ch.push(['팬덤', (G.fans || 0) - fans0]);
  if (G.cash !== cash0) ch.push(['현금 (만원)', G.cash - cash0]);
  G.popupResult = { title: rivalEvText228(e.title, r), desc: rivalEvText228(c.label, r) + ' → ' + desc, changes: ch };
  save(); render();
}

function renderRivalEvent228() {
  if (!G || !G.rivalEvent228 || G.buzzEvent225 || G.end || G.popupResult || G.halfSummary || document.querySelector('.event-overlay')) return;
  if (!G.rivals?.[G.rivalEvent228.j] || !RIVAL_EV228[G.rivalEvent228.id]) { G.rivalEvent228 = null; return; }
  const d = document.createElement('div');
  d.className = 'event-overlay';
  d.innerHTML = rivalEventPanel228();
  $('app').appendChild(d);
}
