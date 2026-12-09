/* ROAD TO GRAMMY v1.26.0 — SNS 콘텐츠 제작 · 경연대회 참가 결과
   결과 4단계: 대박(바이럴·밈 / 우승) · 반응 좋음(입상) · 무난 · 역풍(악플·논란 / 혹평)
   - 대박: 팬·명성 즉시 상승 + 화제 지수 상승 + 방송·행사 섭외 이벤트(수락/거절)
   - 반응 좋음: 팬 소폭 증가 + 화제 지수 소폭 상승 (경연은 입상 상금)
   - 역풍: 대응 선택 이벤트(해명 / 사과 / 무대응)
   화제 지수(G.buzz225, 0~100)는 분기마다 40%씩 식고, 높을수록 방송·광고 섭외(데뷔 후)와
   소속사 연락(데뷔 전) 확률이 올라간다. 데뷔 전과 데뷔 후는 규모만 다르다. */

const BUZZ_TEXT225 = {
  sns: {
    hit: [
      '올린 짧은 영상의 한 장면이 밈이 되어 커뮤니티와 숏폼에 퍼졌습니다.',
      '챌린지 영상이 따라 하기 열풍을 일으키며 조회수가 폭발했습니다.',
      '무심코 한 말 한마디가 유행어가 되어 여기저기서 패러디되고 있습니다.'
    ],
    good: [
      '꾸준히 올린 콘텐츠가 반응을 얻으며 구독자가 늘었습니다.',
      '팬들이 영상을 퍼 나르며 새로운 사람들이 관심을 보이기 시작했습니다.'
    ],
    flat: ['콘텐츠를 올렸지만 큰 반응 없이 지나갔습니다.'],
    bad: [
      { t: '무리한 설정 논란', d: '영상 속 장난이 선을 넘었다는 지적이 나오며 악플이 쏟아지고 있습니다.' },
      { t: '말실수 논란', d: '라이브 방송 중 한 발언이 짧게 잘려 퍼지면서 비난이 커지고 있습니다.' },
      { t: '성의 없는 콘텐츠 비판', d: '최근 영상이 대충 만든 것 같다는 반응과 함께 조롱 섞인 댓글이 늘고 있습니다.' }
    ]
  },
  contest: {
    hit: [
      '경연대회에서 우승했습니다. 무대 영상이 화제가 되며 이름이 알려지기 시작했습니다.',
      '경연대회 우승 무대가 레전드 무대로 회자되며 여러 곳에서 공유되고 있습니다.'
    ],
    good: [
      '경연대회에서 입상했습니다. 심사위원들에게 좋은 평가를 받았습니다.',
      '본선 무대가 좋은 반응을 얻으며 입상했습니다.'
    ],
    flat: ['경연대회에 참가했지만 입상하지 못했습니다. 무대 경험을 쌓았습니다.'],
    bad: [
      { t: '편파 심사 논란', d: '예상보다 높은 순위를 받으면서 실력에 비해 과대평가됐다는 논란이 일고 있습니다.' },
      { t: '무대 실수 혹평', d: '본선 무대에서 큰 실수가 나왔고, 실수 장면이 퍼지며 혹평이 이어지고 있습니다.' },
      { t: '태도 논란', d: '대기실에서 찍힌 짧은 영상이 퍼지며 태도가 좋지 않다는 비난을 받고 있습니다.' }
    ]
  }
};

const BUZZ_OFFERS225 = {
  sns: {
    debut: [['예능 게스트 섭외', '화제가 된 장면을 보고 예능 프로그램 제작진이 게스트 출연을 요청했습니다.'], ['라디오 게스트 섭외', '밈을 재미있게 본 라디오 PD가 게스트 출연을 제안했습니다.'], ['숏폼 광고 섭외', '한 브랜드가 유행 중인 장면을 활용한 단발성 숏폼 광고를 제안했습니다.']],
    pre: [['웹 예능 출연 제안', '영상을 본 웹 예능 제작진이 출연을 제안했습니다.'], ['지역 방송 인터뷰', '지역 방송국이 화제의 지망생으로 짧은 인터뷰를 요청했습니다.']]
  },
  contest: {
    debut: [['음악 예능 출연 섭외', '우승 무대를 본 음악 예능 제작진이 출연을 요청했습니다.'], ['축제 무대 섭외', '여러 대학 축제에서 우승 무대를 그대로 보여 달라며 섭외가 들어왔습니다.']],
    pre: [['지역 축제 무대 초청', '지역 축제 주최 측이 우승 무대를 다시 보여 달라며 초청했습니다.'], ['지역 방송 인터뷰', '지역 방송국이 경연대회 우승자 인터뷰를 요청했습니다.']]
  }
};

function buzzScore225(kind) {
  const s = G.s, st = G.st;
  let base = kind === 'sns'
    ? s[3] * .35 + s[7] * .30 + s[2] * .20 + s[9] * .15
    : s[0] * .35 + s[1] * .25 + s[5] * .25 + s[9] * .15;
  base += (st[4] - 60) * .08 - Math.max(0, st[5] - 60) * .12;
  return clamp(Math.round(base), 0, 100);
}

function buzzFanGain225(big) {
  const f = G.fans || 0;
  if (!G.debut) return big ? rnd(200, 800) : rnd(30, 120);
  return big ? Math.max(300, Math.round(f * rnd(8, 15) / 100)) : Math.max(80, Math.round(f * rnd(2, 4) / 100));
}

/* 분기 정산 중 호출. 결과 문구는 notes에, 섭외·논란은 이벤트로 남긴다. */
function buzzResult225(f, notes) {
  const kind = f === 11 ? 'sns' : 'contest', T = BUZZ_TEXT225[kind], score = buzzScore225(kind);
  const pHit = clamp((score - 40) * .45 + 6, 3, 30), pBad = clamp(18 - (score - 40) * .2 + Math.max(0, G.st[5] - 70) * .3, 5, 28), pGood = 30;
  const r = Math.random() * 100;
  const tier = r < pHit ? 'hit' : r < pHit + pBad ? 'bad' : r < pHit + pBad + pGood ? 'good' : 'flat';
  const label = kind === 'sns' ? 'SNS 콘텐츠' : '경연대회';
  if (tier === 'hit') {
    const fans = buzzFanGain225(true);
    G.fans = (G.fans || 0) + fans;
    if (G.debut) G.st[0] = clamp(G.st[0] + rnd(3, 6));
    G.st[1] = clamp(G.st[1] + 2);
    G.buzz225 = clamp((G.buzz225 || 0) + 40);
    let prize = 0;
    if (kind === 'contest') { prize = G.debut ? rnd(300, 800) : rnd(100, 300); G.cash += prize; }
    notes.push(label + ' 대박 · ' + pick(T.hit) + ' · 팬 +' + fans.toLocaleString() + '명' + (prize ? ' · 우승 상금 ' + fmt(prize) : '') + ' · 화제 지수 ' + G.buzz225);
    const pool = BUZZ_OFFERS225[kind][G.debut ? 'debut' : 'pre'], o = pick(pool);
    G.buzzEvent225 = { type: 'offer', kind, title: o[0], desc: o[1], p: period() };
  } else if (tier === 'good') {
    const fans = buzzFanGain225(false);
    G.fans = (G.fans || 0) + fans;
    if (G.debut) G.st[0] = clamp(G.st[0] + 1);
    G.buzz225 = clamp((G.buzz225 || 0) + 15);
    let prize = 0;
    if (kind === 'contest') { prize = G.debut ? rnd(100, 300) : rnd(30, 100); G.cash += prize; }
    notes.push(label + ' 반응 좋음 · ' + pick(T.good) + ' · 팬 +' + fans.toLocaleString() + '명' + (prize ? ' · 입상 상금 ' + fmt(prize) : ''));
  } else if (tier === 'bad') {
    const b = pick(T.bad);
    G.st[5] = clamp(G.st[5] + 4);
    notes.push(label + ' 역풍 · ' + b.t);
    G.buzzEvent225 = { type: 'backlash', kind, title: b.t, desc: b.d, p: period() };
  } else {
    notes.push(label + ' · ' + T.flat[0]);
  }
}

function buzzDecay225() { if (G.buzz225) G.buzz225 = Math.round(G.buzz225 * .6); }

function buzzPanel225() {
  const e = G.buzzEvent225, label = e.kind === 'sns' ? 'SNS 콘텐츠' : '경연대회';
  if (e.type === 'offer') {
    return '<section class="panel event-dialog"><div class="tag">' + label + ' · 화제의 주인공</div><h2>' + esc(e.title) + '</h2><p>' + esc(e.desc) + '</p>' +
      '<button class="primary full" onclick="buzzChoose225(0)">섭외를 수락한다</button>' +
      '<button class="full" onclick="buzzChoose225(1)">정중히 거절하고 지금 일정에 집중한다</button></section>';
  }
  return '<section class="panel event-dialog"><div class="tag">' + label + ' · 역풍</div><h2>' + esc(e.title) + '</h2><p>' + esc(e.desc) + '</p><p class="muted">어떻게 대응할까요?</p>' +
    '<button class="full" onclick="buzzChoose225(0)">사실관계를 설명하며 해명한다</button>' +
    '<button class="full" onclick="buzzChoose225(1)">변명 없이 사과한다</button>' +
    '<button class="full" onclick="buzzChoose225(2)">대응하지 않고 지나가길 기다린다</button></section>';
}

function buzzChoose225(j) {
  const e = G.buzzEvent225;
  if (!e) return;
  const old = [...G.s], os = [...G.st], cash0 = G.cash, fans0 = G.fans || 0;
  let title, desc;
  if (e.type === 'offer') {
    if (j === 0) {
      const fee = G.debut ? Math.round(80 + G.st[0] * rnd(6, 10)) : rnd(20, 60);
      G.cash += fee;
      const fans = buzzFanGain225(false);
      G.fans = fans0 + fans;
      if (G.debut) G.st[0] = clamp(G.st[0] + 2);
      G.s[e.kind === 'sns' ? 7 : 3] = grow(e.kind === 'sns' ? 7 : 3, 1, 1);
      G.st[4] = clamp(G.st[4] - 2); G.st[5] = clamp(G.st[5] + 3);
      G.buzz225 = clamp((G.buzz225 || 0) + 10);
      title = e.title + ' · 수락';
      desc = '화제가 이어지며 출연이 좋은 반응을 얻었습니다. 출연료 ' + fmt(fee) + ' · 팬 +' + fans.toLocaleString() + '명';
    } else {
      G.st[5] = clamp(G.st[5] - 1);
      title = e.title + ' · 거절';
      desc = '제안을 정중히 거절하고 지금 일정에 집중했습니다.';
    }
  } else {
    const rep = G.st[3], like = G.st[1];
    if (j === 0) {
      if (Math.random() < clamp(.35 + (rep - 50) / 100 + (like - 50) / 200, .15, .8)) {
        G.st[1] = clamp(G.st[1] - 1); G.st[5] = clamp(G.st[5] - 2);
        title = '해명 · 오해가 풀렸습니다'; desc = '차분한 해명이 받아들여지며 논란이 빠르게 가라앉았습니다.';
      } else {
        G.st[1] = clamp(G.st[1] - 5); G.st[3] = clamp(G.st[3] - 3); G.st[5] = clamp(G.st[5] + 5);
        title = '해명 · 오히려 역풍'; desc = '해명이 변명으로 받아들여지며 비난이 더 커졌습니다.';
      }
    } else if (j === 1) {
      G.st[1] = clamp(G.st[1] - 2); G.st[3] = clamp(G.st[3] + 1); G.st[5] = clamp(G.st[5] + 3);
      title = '사과 · 논란 진정'; desc = '빠른 사과로 논란은 진정됐지만 마음고생이 컸습니다.';
    } else {
      if (Math.random() < .5) {
        G.st[5] = clamp(G.st[5] + 2);
        title = '무대응 · 조용히 잊혔습니다'; desc = '시간이 지나며 관심이 다른 곳으로 옮겨 갔습니다.';
      } else {
        const lost = Math.round(fans0 * .03);
        G.fans = Math.max(0, fans0 - lost);
        G.st[1] = clamp(G.st[1] - 5); G.st[5] = clamp(G.st[5] + 6);
        title = '무대응 · 논란 확산'; desc = '침묵이 길어지며 논란이 커졌습니다.' + (lost ? ' 팬 −' + lost.toLocaleString() + '명' : '');
      }
    }
    G.buzz225 = Math.round((G.buzz225 || 0) * .5);
  }
  G.history.unshift(G.age + '세 ' + quarterLabel111(G.half) + ' · ' + title + ' · ' + desc);
  G.buzzEvent225 = null;
  const ch = changes(old, os);
  if (G.cash !== cash0) ch.push(['현금 (만원)', G.cash - cash0]);
  G.popupResult = { title, desc, changes: ch };
  save(); render();
}

function renderBuzz225() {
  if (!G || !G.buzzEvent225 || G.end || G.popupResult || G.halfSummary || document.querySelector('.event-overlay')) return;
  const d = document.createElement('div');
  d.className = 'event-overlay';
  d.innerHTML = buzzPanel225();
  $('app').appendChild(d);
}
