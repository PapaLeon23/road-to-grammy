/* ROAD TO GRAMMY v1.24.0 — 동적 커리어 스토리 이벤트 엔진
   - 2단계 판정: 좁은 기본 랜덤(-10~+10) + 12% 돌발 변수(±1단계 반전)
   - 4단계 결과(실패·역풍 / 엇갈림 / 성공 / 대성공)
   - 수락·거절 모두 작동하는 나비효과 씨앗(G.eventSeeds220) */

const STORY_DIFF220 = {
  dream: 18, trainee: 30, people: 35, life: 35, risk: 35,
  music: 50, media: 50, brand: 50, agency: 50, global: 65
};

const TWIST_UP220 = [
  '뜻밖의 돌발 변수가 행운으로 작용해 분위기가 단숨에 반전되었습니다.',
  '예상치 못한 현장 반응이 터지며 기대 이상의 결과를 끌어냈습니다.'
];
const TWIST_DOWN220 = [
  '예기치 못한 돌발 변수(음향·일정·오해)가 겹치며 흐름이 한 단계 꺾였습니다.',
  '갑작스러운 현장 변수 탓에 준비한 만큼을 온전히 보여 주지 못했습니다.'
];

function storyInit220() {
  if (!G) return;
  G.storySeen114 ??= {};
  G.eventSeeds220 ??= [];
  /* v1.23.1 이하 세이브 호환: 기존 storyMem114 대기분을 새 씨앗으로 이관 */
  if (Array.isArray(G.storyMem114) && G.storyMem114.length) {
    const validIds = new Set(STORY114.map(x => x.id));
    for (const m of G.storyMem114) {
      if (!m || m.done || !validIds.has(m.id)) continue;
      if (!G.eventSeeds220.some(s => s.id === m.id && !s.done)) {
        G.eventSeeds220.push({
          id: m.id, choice: 'accept', outcome: 2,
          plantedAt: period(), dueAt: m.due ?? (period() + 2),
          done: false, debutOnly: !!m.debut
        });
      }
    }
    G.storyMem114 = [];
  }
}

/* v1.23.1 이하 세이브에 남아 있던 대기 이벤트(구 형식)를 새 데이터로 교체한다. 데이터에 없으면 대기를 취소한다. */
function storyPendingNormalize220() {
  const x = G?.storyPending114;
  if (!x || Array.isArray(x.outcomesA)) return;
  const fresh = STORY114.find(y => y.id === x.id);
  G.storyPending114 = fresh ? { ...fresh, ...(x.follow ? { follow: true, seed220: x.seed220 } : {}) } : null;
}

/* v1.26.3 시점이 맞아야 하는 이벤트: 재계약 이야기는 계약 만료 1년 이내, 다음 계약이 정해지지 않았을 때만 */
const STORY_COND226 = {
  agency14: () => !!G.term && G.term <= 1 && !G.ownAgency && !G.nextDeal
};
function storyTimingOk226(id) { const f = STORY_COND226[id]; return !f || f(); }

function storyEligible220(x) {
  if (G.storySeen114[x.id] != null) return false;
  if (!storyTimingOk226(x.id)) return false;
  switch (x.group) {
    case 'dream': return !G.debut && !G.term;
    case 'trainee': return !G.debut && !!G.term;
    case 'agency': return !!G.term && !G.ownAgency;
    case 'global': return !!G.debut && G.st[0] >= 40;
    case 'brand':
    case 'media': return !!G.debut && G.st[0] >= 12;
    case 'music': return !!G.debut || !!G.term;
    case 'risk': return G.st[4] < 75 || G.st[5] > 40;
    default: return true;
  }
}

function selectStory114() {
  storyInit220();
  const p = period();
  const validMap = new Map(STORY114.map(x => [x.id, x]));
  /* 만료되거나 삭제된 이벤트 씨앗 정리 */
  G.eventSeeds220 = G.eventSeeds220.filter(s => !s.done && validMap.has(s.id));
  const due = G.eventSeeds220.find(s => s.dueAt <= p && (!s.debutOnly || G.debut) && storyTimingOk226(s.id));
  if (due && Math.random() < 0.65) {
    const x = validMap.get(due.id);
    if (x) {
      G.storyPending114 = { ...x, follow: true, seed220: due };
      return true;
    }
  }
  const pool = STORY114.filter(storyEligible220);
  if (!pool.length || Math.random() > 0.5) return false;
  G.storyPending114 = { ...pick(pool) };
  return true;
}

/* 나비효과 패널용: 언제, 어떤 결과였는지 설명한다. 구버전에서 옮겨진 씨앗은 결과를 알 수 없다. */
const STORY_TIER_NAME220 = ['실패·역풍', '엇갈림', '성공', '대성공'];
function storyPastText220(x, s) {
  const legacy = s.plantedAt == null || (s.dueAt != null && s.dueAt < s.plantedAt);
  if (legacy) return { when: '예전 분기', result: '' };
  const age = Math.floor(s.plantedAt / 2), half = s.plantedAt - age * 2;
  const ago = Math.max(1, Math.round((period() - s.plantedAt) * 2));
  const when = age + '세 ' + quarterLabel111(half) + ' (' + ago + '분기 전)';
  let result = '';
  const lines = s.choice === 'reject' ? (x.type === 'versus' ? x.outcomesB : null) : x.outcomesA;
  if (s.choice === 'reject' && !Array.isArray(lines)) result = x.rejectMsg || '';
  else {
    const o = clamp(Number(s.outcome) || 0, 0, 3);
    const line = Array.isArray(lines) ? lines[o] : '';
    result = STORY_TIER_NAME220[o] + (line ? ' — ' + line : '');
  }
  return { when, result };
}

/* v1.24.4 나비효과 후속 상황: 예전 선택(A=수락, B=거절)에 맞는 상황·선택지·결과를 돌려준다. {when}은 당시 나이로 바꾼다. */
function storyFollowData225(x, s) {
  const d = typeof STORY_FOLLOW225 !== 'undefined' ? STORY_FOLLOW225[x.id] : null;
  const fu = d && d[s.choice === 'reject' ? 'B' : 'A'];
  if (!fu) return null;
  const legacy = s.plantedAt == null || (s.dueAt != null && s.dueAt < s.plantedAt);
  const when = legacy ? '예전에' : Math.floor(s.plantedAt / 2) + '세에';
  return { ...fu, text: fu.text.replace('{when}', when) };
}

const FOLLOW_SKILL225 = { vocal: 0, dance: 1, visual: 2, star: 3, compose: 4, music: 5, acting: 6, variety: 7, business: 8, mental: 9, stamina: 10 };
const FOLLOW_STAT225 = { fame: 0, like: 1, loyalty: 2, rep: 3, health: 4, stress: 5 };
/* 결과 효과 적용. 능력치·상태는 결과 팝업의 변화 목록에 나오고, 팬·현금·소속사 신뢰는 문구로 덧붙인다. */
function applyFollowFx225(fx) {
  const extra = [];
  for (const [k, n] of Object.entries(fx || {})) {
    if (k in FOLLOW_SKILL225) {
      const i = FOLLOW_SKILL225[k];
      G.s[i] = n > 0 ? grow(i, n, n) : clamp(G.s[i] + n);
    } else if (k in FOLLOW_STAT225) {
      if ((k === 'fame' || k === 'loyalty') && !G.debut) continue;
      const i = FOLLOW_STAT225[k];
      G.st[i] = clamp(G.st[i] + n);
    } else if (k === 'fans') {
      if (!G.debut) continue;
      const d = Math.round(Math.max((G.fans || 0) * n / 100, n * 50));
      G.fans = Math.max(0, (G.fans || 0) + d);
      extra.push('팬 ' + (d >= 0 ? '+' : '') + d.toLocaleString() + '명');
    } else if (k === 'cash') {
      G.cash += n;
      extra.push('현금 ' + (n >= 0 ? '+' : '−') + fmt(Math.abs(n)));
    } else if (k === 'trust') {
      if (!G.term || G.ownAgency) continue;
      G.agencyTrust75 = clamp((G.agencyTrust75 ?? 65) + n);
      extra.push('소속사 신뢰 ' + (n >= 0 ? '+' : '') + n);
    }
  }
  return extra.length ? ' (' + extra.join(' · ') + ')' : '';
}

function storyPanel114() {
  storyPendingNormalize220();
  const x = G.storyPending114;
  if (!x) return '';
  if (x.follow) {
    const s = x.seed220 || {};
    const fu = storyFollowData225(x, s);
    if (fu) {
      return '<section class="panel event-dialog">' +
        '<div class="tag">BUTTERFLY EFFECT · ' + esc(x.label) + '</div>' +
        '<h2>지난 선택의 여파 · ' + esc(x.title) + '</h2>' +
        '<p>' + esc(fu.text) + '</p>' +
        '<button class="primary full" onclick="resolveStory114(0)">' + esc(fu.yes) + '</button>' +
        '<button class="full" onclick="resolveStory114(1)">' + esc(fu.no) + '</button>' +
      '</section>';
    }
    const wasAccept = s.choice !== 'reject';
    const past = storyPastText220(x, s);
    return '<section class="panel event-dialog">' +
      '<div class="tag">BUTTERFLY EFFECT · ' + esc(x.label) + '</div>' +
      '<h2>지난 선택의 여파 · ' + esc(x.title) + '</h2>' +
      '<p class="muted">' + esc(past.when) + '에 있었던 일</p>' +
      (x.desc ? '<p>' + esc(x.desc) + '</p>' : '') +
      '<p><b>당시 선택</b> · ' + esc(wasAccept ? x.accept : x.reject) + '</p>' +
      (past.result ? '<p><b>당시 결과</b> · ' + esc(past.result) + '</p>' : '') +
      '<p>그때의 선택이 지금 다시 영향을 주고 있습니다. ' +
        (wasAccept ? '그 기회와 인연이 이어지며 새로운 평가를 받을 때입니다.' : '그때 가지 않은 길이 지금의 평가로 돌아오고 있습니다.') +
        ' 어떻게 대응할지 고르세요.</p>' +
      '<button class="primary full" onclick="resolveStory114(0)">' +
        '정면으로 대응한다' +
        '<small class="story-hint220">명성·컨디션·성장 흐름이 좋으면 호재, 슬럼프·컨디션 난조면 부담으로 돌아옵니다</small>' +
      '</button>' +
      '<button class="full" onclick="resolveStory114(1)">' +
        '지나간 일로 두고 지금 일정에 집중한다' +
        '<small class="story-hint220">큰 변동 없음 · 스트레스 소폭 완화</small>' +
      '</button>' +
    '</section>';
  }
  return '<section class="panel event-dialog">' +
    '<div class="tag">CAREER STORY · ' + esc(x.label) + '</div>' +
    '<h2>' + esc(x.title) + '</h2>' +
    '<p>' + esc(x.desc) + '</p>' +
    '<button class="primary full" onclick="resolveStory114(0)">' +
      esc(x.accept) +
      (x.hintA ? '<small class="story-hint220">' + esc(x.hintA) + '</small>' : '') +
    '</button>' +
    '<button class="full" onclick="resolveStory114(1)">' +
      esc(x.reject) +
      (x.hintB ? '<small class="story-hint220">' + esc(x.hintB) + '</small>' : '') +
    '</button>' +
  '</section>';
}

/* 2단계 동적 판정: 기본 랜덤(-10~+10) + 12% 돌발 변수 */
function evalStoryTier220(group, skillIdx) {
  const target = STORY_DIFF220[group] ?? 40;
  const skill = G.s[skillIdx] || 0;
  const condMod = (G.st[4] < 40 ? -10 : G.st[4] < 60 ? -4 : 0) + (G.st[5] > 75 ? -10 : G.st[5] > 55 ? -4 : 0);
  const repMod = Math.round(((G.st[3] || 50) - 50) * 0.12) + (G.term ? Math.round(((G.agencyTrust75 ?? 65) - 65) * 0.1) : 0);
  const score = skill + condMod + repMod + rnd(-10, 10);
  let tier = score >= target + 18 ? 3 : score >= target - 2 ? 2 : score >= target - 16 ? 1 : 0;
  let twist = 0;
  if (Math.random() < 0.12) {
    twist = Math.random() < 0.5 ? 1 : -1;
    tier = clamp(tier + twist, 0, 3);
  }
  return { tier, twist };
}

function plantSeed220(x, choice, outcome) {
  const prob = x.type === 'butterfly' ? 1 : (choice === 'accept' ? 0.30 : 0.20);
  if (Math.random() >= prob) return;
  if (G.eventSeeds220.some(s => s.id === x.id)) return;
  G.eventSeeds220.push({
    id: x.id, choice, outcome,
    plantedAt: period(), dueAt: period() + rnd(2, 8) / 2,
    done: false, debutOnly: ['dream', 'trainee'].includes(x.group)
  });
}

function resolveStoryBefore131(i) {
  storyPendingNormalize220();
  const x = G.storyPending114;
  if (!x) return;
  G.storyPending114 = null;
  storyInit220();
  const old = [...G.s], os = [...G.st], p = period();
  const ex = x.extra || {};
  let desc = '', title = x.title;

  /* 1) 나비효과 씨앗 발동 처리 */
  if (x.follow) {
    const seed = x.seed220;
    const realSeed = G.eventSeeds220.find(s => s.id === x.id && !s.done);
    if (realSeed) realSeed.done = true;
    title = '지난 선택의 여파 · ' + x.title;
    const fu = storyFollowData225(x, seed || {});
    if (fu) {
      let r;
      if (i === 1) r = fu.skip;
      else {
        const inSlump = G.growth128?.phase === 'slump' || G.st[4] < 40 || G.st[5] > 75;
        const strong = (G.debut && G.st[0] >= 50) || G.growth128?.phase === 'surge' || G.st[3] >= 65;
        const goodProb = strong && !inSlump ? 0.72 : inSlump ? 0.32 : 0.55;
        r = Math.random() < goodProb ? fu.good : fu.bad;
      }
      desc = r.msg + applyFollowFx225(r.fx);
    } else if (i === 1) {
      G.st[5] = clamp(G.st[5] - 2);
      desc = '지나간 일에 연연하지 않고 담담히 현재 일정에 집중했습니다.';
    } else {
      const inSlump = G.growth128?.phase === 'slump' || G.st[4] < 40 || G.st[5] > 75;
      const strong = (G.debut && G.st[0] >= 50) || G.growth128?.phase === 'surge' || G.st[3] >= 65;
      const goodProb = strong && !inSlump ? 0.72 : inSlump ? 0.32 : 0.55;
      const isGood = Math.random() < goodProb;
      const wasAccept = seed?.choice !== 'reject';
      const fPool = wasAccept ? x.followA : x.followB;
      desc = Array.isArray(fPool) ? fPool[isGood ? 0 : 1] : (fPool || '과거의 선택이 예상치 못한 형태로 돌아왔습니다.');
      if (isGood) {
        G.s[x.skill] = grow(x.skill, 1, 1);
        G.st[3] = clamp(G.st[3] + 2);
        G.st[1] = clamp(G.st[1] + 1);
        if (G.debut) G.st[0] = clamp(G.st[0] + 1);
        G.st[5] = clamp(G.st[5] - 2);
      } else {
        G.st[5] = clamp(G.st[5] + 3);
        if (G.debut) G.st[1] = clamp(G.st[1] - 1);
        else G.s[x.skill] = grow(x.skill, 1, 1);
      }
    }
    G.history.unshift(G.age + '세 ' + quarterLabel111(G.half) + ' · ' + title + ' · ' + desc);
    G.popupResult = { title, desc, changes: changes(old, os) };
    save(); render();
    return;
  }

  /* 2) 일반 이벤트 처리 */
  G.storySeen114[x.id] = p;
  const isVersus = x.type === 'versus';
  const choiceKey = i === 0 ? 'accept' : 'reject';

  if (i === 0 || isVersus) {
    const skillIdx = (i === 1 && isVersus) ? x.skillB : x.skill;
    const { tier, twist } = evalStoryTier220(x.group, skillIdx);
    const outArr = (i === 1 && isVersus) ? x.outcomesB : x.outcomesA;
    desc = outArr[tier] || outArr[2];
    if (twist > 0) desc += ' ' + pick(TWIST_UP220);
    else if (twist < 0) desc += ' ' + pick(TWIST_DOWN220);

    const early = !G.debut;
    /* 위기·회복 이벤트 수락(회복 선택) */
    if (ex.riskHeal && i === 0) {
      G.st[4] = clamp(G.st[4] + (tier >= 2 ? 5 : 3));
      G.st[5] = clamp(G.st[5] - (tier >= 2 ? 6 : 4));
      if (tier === 3) G.s[9] = grow(9, 1, 1);
    } else {
      /* 4단계 기본 수치 적용 */
      if (tier === 3) {
        G.s[skillIdx] = grow(skillIdx, 2, 2);
        if (early) {
          G.st[3] = clamp(G.st[3] + 2);
          G.st[5] = clamp(G.st[5] - 2);
        } else {
          G.st[3] = clamp(G.st[3] + 2);
          G.st[1] = clamp(G.st[1] + 2);
          fanGain88(Math.max(40, Math.round(G.fans * 0.0025)), x.group === 'global' ? [0, 2, 2, 1, 1] : [1, 0, 0, 0, 0]);
        }
      } else if (tier === 2) {
        G.s[skillIdx] = grow(skillIdx, 1, 1);
        G.st[3] = clamp(G.st[3] + 1);
        if (G.debut && (ex.fanBoost || x.group === 'global')) {
          fanGain88(Math.max(20, Math.round(G.fans * 0.0012)), x.group === 'global' ? [0, 2, 2, 1, 1] : [1, 0, 0, 0, 0]);
        }
      } else if (tier === 1) {
        G.st[5] = clamp(G.st[5] + 2);
        if (x.group === 'life' || x.group === 'people') G.st[5] = clamp(G.st[5] - 3);
      } else {
        G.st[5] = clamp(G.st[5] + 4);
        G.st[4] = clamp(G.st[4] - 1);
        if (!early) {
          G.st[3] = clamp(G.st[3] - 1);
          G.st[1] = clamp(G.st[1] - 1);
        }
      }
      /* 특수 효과 합산 */
      if (ex.healthCost) G.st[4] = clamp(G.st[4] - ex.healthCost);
      if (ex.workMode && i === 0) G.life38 = 'work';
      if (ex.lifeHeal) { G.st[4] = clamp(G.st[4] + 2); G.st[5] = clamp(G.st[5] - 3); }
      if (x.group === 'people' || x.group === 'life') G.st[5] = clamp(G.st[5] - 2);
      if (ex.fee && tier >= 2 && G.debut) {
        const fee = Math.round((15 + G.st[0]) * categoryShare112(G.dealShare ?? 0.8, 'ad'));
        G.cash += fee;
        desc += ' (개인 정산 ' + fmt(fee) + ')';
      }
      if (ex.rival && G.rivals?.length) {
        const z = G.rivals[0];
        z.relation = clamp((z.relation || 0) + (tier >= 2 ? 3 : tier === 1 ? 1 : -1), -100, 100);
      }
      if (x.group === 'agency') {
        const deltaTrust = tier >= 2 ? 2 : tier === 1 ? 0 : -1;
        G.agencyTrust75 = clamp((G.agencyTrust75 ?? 65) + deltaTrust);
        G.agencyStanding111 = clamp((G.agencyStanding111 || 0) + (tier >= 2 ? 2 : tier === 0 ? -2 : 0), -30, 20);
      }
      if (!G.debut && G.term && (ex.team || ex.rep)) {
        const z = traineeRelations122();
        if (ex.team) z.team = clamp(z.team + (tier >= 2 ? 4 : tier === 1 ? 1 : -2));
        if (ex.rep) z.reputation = clamp(z.reputation + (tier >= 2 ? 3 : tier === 1 ? 0 : -2));
      }
    }
    plantSeed220(x, choiceKey, tier);
  } else {
    /* 일반 거절 처리 (변화 없음 제거) */
    desc = x.rejectMsg || '기존 계획을 유지했습니다.';
    if (x.group === 'risk') {
      G.st[5] = clamp(G.st[5] + 3);
      G.st[4] = clamp(G.st[4] - 1);
    } else if (x.type === 'relation') {
      G.st[5] = clamp(G.st[5] - 1);
      if (x.group === 'agency') {
        G.agencyTrust75 = clamp((G.agencyTrust75 ?? 65) + (ex.agencyRisk ? 1 : -1));
        G.agencyStanding111 = clamp((G.agencyStanding111 || 0) - 1, -30, 20);
      } else if (!G.debut && G.term && (ex.team || ex.rep)) {
        const z = traineeRelations122();
        if (ex.team) z.team = clamp(z.team - 3);
        if (ex.rep) z.reputation = clamp(z.reputation - 2);
      } else {
        G.st[3] = clamp(G.st[3] - 1);
      }
    } else {
      /* cost / butterfly 거절 -> 컨디션 회복 */
      G.st[4] = clamp(G.st[4] + 1);
      G.st[5] = clamp(G.st[5] - 2);
    }
    plantSeed220(x, 'reject', 2);
  }

  const tierTag = (i === 0 || isVersus) ? '' : '';
  G.history.unshift(G.age + '세 ' + quarterLabel111(G.half) + ' · ' + title + ' · ' + desc);
  G.popupResult = { title, desc, changes: changes(old, os) };
  save(); render();
}
