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

function storyEligible220(x) {
  if (G.storySeen114[x.id] != null) return false;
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
  const due = G.eventSeeds220.find(s => s.dueAt <= p && (!s.debutOnly || G.debut));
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

function storyPanel114() {
  storyPendingNormalize220();
  const x = G.storyPending114;
  if (!x) return '';
  if (x.follow) {
    const s = x.seed220 || {};
    const wasAccept = s.choice !== 'reject';
    const sub = wasAccept
      ? '과거에 받아들였던 선택이 시간이 흘러 다시 돌아왔습니다.'
      : '과거에 거절하거나 다른 길을 택했던 일이 시간이 흘러 다시 영향을 미칩니다.';
    return '<section class="panel event-dialog">' +
      '<div class="tag">BUTTERFLY EFFECT · ' + esc(x.label) + '</div>' +
      '<h2>다시 돌아온 선택 · ' + esc(x.title) + '</h2>' +
      '<p>' + esc(sub) + '</p>' +
      '<button class="primary full" onclick="resolveStory114(0)">' +
        '결과를 확인하고 대응한다' +
        '<small class="story-hint220">현재 명성·컨디션·성장 흐름에 따라 호재 또는 자극으로 작용합니다</small>' +
      '</button>' +
      '<button class="full" onclick="resolveStory114(1)">' +
        '담담히 넘기고 지금 일정에 집중한다' +
        '<small class="story-hint220">큰 변동 없이 마음을 다잡습니다 (스트레스 소폭 완화)</small>' +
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
    title = '다시 돌아온 선택 · ' + x.title;
    if (i === 1) {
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
