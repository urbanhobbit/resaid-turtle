import { useEffect, useMemo, useState } from 'react';
import {
  LEVELS,
  PROFILES,
  RESAID_LINKS,
  RESAID_VIDEOS,
  UI_TEXT,
  calculateLevelPoints,
  generateLevelPreview,
  getFeedbackTier,
} from './data/gameData';
import {
  CatMemePreview,
  EuFlagIcon,
  HexBadge,
  HexConfetti,
  ProfileAvatar,
  ResaidLogo,
  RetroTV,
  TurtleShellLogo,
} from './components/Graphics';
import { JungleTimPlayer } from './components/JungleTimPlayer';
import { Language, LevelNumber, ProfileId, ScreenPhase } from './types';

function formatNumber(n: number, lang: Language): string {
  const locale = lang === 'tr' ? 'tr-TR' : lang === 'fi' ? 'fi-FI' : 'en-US';
  return new Intl.NumberFormat(locale).format(n);
}

export default function App() {
  const [lang, setLang] = useState<Language>('tr');
  const [phase, setPhase] = useState<ScreenPhase>('start');
  const [showAbout, setShowAbout] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  const [profile, setProfile] = useState<ProfileId>('turtle_truth');
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0); // 0..5
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [completedLevels, setCompletedLevels] = useState<LevelNumber[]>([]);
  const [score, setScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const [lastGain, setLastGain] = useState(0);
  const [gainPulseKey, setGainPulseKey] = useState(0);

  // Vote counting animation state
  const [countProgress, setCountProgress] = useState(0);

  const t = UI_TEXT[lang];
  const currentLevel = LEVELS[currentLevelIdx];
  const selectedProfileObj = PROFILES.find((p) => p.id === profile) ?? PROFILES[1];

  // Smooth ticking score animation
  useEffect(() => {
    if (displayScore === score) return;
    const diff = score - displayScore;
    const step = Math.max(1, Math.ceil(Math.abs(diff) / 18));
    const timer = window.setTimeout(() => {
      setDisplayScore((prev) => (prev + step >= score ? score : prev + step));
    }, 28);
    return () => window.clearTimeout(timer);
  }, [score, displayScore]);

  // Counting screen animation
  useEffect(() => {
    if (phase !== 'counting') return;
    setCountProgress(0);
    const start = window.setTimeout(() => setCountProgress(100), 120);
    const done = window.setTimeout(() => setPhase('victory'), 3400);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(done);
    };
  }, [phase]);

  // Update document title on language change
  useEffect(() => {
    document.title = `${t.gameTitleLine1} ${t.gameTitleLine2} | RESAID`;
  }, [t.gameTitleLine1, t.gameTitleLine2]);

  const previewPoints = useMemo(() => {
    if (!currentLevel || selectedOptions.length !== currentLevel.requiredCount) return 0;
    return calculateLevelPoints(currentLevel, selectedOptions);
  }, [currentLevel, selectedOptions]);

  const previewContent = useMemo(() => {
    if (!currentLevel || selectedOptions.length !== currentLevel.requiredCount) return null;
    return generateLevelPreview(currentLevel.id, selectedOptions, lang);
  }, [currentLevel, selectedOptions, lang]);

  const handleToggleOption = (optionId: string) => {
    if (selectedOptions.includes(optionId)) {
      setSelectedOptions((prev) => prev.filter((id) => id !== optionId));
      return;
    }
    if (selectedOptions.length >= currentLevel.requiredCount) return;

    const next = [...selectedOptions, optionId];
    setSelectedOptions(next);

    if (next.length === currentLevel.requiredCount) {
      window.setTimeout(() => {
        setPhase('level_preview');
      }, 260);
    }
  };

  const handlePublishChoice = () => {
    const gained = calculateLevelPoints(currentLevel, selectedOptions);
    setLastGain(gained);
    setScore((prev) => prev + gained);
    setGainPulseKey((k) => k + 1);
    setCompletedLevels((prev) =>
      prev.includes(currentLevel.id) ? prev : [...prev, currentLevel.id]
    );
    setPhase('level_feedback');
  };

  const handleAdvanceFromMap = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx((i) => i + 1);
      setSelectedOptions([]);
      setPhase('level_intro');
    } else {
      setPhase('counting');
    }
  };

  const handleResetGame = () => {
    setScore(0);
    setDisplayScore(0);
    setLastGain(0);
    setCurrentLevelIdx(0);
    setSelectedOptions([]);
    setCompletedLevels([]);
    setShowShare(false);
    setPhase('start');
  };

  const handleCopyShare = async () => {
    const shareText =
      lang === 'tr'
        ? `🐢 Kaplumbağa'ya Oy Ver (RESAID) oyununda ${formatNumber(score, lang)} / 10.000 puan aldım! 6 dezenformasyon taktiğini sen de dene: ${window.location.href}`
        : lang === 'fi'
          ? `🐢 Sain ${formatNumber(score, lang)} / 10 000 pistettä Äänestä Kilpikonnaa (RESAID) -pelissä! Kokeile itse: ${window.location.href}`
          : `🐢 I scored ${formatNumber(score, lang)} / 10,000 in Vote for Turtle (RESAID)! Can you beat my score? ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const isVioletTheme = phase === 'start' || phase === 'victory';
  const showHud =
    phase === 'level_intro' ||
    phase === 'level_select' ||
    phase === 'level_preview' ||
    phase === 'level_feedback' ||
    phase === 'level_badge' ||
    phase === 'level_map';

  const catVotes = Math.round(score * 0.62);
  const fishVotes = Math.round(score * 0.48);

  return (
    <div className={`app-shell ${isVioletTheme ? 'app-shell--violet' : 'app-shell--navy'}`}>
      {/* Top Utility Bar */}
      <header className="top-bar">
        <a
          href={RESAID_LINKS.mooc[lang]}
          target="_blank"
          rel="noopener noreferrer"
          className="brand-link"
          title="RESAID MOOC"
        >
          <ResaidLogo compact />
        </a>

        <div className="top-controls">
          <div className="lang-switcher" role="group" aria-label="Language">
            {(['tr', 'en', 'fi'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn ${lang === code ? 'lang-btn--active' : ''}`}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="info-btn"
            onClick={() => setShowAbout(true)}
            aria-label={t.aboutBtn}
          >
            i
          </button>
        </div>
      </header>

      {/* Gameplay HUD */}
      {showHud && (
        <div className="hud-bar">
          <div className="hud-score">
            <span className="hud-thumb" aria-hidden="true">
              👍
            </span>
            <span className="hud-number">{formatNumber(displayScore, lang)}</span>
            {lastGain > 0 && phase === 'level_feedback' && (
              <span key={gainPulseKey} className="hud-gain-pill">
                +{formatNumber(lastGain, lang)}
              </span>
            )}
          </div>

          <div className="hud-badges" aria-label="Level Progress">
            {LEVELS.map((lvl) => {
              const state = completedLevels.includes(lvl.id)
                ? 'done'
                : lvl.id === currentLevel.id
                  ? 'active'
                  : 'locked';
              return <HexBadge key={lvl.id} level={lvl.id} state={state} size={36} />;
            })}
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="stage">
        {/* 1. START SCREEN */}
        {phase === 'start' && (
          <section className="screen screen--center screen--start">
            <TurtleShellLogo size={136} />
            <h1 className="hero-title">
              <span>{t.gameTitleLine1}</span>
              <span>{t.gameTitleLine2}</span>
            </h1>
            <p className="hero-subtitle">{t.subtitle}</p>

            <button
              type="button"
              className="btn btn--navy btn--xl"
              onClick={() => setPhase('announce')}
            >
              {t.playBtn}
            </button>

            <div className="start-footer">
              <div className="eu-credit">
                <EuFlagIcon />
                <span>{t.euCredit}</span>
              </div>
            </div>

            <div className="green-spikes" aria-hidden="true" />
          </section>
        )}

        {/* 2. ANNOUNCEMENT SCREEN */}
        {phase === 'announce' && (
          <section className="screen screen--center">
            <span className="pill-badge pill-badge--gold">{t.announceBadge}</span>
            <RetroTV lang={lang} />
            <h2 className="display-heading">{t.announceTitle}</h2>
            <p className="body-copy">{t.announceBody}</p>
            <button
              type="button"
              className="btn btn--lavender"
              onClick={() => setPhase('profile')}
            >
              {t.continueBtn}
            </button>
          </section>
        )}

        {/* 3. PROFILE PICKER */}
        {phase === 'profile' && (
          <section className="screen screen--center">
            <h2 className="display-heading">{t.profileTitle}</h2>
            <p className="body-copy">{t.profileSubtitle}</p>

            <div className="profile-grid">
              {PROFILES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="profile-card"
                  onClick={() => {
                    setProfile(p.id);
                    setCurrentLevelIdx(0);
                    setSelectedOptions([]);
                    setPhase('level_intro');
                  }}
                >
                  <ProfileAvatar id={p.id} size={76} />
                  <strong className="profile-name">{p.name[lang]}</strong>
                  <span className="profile-handle">{p.handle}</span>
                  <span className="profile-tagline">{p.tagline[lang]}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 4. LEVEL INTRO */}
        {phase === 'level_intro' && (
          <section className="screen screen--center">
            <span className="pill-badge pill-badge--slate">{t.levelOf(currentLevel.id)}</span>
            <h2 className="display-heading">{currentLevel.introTitle[lang]}</h2>
            <p className="body-copy">{currentLevel.introBody[lang]}</p>

            {/* Special media for Level 3: Original Jungle Tim clip */}
            {currentLevel.id === 3 && <JungleTimPlayer lang={lang} mode="original" />}

            {/* Special context card for Level 4: Friends Of The Wild */}
            {currentLevel.id === 4 && (
              <div className="context-card">
                <div className="context-card__icon">🌲</div>
                <div>
                  <strong>{t.groupName}</strong>
                  <div className="context-card__meta">{t.groupMembers}</div>
                </div>
              </div>
            )}

            {/* Special context card for Level 5: Critical Bob's post */}
            {currentLevel.id === 5 && (
              <div className="social-card social-card--critic">
                <div className="social-card__header">
                  <div className="critic-avatar">🧐</div>
                  <div>
                    <strong>{t.criticalBobName}</strong>
                    <div className="social-card__meta">@critical_bob · 2h</div>
                  </div>
                </div>
                <p className="social-card__body">{t.criticalBobPost}</p>
                <div className="social-card__stats">
                  <span>❤️ {formatNumber(13679, lang)}</span>
                  <span>🔁 4.210</span>
                </div>
              </div>
            )}

            <button
              type="button"
              className="btn btn--lavender"
              onClick={() => {
                setSelectedOptions([]);
                setPhase('level_select');
              }}
            >
              {t.continueBtn}
            </button>
          </section>
        )}

        {/* 5. LEVEL CHOICE SELECTION */}
        {phase === 'level_select' && (
          <section className="screen screen--center">
            <span className="pill-badge pill-badge--slate">{t.levelOf(currentLevel.id)}</span>
            <h2 className="display-heading display-heading--sm">
              {currentLevel.selectPrompt[lang]}
            </h2>
            <div className="selection-counter">
              {t.selectedCounter(selectedOptions.length, currentLevel.requiredCount)}
            </div>

            <div className="chips-grid">
              {currentLevel.options.map((opt) => {
                const isSelected = selectedOptions.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`word-chip ${isSelected ? 'word-chip--selected' : ''}`}
                    onClick={() => handleToggleOption(opt.id)}
                  >
                    {opt.label[lang]}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="text-link"
              onClick={() => setPhase('level_intro')}
            >
              {t.goBack}
            </button>
          </section>
        )}

        {/* 6. GENERATED RESULT PREVIEW */}
        {phase === 'level_preview' && previewContent && (
          <section className="screen screen--center">
            <div className="reach-banner">
              <span className="reach-label">{t.estimatedReach}:</span>
              <span className="reach-value">
                👍 +{formatNumber(previewPoints, lang)} {t.fansUnit}
              </span>
            </div>

            {/* Level 2: Cat Meme SVG */}
            {currentLevel.id === 2 && (
              <CatMemePreview
                selectedIds={selectedOptions}
                topText={previewContent.memeTop ?? ''}
                bottomText={previewContent.memeBottom ?? ''}
                hashtag={previewContent.hashtag}
              />
            )}

            {/* Level 3: Edited Jungle Tim Video */}
            {currentLevel.id === 3 && (
              <>
                <JungleTimPlayer lang={lang} mode="edited" edits={selectedOptions} />
                <div className="preview-note">{previewContent.body}</div>
              </>
            )}

            {/* Level 5: Attack Plan */}
            {currentLevel.id === 5 && (
              <div className="plan-card">
                <div className="plan-card__title">{t.yourAttackPlan}</div>
                <ul className="plan-list">
                  {(previewContent.bullets ?? []).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Levels 1, 4, 6: Social Post / Bot Blueprint Card */}
            {(currentLevel.id === 1 || currentLevel.id === 4 || currentLevel.id === 6) && (
              <div className="social-card">
                <div className="social-card__header">
                  <ProfileAvatar id={selectedProfileObj.id} size={42} />
                  <div>
                    <strong>{selectedProfileObj.name[lang]}</strong>
                    <div className="social-card__meta">
                      {currentLevel.id === 4
                        ? `${selectedProfileObj.handle} → ${t.groupName}`
                        : currentLevel.id === 6
                          ? t.botBlueprint
                          : selectedProfileObj.handle}
                    </div>
                  </div>
                </div>
                {previewContent.headline && (
                  <div className="social-card__headline">{previewContent.headline}</div>
                )}
                <p className="social-card__body">{previewContent.body}</p>
                <div className="social-card__hashtag">{previewContent.hashtag}</div>
              </div>
            )}

            <div className="preview-actions">
              <button
                type="button"
                className="btn btn--lavender"
                onClick={handlePublishChoice}
              >
                {currentLevel.actionButtonLabel[lang]}
              </button>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setSelectedOptions([]);
                  setPhase('level_select');
                }}
              >
                {t.tryElse}
              </button>
            </div>
          </section>
        )}

        {/* 7. CAMPAIGN FEEDBACK */}
        {phase === 'level_feedback' && (
          <section className="screen screen--center">
            <div className="gain-burst">+{formatNumber(lastGain, lang)}</div>
            <div className="gain-subtitle">{t.fansUnit}</div>

            <p className="body-copy">
              {getFeedbackTier(currentLevel, lastGain) === 'high'
                ? t.feedbackHigh
                : getFeedbackTier(currentLevel, lastGain) === 'med'
                  ? t.feedbackMed
                  : t.feedbackLow}
            </p>

            <button
              type="button"
              className="btn btn--lavender"
              onClick={() => setPhase('level_badge')}
            >
              {t.continueBtn}
            </button>
          </section>
        )}

        {/* 8. TACTIC BADGE REVEAL */}
        {phase === 'level_badge' && (
          <section className="screen screen--center">
            <span className="pill-badge pill-badge--gold">{t.tacticUnlocked}</span>
            <div className="badge-spotlight">
              <HexBadge level={currentLevel.id} state="done" size={120} />
            </div>
            <h2 className="display-heading">{currentLevel.tacticName[lang]}</h2>
            <div className="takeaway-box">
              <p>{currentLevel.takeaway[lang]}</p>
              <span className="resaid-topic-tag">{currentLevel.resaidTag[lang]}</span>
            </div>

            <button
              type="button"
              className="btn btn--lavender"
              onClick={() => setPhase('level_map')}
            >
              {t.continueBtn}
            </button>
          </section>
        )}

        {/* 9. 6-BADGE PROGRESSION MAP */}
        {phase === 'level_map' && (
          <section className="screen screen--center">
            <h2 className="display-heading">{t.levelComplete(currentLevel.id)}</h2>
            <div className="badge-map-grid">
              {LEVELS.map((lvl) => {
                const done = completedLevels.includes(lvl.id);
                return (
                  <div key={lvl.id} className={`badge-map-item ${done ? 'badge-map-item--done' : ''}`}>
                    <HexBadge level={lvl.id} state={done ? 'done' : 'locked'} size={66} />
                    <span>{lvl.tacticName[lang]}</span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="btn btn--lavender"
              onClick={handleAdvanceFromMap}
            >
              {t.continueBtn}
            </button>
          </section>
        )}

        {/* 10. COUNTING THE VOTES */}
        {phase === 'counting' && (
          <section className="screen screen--center">
            <h2 className="display-heading">{t.countingTitle}</h2>
            <p className="body-copy">{t.countingSubtitle}</p>

            <div className="vote-chart">
              <div className="vote-col">
                <div className="vote-bar-wrap">
                  <div
                    className="vote-bar vote-bar--cat"
                    style={{ height: `${countProgress * 0.56}%` }}
                  />
                </div>
                <div className="vote-emoji">🐱</div>
                <div className="vote-label">{t.catLabel}</div>
                <div className="vote-num">{formatNumber(catVotes, lang)}</div>
              </div>

              <div className="vote-col">
                <div className="vote-bar-wrap">
                  <div
                    className="vote-bar vote-bar--fish"
                    style={{ height: `${countProgress * 0.42}%` }}
                  />
                </div>
                <div className="vote-emoji">🐟</div>
                <div className="vote-label">{t.fishLabel}</div>
                <div className="vote-num">{formatNumber(fishVotes, lang)}</div>
              </div>

              <div className="vote-col vote-col--winner">
                <div className="vote-bar-wrap">
                  <div
                    className="vote-bar vote-bar--turtle"
                    style={{ height: `${countProgress * 0.96}%` }}
                  />
                </div>
                <div className="vote-emoji">🐢</div>
                <div className="vote-label">{t.turtleLabel}</div>
                <div className="vote-num">{formatNumber(score, lang)}</div>
              </div>
            </div>
          </section>
        )}

        {/* 11. VICTORY & RESAID VIDEO SERIES FINALE */}
        {phase === 'victory' && (
          <section className="screen screen--center screen--victory">
            <HexConfetti />
            <span className="pill-badge pill-badge--gold">🏆 {t.winnerBadge}</span>
            <h1 className="victory-title">{t.victoryTitle}</h1>
            <p className="hero-subtitle">{t.victorySub}</p>

            <div className="final-score-card">
              <div className="final-score-value">{formatNumber(score, lang)}</div>
              <div className="final-score-max">{t.maxPointsLabel}</div>
              <div className="final-badges-row">
                {LEVELS.map((lvl) => (
                  <HexBadge key={lvl.id} level={lvl.id} state="done" size={40} />
                ))}
              </div>
            </div>

            <div className="callout-dark">
              <h3>{t.calloutTitle}</h3>
              <p>{t.calloutBody}</p>
            </div>

            {/* RESAID YouTube Video Series Block */}
            <div className="video-series-card">
              <div className="video-series-header">
                <ResaidLogo compact />
                <span>{t.videoSectionTitle}</span>
              </div>

              <a
                href={RESAID_LINKS.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--lime btn--full"
              >
                ▶ {t.videoMainCta} ↗
              </a>

              <div className="video-links-grid">
                {RESAID_VIDEOS.map((vid) => (
                  <a
                    key={vid.id}
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="video-link-item"
                  >
                    <span className="video-link-tag">{vid.tag[lang]}</span>
                    <span className="video-link-title">{vid.title[lang]}</span>
                    <span className="video-link-cta">{t.watchVideo}</span>
                  </a>
                ))}
              </div>

              <a
                href={RESAID_LINKS.mooc[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="mooc-secondary-link"
              >
                {t.visitMooc}
              </a>
            </div>

            <div className="victory-actions">
              <button type="button" className="btn btn--navy" onClick={handleResetGame}>
                {t.newGame}
              </button>
              <button
                type="button"
                className="btn btn--lavender"
                onClick={() => setShowShare(true)}
              >
                {t.challengeFriend}
              </button>
            </div>
          </section>
        )}
      </main>

      {/* About Modal */}
      {showAbout && (
        <div className="modal-backdrop" onClick={() => setShowAbout(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <ResaidLogo compact />
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowAbout(false)}
                aria-label={t.close}
              >
                ✕
              </button>
            </div>
            <h2 className="modal-title">{t.aboutTitle}</h2>
            <p className="modal-text">{t.aboutP1}</p>
            <p className="modal-text">{t.aboutP2}</p>

            <div className="modal-links">
              <a
                href={RESAID_LINKS.mooc[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-ext-link"
              >
                🌐 {t.aboutMoocLink} ↗
              </a>
              <a
                href={RESAID_LINKS.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-ext-link"
              >
                ▶ {t.aboutYoutubeLink} ↗
              </a>
            </div>

            <div className="modal-eu">
              <EuFlagIcon />
              <span>{t.euCredit}</span>
            </div>

            <button
              type="button"
              className="btn btn--lavender btn--full"
              onClick={() => setShowAbout(false)}
            >
              {t.goBack}
            </button>
          </div>
        </div>
      )}

      {/* Share / Challenge Modal */}
      {showShare && (
        <div className="modal-backdrop" onClick={() => setShowShare(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">{t.challengeTitle}</h2>
            <p className="modal-text">{t.challengeBody}</p>
            <button
              type="button"
              className="btn btn--lavender btn--full"
              onClick={handleCopyShare}
            >
              {copied ? `✓ ${t.copied}` : t.copyLink}
            </button>
            <button
              type="button"
              className="text-link modal-dismiss"
              onClick={() => setShowShare(false)}
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
