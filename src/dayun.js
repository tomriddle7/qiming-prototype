/** 천간 (Heavenly Stems) */
export const HEAVENLY_STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
/** 천간 한자 */
export const HEAVENLY_STEMS_HANJA = [
    '甲',
    '乙',
    '丙',
    '丁',
    '戊',
    '己',
    '庚',
    '辛',
    '壬',
    '癸',
];
/** 지지 (Earthly Branches) */
export const EARTHLY_BRANCHES = [
    '자',
    '축',
    '인',
    '묘',
    '진',
    '사',
    '오',
    '미',
    '신',
    '유',
    '술',
    '해',
];
/** 지지 한자 */
export const EARTHLY_BRANCHES_HANJA = [
    '子',
    '丑',
    '寅',
    '卯',
    '辰',
    '巳',
    '午',
    '未',
    '申',
    '酉',
    '戌',
    '亥',
];

const SOLAR_TERM_BASE = [
    5.4055, 20.12, 3.87, 18.73, 5.63, 20.646, 4.81, 20.1, 5.52, 21.04, 5.678, 21.37, 7.108, 22.83,
    7.5, 23.13, 7.646, 23.042, 8.318, 23.438, 7.438, 22.36, 7.18, 21.94,
];

const getSolarTermDate = (year, termIndex) => {
    const century = Math.floor(year / 100);
    const yearInCentury = year % 100;
    const termCoeff = 0.2422;
    const leapYearAdjust = Math.floor(yearInCentury / 4) - Math.floor(century / 4);
    const day = Math.floor(SOLAR_TERM_BASE[termIndex] + termCoeff * yearInCentury - Math.floor(yearInCentury / 4));
    const month = Math.floor(termIndex / 2);
    return new Date(year, month, day);
};

/**
 * 월주 계산 (절기 기준)
 */
export const getMonthPillar = (year, month, day) => {
    const date = new Date(year, month - 1, day);
    // 입춘 기준으로 연도 조정
    const lichunDate = getSolarTermDate(year, 2); // 입춘은 3번째 절기 (0-indexed)
    let adjustedYear = year;
    if (date < lichunDate) {
        adjustedYear = year - 1;
    }
    // 절기 기준으로 월 계산
    let solarTermMonth = 0;
    for (let i = 0; i < 24; i += 2) {
        const termDate = getSolarTermDate(adjustedYear, i);
        if (date >= termDate) {
            solarTermMonth = Math.floor(i / 2) + 1;
        }
        else {
            break;
        }
    }
    // 월주 천간 계산 (오행 순환 공식)
    const yearStem = (adjustedYear - 4) % 10;
    const yearStemMod5 = yearStem % 5;
    const monthStemIndex = (yearStemMod5 * 2 + solarTermMonth + 1) % 10;
    // 월주 지지 맵핑
    const MONTH_BRANCHES = {
        1: '인',
        2: '묘',
        3: '진',
        4: '사',
        5: '오',
        6: '미',
        7: '신',
        8: '유',
        9: '술',
        10: '해',
        11: '자',
        12: '축',
    };
    return {
        heavenlyStem: HEAVENLY_STEMS[monthStemIndex],
        earthlyBranch: MONTH_BRANCHES[solarTermMonth] || '인',
    };
};

export const getDayun = (year, month, day, gender) => {
    let direction = 0;
    // 순행&역행 결정.
    if (Number(year) % 2 === 0) {
        if (gender === 'male') direction = 1
        else direction = -1
    } else {
        if (gender === 'male') direction = -1
        else direction = 1
    }

    const date = new Date(year, month - 1, day);
    // 입춘 기준으로 연도 조정
    const lichunDate = getSolarTermDate(year, 2); // 입춘은 3번째 절기 (0-indexed)
    let adjustedYear = year;
    if (date < lichunDate) {
        adjustedYear = year - 1;
    }
    // 절기 기준으로 월 계산
    // let solarTermMonth = 0;
    let dayun = 0;
    for (let i = 0; i < 24; i += 2) {
        const termDate = getSolarTermDate(adjustedYear, i);
        if (date >= termDate) {
            dayun = (date - termDate) / (1000 * 60 * 60 * 24);
        }
        else {
            if (direction === 1) {
                console.log(termDate)
                dayun = (termDate - date) / (1000 * 60 * 60 * 24);
            }

            else console.log(getSolarTermDate(adjustedYear, i-2))
            break;
        }
    }
    console.log('날짜수', dayun);
    return {
        dayun: Math.round((dayun) / 3),
        direction: direction === 1 ? '순행' : '역행'
    };
};