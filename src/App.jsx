import { useMemo, useState } from 'react';
import { DateTime } from 'luxon';
import { createLuxonAdapter } from '@gracefullight/saju/adapters/luxon';
import { getSaju } from '@gracefullight/saju';
import { groupAndRankNames, processNaming } from './naming';

import './App.css';

const SURNAME_PRESETS = [
  { hangul: '김', hanja: '金' },
  { hangul: '이', hanja: '李' },
  { hangul: '박', hanja: '朴' },
  { hangul: '최', hanja: '崔' },
  { hangul: '정', hanja: '鄭' },
];

const WUXING_INFO = {
  木: { label: '목(木)', className: 'wuxing-wood' },
  火: { label: '화(火)', className: 'wuxing-fire' },
  土: { label: '토(土)', className: 'wuxing-earth' },
  金: { label: '금(金)', className: 'wuxing-metal' },
  水: { label: '수(水)', className: 'wuxing-water' },
};

const SORT_OPTIONS = [
  { value: 'recommend', label: '종합 추천순' },
  { value: 'koreanUsage', label: '한글 인용 횟수순' },
  { value: 'hanjaUsage', label: '한자 인용 횟수순' },
  { value: 'hangul', label: '가나다순' },
];

const PAGE_SIZE = 30;
const DEFAULT_HANJA_PREVIEW = 6;

const formatCompactCount = (value) => {
  if (value >= 10000) {
    return `${(value / 10000).toFixed(1).replace(/\.0$/, '')}만`;
  }
  return value.toLocaleString();
};

function App() {
  const [name, setName] = useState([]);
  const [hanjaNameCount, setHanjaNameCount] = useState(0);
  const [birthDate, setBirthDate] = useState('1989-11-20');
  const [birthTime, setBirthTime] = useState('01:00');
  const [hangul, setHangul] = useState('');
  const [hanja, setHanja] = useState('');
  const [sex, setSex] = useState('male');

  const [yongShenElements, setYongShenElements] = useState([]);
  const [submittedSurnameHanja, setSubmittedSurnameHanja] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommend');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [expandedHanjaNames, setExpandedHanjaNames] = useState(() => new Set());

  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedHangul = hangul.trim();
    const trimmedHanja = hanja.trim();

    if (!trimmedHangul || !trimmedHanja) {
      setErrorMessage('성씨의 한글과 한자를 모두 입력해 주세요.');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);
    setSearchQuery('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 0));

      const [year, month, day] = birthDate.split('-').map(Number);
      const [hour, minute] = birthTime.split(':').map(Number);

      const birthDateTime = DateTime.fromObject(
        { year, month, day, hour, minute },
        { zone: 'Asia/Seoul' }
      );

      const adapter = await createLuxonAdapter();
      const {
        yongShen: { primary, secondary },
      } = getSaju(birthDateTime, {
        adapter,
        gender: sex,
      });

      const elements = [primary?.hanja, secondary?.hanja].filter(Boolean);

      console.time('NamingTimer');
      const rawResults = processNaming(
        { hanja: trimmedHanja, hangul: trimmedHangul },
        elements,
        sex
      );
      console.timeEnd('NamingTimer');

      setHasSearched(true);
      setYongShenElements(elements);
      setSubmittedSurnameHanja(trimmedHanja);

      if (!rawResults) {
        setName([]);
        setHanjaNameCount(0);
        setErrorMessage(
          '입력하신 성씨(한글·한자)를 인명용 한자 사전에서 찾을 수 없습니다. 정자(正字)를 확인해 주세요.'
        );
        return;
      }

      setHanjaNameCount(rawResults.length);
      setName(groupAndRankNames(rawResults));
      setVisibleCount(PAGE_SIZE);
      setExpandedHanjaNames(new Set());
    } catch (error) {
      console.error(error);
      setErrorMessage('이름을 계산하는 중 오류가 발생했습니다. 입력값을 다시 확인해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAndSortedNames = useMemo(() => {
    const query = searchQuery.trim();
    const filtered = query ? name.filter((item) => item.hangul.includes(query)) : name;

    const sorted = [...filtered];
    switch (sortBy) {
      case 'koreanUsage':
        sorted.sort(
          (a, b) => b.minKoreanUsage - a.minKoreanUsage || b.avgKoreanUsage - a.avgKoreanUsage
        );
        break;
      case 'hanjaUsage':
        sorted.sort(
          (a, b) => b.bestHanjaUsage - a.bestHanjaUsage || b.bestAvgHanjaUsage - a.bestAvgHanjaUsage
        );
        break;
      case 'hangul':
        sorted.sort((a, b) => a.hangul.localeCompare(b.hangul, 'ko'));
        break;
      case 'recommend':
      default:
        sorted.sort((a, b) => b.recommendScore - a.recommendScore);
        break;
    }
    return sorted;
  }, [name, searchQuery, sortBy]);

  const visibleNames = useMemo(
    () => filteredAndSortedNames.slice(0, visibleCount),
    [filteredAndSortedNames, visibleCount]
  );

  const toggleHanjaExpand = (hangulName) => {
    setExpandedHanjaNames((prev) => {
      const next = new Set(prev);
      if (next.has(hangulName)) {
        next.delete(hangulName);
      } else {
        next.add(hangulName);
      }
      return next;
    });
  };

  const applyPreset = (preset) => {
    setHangul(preset.hangul);
    setHanja(preset.hanja);
    setErrorMessage('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="brand-mark">
          <span className="seal-stamp" aria-hidden="true">
            名運
          </span>
          <h1 className="brand-title">명운</h1>
        </div>
        <p className="brand-subtitle">
          사주 용신과 81수리·음양·발음오행·인용 빈도를 반영한 성명학 작명
        </p>
      </header>

      <section className="hanji-card">
        <div className="section-header">
          <h2 className="section-title">사주 및 성씨 정보</h2>
          <span className="section-hint">양력 생년월일시 기준</span>
        </div>

        <form className="naming-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="birthDate">탄생일자</label>
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="birthTime">탄생시각</label>
              <input
                id="birthTime"
                name="birthTime"
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="hangul">성씨 (한글)</label>
              <input
                id="hangul"
                name="hangul"
                type="text"
                placeholder="예: 김"
                maxLength={2}
                value={hangul}
                onChange={(e) => setHangul(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="hanja">성씨 (한자)</label>
              <input
                id="hanja"
                name="hanja"
                type="text"
                className="hanja-input"
                placeholder="예: 金"
                maxLength={2}
                value={hanja}
                onChange={(e) => setHanja(e.target.value)}
              />
            </div>
          </div>

          <div className="preset-row">
            <span className="preset-label">자주 쓰는 성씨</span>
            {SURNAME_PRESETS.map((preset) => {
              const isActive = hangul === preset.hangul && hanja === preset.hanja;
              return (
                <button
                  key={preset.hanja}
                  type="button"
                  className={`preset-chip ${isActive ? 'active' : ''}`}
                  onClick={() => applyPreset(preset)}
                >
                  {preset.hangul} ({preset.hanja})
                </button>
              );
            })}
          </div>

          <div className="gender-group">
            <span className="field-label">성별</span>
            <div className="gender-options">
              <label className={`gender-option ${sex === 'male' ? 'selected' : ''}`} htmlFor="male">
                <input
                  type="radio"
                  id="male"
                  name="sex"
                  value="male"
                  checked={sex === 'male'}
                  onChange={(e) => setSex(e.target.value)}
                />
                남자
              </label>

              <label
                className={`gender-option ${sex === 'female' ? 'selected' : ''}`}
                htmlFor="female"
              >
                <input
                  type="radio"
                  id="female"
                  name="sex"
                  value="female"
                  checked={sex === 'female'}
                  onChange={(e) => setSex(e.target.value)}
                />
                여자
              </label>
            </div>
          </div>

          {errorMessage && (
            <div className="feedback-banner error" role="alert">
              {errorMessage}
            </div>
          )}

          <button className="submit-button" type="submit" disabled={isLoading}>
            {isLoading ? '사주와 성명학 조합을 계산하는 중...' : '사주에 맞는 이름 찾기'}
          </button>
        </form>
      </section>

      {hanjaNameCount > 0 && (
        <section className="result-section">
          <div className="hanji-card summary-card">
            <div className="summary-top">
              <h3 className="summary-heading">
                이 사주에 맞는 한글 이름은{' '}
                <span className="summary-highlight">{name.length.toLocaleString()}개</span>이고,
                한자 조합은{' '}
                <span className="summary-highlight">{hanjaNameCount.toLocaleString()}개</span>
                입니다.
              </h3>

              {yongShenElements.length > 0 && (
                <div className="wuxing-badges">
                  <span className="wuxing-caption">보완 오행(용신)</span>
                  {yongShenElements.map((el, idx) => {
                    const info = WUXING_INFO[el] || { label: el, className: '' };
                    return (
                      <span key={`${el}-${idx}`} className={`wuxing-badge ${info.className}`}>
                        {info.label}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="result-toolbar">
              <input
                type="text"
                className="search-input"
                placeholder="결과 내 한글 이름 검색 (예: 서준, 지우)"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="결과 내 한글 이름 검색"
              />

              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="정렬 기준"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <span className="search-count">
                표시 {filteredAndSortedNames.length.toLocaleString()}건
              </span>
            </div>
          </div>

          {filteredAndSortedNames.length === 0 ? (
            <div className="feedback-banner empty">
              입력하신 검색어와 일치하는 이름이 없습니다.
            </div>
          ) : (
            <>
              <div className="name-list">
                {visibleNames.map((item) => {
                  const isExpanded = expandedHanjaNames.has(item.hangul);
                  const visibleChildren = isExpanded
                    ? item.children
                    : item.children.slice(0, DEFAULT_HANJA_PREVIEW);
                  const hiddenHanjaCount = item.children.length - DEFAULT_HANJA_PREVIEW;

                  return (
                    <details className="name-details" key={item.hangul}>
                      <summary className="name-summary">
                        <div className="summary-left">
                          <span className="hangul-name">{item.hangul}</span>
                          <span className="korean-usage-badge">
                            한글 인용 {item.koreanUsageCounts.map(formatCompactCount).join(' · ')}
                          </span>
                          <span className="variant-count">
                            {item.children.length.toLocaleString()}개 한자 조합
                          </span>
                        </div>
                        <span className="chevron" aria-hidden="true">
                          ▼
                        </span>
                      </summary>

                      <ul className="hanja-grid">
                        {visibleChildren.map((child, i) => (
                          <li className="hanja-item" key={`${child.hanja}-${i}`}>
                            <div className="hanja-item-top">
                              <span className="hanja-chars">
                                {submittedSurnameHanja}
                                {child.hanja}
                              </span>
                              <span className="stroke-badge">{child.strokes.join(' · ')}획</span>
                            </div>

                            <div className="hanja-meaning-list">
                              {child.hanjaDetails.map((detail, dIdx) => {
                                const elClass = WUXING_INFO[detail.element]?.className || '';
                                return (
                                  <div
                                    className="hanja-meaning-row"
                                    key={`${detail.char}-${dIdx}`}
                                  >
                                    <span className="hanja-meaning-text">
                                      {detail.meaning ? `${detail.meaning} ` : ''}
                                      <strong>{detail.char}</strong>
                                    </span>
                                    <span className={`hanja-el-tag ${elClass}`}>
                                      {detail.element}
                                    </span>
                                    <span className="hanja-usage-num">
                                      한자 인용 {detail.usageCountHanja.toLocaleString()}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>

                            {child.suri && (
                              <div className="suri-row">
                                <span className="suri-pill">
                                  원 <strong>{child.suri.won}</strong>
                                </span>
                                <span className="suri-pill">
                                  형 <strong>{child.suri.hyung}</strong>
                                </span>
                                <span className="suri-pill">
                                  이 <strong>{child.suri.lee}</strong>
                                </span>
                                <span className="suri-pill">
                                  정 <strong>{child.suri.jung}</strong>
                                </span>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>

                      {hiddenHanjaCount > 0 && (
                        <div className="hanja-more-footer">
                          <button
                            type="button"
                            className="show-more-hanja-btn"
                            onClick={() => toggleHanjaExpand(item.hangul)}
                          >
                            {isExpanded
                              ? `대표 한자 ${DEFAULT_HANJA_PREVIEW}개만 보기`
                              : `한자 조합 ${hiddenHanjaCount.toLocaleString()}개 더 보기`}
                          </button>
                        </div>
                      )}
                    </details>
                  );
                })}
              </div>

              {filteredAndSortedNames.length > visibleCount && (
                <button
                  type="button"
                  className="load-more-button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                >
                  이름 더 보기 (남은{' '}
                  {(filteredAndSortedNames.length - visibleCount).toLocaleString()}개)
                </button>
              )}
            </>
          )}
        </section>
      )}

      {hasSearched && !isLoading && !errorMessage && hanjaNameCount === 0 && (
        <div className="feedback-banner empty">
          조건에 맞는 추천 이름을 찾지 못했습니다. 성씨나 생년월일시를 다시 확인해 주세요.
        </div>
      )}
    </div>
  );
}

export default App;
