/* eslint-disable no-unused-vars */
import { hanja_givenname } from './assets/hanja_givenname.json';
import { male_name } from './assets/name_list_male.json';
import { female_name } from './assets/name_list_female.json';
import { bad_name } from './assets/name_bad_list.json';

const chosungArr = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const jungseongArr = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
const jongseongArr = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const proWuXing = {
  木: ['ㄱ', 'ㅋ'],
  火: ['ㄴ', 'ㄷ', 'ㄹ', 'ㅌ'],
  土: ['ㅇ', 'ㅎ'],
  金: ['ㅅ', 'ㅈ', 'ㅊ'],
  水: ['ㅁ', 'ㅂ', 'ㅍ'],
};

const sangsaengMap = {
    木: ['木', '火', '水'],
    火: ['火', '土', '木'],
    土: ['土', '金', '火'],
    金: ['金', '水', '土'],
    水: ['水', '木', '金']
};

const wordObj = {
    ㄱ: ['가', '각', '간', '갈', '감', '갑', '강', '개', '객', '갱', '갹', '거', '건', '걸', '검', '겁', '게', '격', '견', '결', '겸', '경', '계', '고', '곡', '곤', '골', '공', '곶', '과', '곽', '관', '괄', '광', '괘', '괴', '괵', '굉', '교', '구', '국', '군', '굴', '궁', '권', '궐', '궤', '귀', '규', '균', '귤', '극', '근', '글', '금', '급', '긍', '기', '긴', '길', '김'],
    ㄲ: ['끽'],
    ㄴ: ['나', '낙', '난', '날', '남', '납', '낭', '내', '녀', '녁', '년', '녈', '념', '녑', '녕', '노', '농', '놜', '뇌', '뇨', '누', '눈', '눌', '뉴', '뉵', '늘', '능', '니', '닉', '닐'],
    ㄷ: ['다', '단', '달', '담', '답', '당', '대', '댁', '덕', '도', '독', '돈', '돌', '동', '두', '둔', '둘', '득', '등'],
    ㄸ: [],
    ㄹ: ['라', '락', '란', '랄', '람', '랍', '랑', '래', '랭', '략', '량', '려', '력', '련', '렬', '렴', '렵', '령', '례', '로', '록', '론', '롱', '뢰', '료', '룡', '루', '류', '륙', '륜', '률', '륭', '륵', '름', '릉', '리', '린', '림', '립'],
    ㅁ: ['마', '막', '만', '말', '망', '매', '맥', '맹', '멱', '면', '멸', '명', '몌', '모', '목', '몰', '몽', '묘', '무', '묵', '문', '물', '미', '민', '밀'],
    ㅂ: ['박', '반', '발', '방', '배', '백', '번', '벌', '범', '법', '벽', '변', '별', '병', '보', '복', '본', '볼', '봉', '부', '북', '분', '불', '붕', '비', '빈', '빙'],
    ㅃ: [],
    ㅅ: ['사', '삭', '산', '살', '삼', '삽', '상', '새', '색', '생', '서', '석', '선', '설', '섬', '섭', '성', '세', '소', '속', '손', '솔', '송', '쇄', '쇠', '수', '숙', '순', '술', '숭', '쉬', '슬', '습', '승', '시', '식', '신', '실', '심', '십'],
    ㅆ: ['쌍', '씨'],
    ㅇ: ['아', '악', '안', '알', '암', '압', '앙', '애', '액', '앵', '야', '약', '양', '어', '억', '언', '얼', '엄', '업', '에', '엔', '여', '역', '연', '열', '염', '엽', '영', '예', '오', '옥', '온', '올', '옹', '와', '완', '왈', '왕', '왜', '외', '요', '욕', '용', '우', '욱', '운', '울', '웅', '원', '월', '위', '유', '육', '윤', '율', '융', '은', '을', '음', '읍', '응', '의', '이', '익', '인', '일', '임', '입', '잉'],
    ㅈ: ['자', '작', '잔', '잠', '잡', '장', '재', '쟁', '저', '적', '전', '절', '점', '접', '정', '제', '조', '족', '존', '졸', '종', '좌', '죄', '주', '죽', '준', '줄', '중', '즉', '즐', '즙', '증', '지', '직', '진', '질', '짐', '집', '징'],
    ㅉ: [],
    ㅊ: ['차', '착', '찬', '찰', '참', '창', '채', '책', '처', '척', '천', '철', '첨', '첩', '청', '체', '초', '촉', '촌', '총', '촬', '최', '추', '축', '춘', '출', '충', '췌', '취', '측', '층', '치', '칙', '친', '칠', '침', '칩', '칭'],
    ㅋ: ['쾌'],
    ㅌ: ['타', '탁', '탄', '탈', '탐', '탑', '탕', '태', '택', '탱', '터', '토', '톤', '통', '퇴', '투', '퉁', '특', '틈'],
    ㅍ: ['파', '판', '팔', '패', '팽', '퍅', '편', '폄', '평', '폐', '포', '폭', '표', '품', '풍', '피', '픽', '필', '핍'],
    ㅎ: ['하', '학', '한', '할', '함', '합', '항', '해', '핵', '행', '향', '허', '헌', '헐', '험', '혁', '현', '혈', '혐', '협', '형', '혜', '호', '혹', '혼', '홀', '홍', '화', '확', '환', '활', '황', '회', '획', '횡', '효', '후', '훈', '훌', '훙', '훤', '훼', '휘', '휴', '휵', '휼', '흉', '흑', '흔', '흘', '흠', '흡', '흥', '희', '히', '힐']
};

const forbiddenHanja = new Set(['愛', '終', '美', '龍', '冬', '地', '石']);
const suri81 = new Set([7, 8, 11, 13, 15, 16, 17, 18, 21, 23, 24, 25, 31, 32, 33, 35, 37, 38, 39]);
const VARIANT_STATUS_REGEX = /속자|약자|간체자|고자|와자/;

const DEFAULT_FILTER_STEPS = [
  {
    topPopularNames: 200,
    minKoreanUsage: 15000,
    minHanjaUsage: 500,
    excludeVariants: true,
    requirePrimary: true,
  },
  {
    topPopularNames: 400,
    minKoreanUsage: 5000,
    minHanjaUsage: 300,
    excludeVariants: true,
    requirePrimary: true,
  },
  {
    topPopularNames: 800,
    minKoreanUsage: 1000,
    minHanjaUsage: 100,
    excludeVariants: true,
    requirePrimary: false,
  },
  {
    topPopularNames: null,
    minKoreanUsage: 0,
    minHanjaUsage: 0,
    excludeVariants: false,
    requirePrimary: false,
  },
];

/**
 * 호환 한자(예: 金 U+F90A)를 표준 한자(金 U+91D1)로 정규화한다.
 */
const normalizeElement = (el) => (el ? el.normalize('NFKC') : '');

const buildSortedNames = (list) => list.map((item) => item.name);

const SORTED_MALE_NAMES = buildSortedNames(male_name);
const SORTED_FEMALE_NAMES = buildSortedNames(female_name);

const exactBadNames = new Set();
const badPatterns = [];

for (const item of bad_name) {
  if (item.includes('*')) {
    let pattern = item
      .replace(/\*/g, '.*')
      .replace(/([+?^${}()|[\]/\\])/g, '\\$1');

    if (!item.startsWith('*')) pattern = '^' + pattern;
    if (!item.endsWith('*')) pattern = pattern + '$';

    badPatterns.push(new RegExp(pattern));
  } else {
    exactBadNames.add(item);
  }
}

const combinedBadRegex =
  badPatterns.length > 0 ? new RegExp(badPatterns.map((p) => p.source).join('|')) : null;

const getChosung = (str) => {
  if (!str) return null;
  const code = str.codePointAt(0) - 44032;
  if (code < 0 || code >= 11172) return null;
  const chosung = Math.floor(code / (21 * 28));
  return chosungArr[chosung] || null;
};

const getProWuXing = (char) => {
  if (!char) return null;
  for (const [key, value] of Object.entries(proWuXing)) {
    if (value.includes(char)) {
      return key;
    }
  }
  return null;
};

const matchesPhoneticFlow = (surnameSound, givenName) => {
  let prevEl = getProWuXing(getChosung(surnameSound));
  if (!prevEl) return false;

  for (const char of Array.from(givenName)) {
    const currEl = getProWuXing(getChosung(char));
    if (!currEl || !sangsaengMap[prevEl]?.includes(currEl)) {
      return false;
    }
    prevEl = currEl;
  }

  return true;
};

/**
 * 부족 오행 및 인용 횟수 기준을 반영해 음절별 한자 Map을 생성한다.
 */
const createDynamicWuXingMap = (favorableElements, options = {}) => {
  const favorableSet = new Set(favorableElements.map(normalizeElement).filter(Boolean));
  const { minKoreanUsage = 0, minHanjaUsage = 0, excludeVariants = false } = options;

  const map = new Map();

  for (const hanja of hanja_givenname) {
    if (hanja.is_dictionary !== 'Y') continue;
    if (forbiddenHanja.has(hanja.hanja_char)) continue;
    if (!favorableSet.has(normalizeElement(hanja.resource_five_elements))) continue;
    if ((hanja.usage_count_korean ?? 0) < minKoreanUsage) continue;
    if ((hanja.usage_count_hanja ?? 0) < minHanjaUsage) continue;
    if (
      excludeVariants &&
      hanja.authenticity_status &&
      VARIANT_STATUS_REGEX.test(hanja.authenticity_status)
    ) {
      continue;
    }

    if (!map.has(hanja.naming_sound)) {
      map.set(hanja.naming_sound, []);
    }
    map.get(hanja.naming_sound).push(hanja);
  }

  for (const list of map.values()) {
    list.sort((a, b) => (b.usage_count_hanja ?? 0) - (a.usage_count_hanja ?? 0));
  }

  return map;
};

/**
 * 조합 생성을 위한 Generator (메모리 최적화)
 */
function* cartesianProductGenerator(arrays) {
  function* recursive(index, current) {
    if (index === arrays.length) {
      yield current;
      return;
    }
    for (const item of arrays[index]) {
      yield* recursive(index + 1, [...current, item]);
    }
  }
  yield* recursive(0, []);
}

/**
 * 음양 조화 체크 함수
 * @param {number[]} strokes 성씨와 이름을 포함한 획수 배열
 * @returns {boolean} 조화가 맞으면 true
 */
const checkYinYang = (strokes) => {
  const counts = strokes.map((s) => (s % 2 === 0 ? '음' : '양'));
  return new Set(counts).size > 1;
};

const findSurnameObject = (lastName) => {
  const hangul = lastName.hangul;
  const hanja = lastName.hanja;
  const normalizedTarget = hanja.normalize('NFKC');

  return (
    hanja_givenname.find(
      (item) =>
        item.is_dictionary === 'Y' &&
        item.naming_sound === hangul &&
        item.hanja_char === hanja
    ) ||
    hanja_givenname.find(
      (item) =>
        item.is_dictionary === 'Y' &&
        item.naming_sound === hangul &&
        item.hanja_char.normalize('NFKC') === normalizedTarget
    ) ||
    hanja_givenname.find(
      (item) =>
        item.naming_sound === hangul &&
        (item.hanja_char === hanja || item.hanja_char.normalize('NFKC') === normalizedTarget)
    )
  );
};

const runProcessNaming = (lastNameObj, normalizedFavorable, gender, len, stepOptions) => {
  const { topPopularNames, minKoreanUsage, minHanjaUsage, excludeVariants, requirePrimary } =
    stepOptions;

  const primaryElement = normalizedFavorable[0] || '';
  const wuXingMap = createDynamicWuXingMap(normalizedFavorable, {
    minKoreanUsage,
    minHanjaUsage,
    excludeVariants,
  });

  const sortedNames = gender === 'male' ? SORTED_MALE_NAMES : SORTED_FEMALE_NAMES;
  const targetNames = topPopularNames ? sortedNames.slice(0, topPopularNames) : sortedNames;
  const goodNames = [];

  for (const givenName of targetNames) {
    if (givenName.length !== len) continue;
    if (!matchesPhoneticFlow(lastNameObj.naming_sound, givenName)) continue;

    const fullName = lastNameObj.naming_sound + givenName;
    if (exactBadNames.has(fullName)) continue;
    if (combinedBadRegex && combinedBadRegex.test(fullName)) continue;

    const syllablesHanja = Array.from(givenName).map((char) => wuXingMap.get(char));
    if (syllablesHanja.some((list) => !list || list.length === 0)) continue;

    for (const combo of cartesianProductGenerator(syllablesHanja)) {
      const primaryMatchCount = primaryElement
        ? combo.filter((h) => normalizeElement(h.resource_five_elements) === primaryElement).length
        : 0;

      if (requirePrimary && primaryElement && primaryMatchCount < 1) continue;

      const c1 = lastNameObj.original_stroke_count;
      const strokes = combo.map((h) => h.original_stroke_count);

      if (!checkYinYang([c1, ...strokes])) continue;

      const sumGivenStrokes = strokes.reduce((a, b) => a + b, 0);
      const won = sumGivenStrokes;
      const hyung = c1 + strokes[0];
      const lee = c1 + strokes[strokes.length - 1];
      const jung = c1 + sumGivenStrokes;

      if (suri81.has(won) && suri81.has(hyung) && suri81.has(lee) && suri81.has(jung)) {
        const hanjaDetails = combo.map((h) => {
          const usageCountKorean = h.usage_count_korean ?? 0;
          const usageCountHanja = h.usage_count_hanja ?? 0;
          return {
            char: h.hanja_char,
            meaning: h.naming_meaning || '',
            sound: h.naming_sound,
            element: normalizeElement(h.resource_five_elements),
            stroke: h.original_stroke_count,
            usageCountKorean,
            usageCountHanja,
            hanjaShareRatio: usageCountKorean > 0 ? usageCountHanja / usageCountKorean : 0,
          };
        });

        const minKorean = Math.min(...hanjaDetails.map((d) => d.usageCountKorean));
        const avgKorean =
          hanjaDetails.reduce((sum, d) => sum + d.usageCountKorean, 0) / hanjaDetails.length;
        const minHanja = Math.min(...hanjaDetails.map((d) => d.usageCountHanja));
        const avgHanja =
          hanjaDetails.reduce((sum, d) => sum + d.usageCountHanja, 0) / hanjaDetails.length;
        const avgShareRatio =
          hanjaDetails.reduce((sum, d) => sum + d.hanjaShareRatio, 0) / hanjaDetails.length;

        const hanjaScore =
          Math.log1p(minHanja) * 0.55 +
          Math.log1p(avgHanja) * 0.30 +
          primaryMatchCount * 0.35 +
          avgShareRatio * 1.5;

        goodNames.push({
          hangul: fullName,
          givenName,
          hanja: combo.map((h) => h.hanja_char).join(''),
          hanjaDetails,
          strokes: [c1, ...strokes],
          suri: { won, hyung, lee, jung },
          primaryMatchCount,
          minKoreanUsage: minKorean,
          avgKoreanUsage: avgKorean,
          minHanjaUsage: minHanja,
          avgHanjaUsage: avgHanja,
          hanjaScore,
        });
      }
    }
  }

  return goodNames;
};

export const processNaming = (lastName, favorable, gender, len = 2, options) => {
  const lastNameObj = findSurnameObject(lastName);
  if (!lastNameObj) return;

  const normalizedFavorable = favorable.map(normalizeElement).filter(Boolean);

  if (options !== undefined) {
    return runProcessNaming(lastNameObj, normalizedFavorable, gender, len, {
      ...DEFAULT_FILTER_STEPS[0],
      ...options,
    });
  }

  for (const stepOptions of DEFAULT_FILTER_STEPS) {
    const results = runProcessNaming(lastNameObj, normalizedFavorable, gender, len, stepOptions);
    if (results.length > 0) {
      return results;
    }
  }

  return [];
};

export const groupAndRankNames = (results) => {
  const groupedMap = new Map();

  for (const item of results) {
    if (!groupedMap.has(item.hangul)) {
      groupedMap.set(item.hangul, {
        hangul: item.hangul,
        givenName: item.givenName,
        children: [],
      });
    }
    groupedMap.get(item.hangul).children.push(item);
  }

  const groups = [];
  for (const group of groupedMap.values()) {
    group.children.sort(
      (a, b) =>
        b.hanjaScore - a.hanjaScore ||
        b.minHanjaUsage - a.minHanjaUsage ||
        b.avgHanjaUsage - a.avgHanjaUsage
    );

    const best = group.children[0];
    const koreanUsageCounts = best.hanjaDetails.map((d) => d.usageCountKorean);
    const minKoreanUsage = best.minKoreanUsage;
    const avgKoreanUsage = best.avgKoreanUsage;
    const bestHanjaUsage = best.minHanjaUsage;
    const bestAvgHanjaUsage = best.avgHanjaUsage;
    const bestHanjaScore = best.hanjaScore;
    const bestPrimaryMatchCount = best.primaryMatchCount;

    const recommendScore =
      Math.log1p(minKoreanUsage) * 0.35 +
      Math.log1p(avgKoreanUsage) * 0.15 +
      Math.log1p(bestHanjaUsage) * 0.35 +
      Math.log1p(bestAvgHanjaUsage) * 0.15 +
      bestPrimaryMatchCount * 0.35;

    groups.push({
      ...group,
      koreanUsageCounts,
      minKoreanUsage,
      avgKoreanUsage,
      bestHanjaUsage,
      bestAvgHanjaUsage,
      bestHanjaScore,
      bestPrimaryMatchCount,
      recommendScore,
    });
  }

  return groups.sort((a, b) => b.recommendScore - a.recommendScore);
};
