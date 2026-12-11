import React, { useEffect, useState } from 'react';
import { Language } from '../types';
import { UI_TEXT } from '../data/gameData';

interface JungleTimPlayerProps {
  lang: Language;
  edits?: string[];
  mode: 'original' | 'edited';
}

interface Scene {
  id: 'turtle' | 'cats' | 'outro';
  durationMs: number;
  caption: Record<Language, string>;
}

const ALL_SCENES: Scene[] = [
  {
    id: 'turtle',
    durationMs: 3200,
    caption: {
      tr: '“BU BİR KAPLUMBAĞA MI? GERÇEKTEN ÇOK HARİKA!”',
      en: '“IS THAT A TURTLE? IT’S BEAUTIFUL!”',
      fi: '“ONKO TUO KILPIKONNA? SE ON UPEA!”',
    },
  },
  {
    id: 'cats',
    durationMs: 3600,
    caption: {
      tr: '“AMA DÜRÜST OLALIM, EVCİL HAYVAN OLARAK KEDİLER ÇOK DAHA EĞLENCELİ...”',
      en: '“HONESTLY THOUGH, CATS ARE WAY MORE FUN AS PETS...”',
      fi: '“REHELLISESTI SANOTTUNA KISSAT OVAT PALJON HAUSKEMPIA LEMMIKKEJÄ...”',
    },
  },
  {
    id: 'outro',
    durationMs: 3000,
    caption: {
      tr: '“KESİNLİKLE BENİM OYUMU ALIR!”',
      en: '“DEFINITELY GETS MY VOTE!”',
      fi: '“SAA EHDOTTOMASTI ÄÄNENI!”',
    },
  },
];

export const JungleTimPlayer: React.FC<JungleTimPlayerProps> = ({ lang, edits = [], mode }) => {
  const cutMiddle = mode === 'edited' && edits.includes('cut_middle');
  const flip = mode === 'edited' && edits.includes('flip');
  const hashtag = mode === 'edited' && edits.includes('hashtag');
  const clown = mode === 'edited' && edits.includes('clown');
  const disco = mode === 'edited' && edits.includes('disco');

  const scenes = cutMiddle ? ALL_SCENES.filter((s) => s.id !== 'cats') : ALL_SCENES;

  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cutFlash, setCutFlash] = useState(false);

  useEffect(() => {
    setSceneIdx(0);
    setPlaying(true);
  }, [mode, edits.join(',')]);

  useEffect(() => {
    if (!playing) return;
    const current = scenes[sceneIdx];
    if (!current) return;

    const timer = window.setTimeout(() => {
      if (sceneIdx < scenes.length - 1) {
        if (cutMiddle && sceneIdx === 0) {
          setCutFlash(true);
          window.setTimeout(() => setCutFlash(false), 240);
        }
        setSceneIdx((prev) => prev + 1);
      } else {
        setPlaying(false);
      }
    }, current.durationMs);

    return () => window.clearTimeout(timer);
  }, [playing, sceneIdx, scenes, cutMiddle]);

  const activeScene = scenes[sceneIdx] ?? scenes[0];
  const progressPct = ((sceneIdx + (playing ? 0.65 : 1)) / scenes.length) * 100;
  const tagText = lang === 'tr' ? '#KAPLUMBAĞAYAOYVER' : lang === 'fi' ? '#ÄÄNESTÄKILPIKONNAA' : '#VOTEFORTURTLE';

  const handleReplay = () => {
    setSceneIdx(0);
    setPlaying(true);
  };

  return (
    <div className="video-shell">
      <div className="video-topbar">
        <span className="video-rec-pill">
          <span className="video-rec-dot" />
          {mode === 'original' ? UI_TEXT[lang].originalVideoLabel : UI_TEXT[lang].editedVideoLabel}
        </span>
        <span className="video-duration">{cutMiddle ? '0:06' : '0:10'}</span>
      </div>

      <div className={`video-stage ${disco ? 'video-stage--disco' : ''}`}>
        <svg
          viewBox="0 0 360 202"
          className={`video-svg ${flip ? 'video-svg--flipped' : ''}`}
          aria-label="Jungle Tim Vlog"
        >
          {/* Jungle sky & foliage */}
          <rect width="360" height="202" fill={activeScene.id === 'cats' ? '#243C5A' : '#1B5E4A'} />
          <circle cx="48" cy="38" r="46" fill="#144939" />
          <circle cx="318" cy="44" r="54" fill="#144939" />
          <rect x="0" y="148" width="360" height="54" fill="#12382D" />

          {/* Disco beams */}
          {disco && (
            <g opacity="0.35">
              <polygon points="180,0 40,202 120,202" fill="#FF3DF0" />
              <polygon points="180,0 160,202 240,202" fill="#00F068" />
              <polygon points="180,0 260,202 340,202" fill="#4CC9F0" />
              <circle cx="180" cy="24" r="16" fill="#E5E7EB" stroke="#08182E" strokeWidth="2.5" />
            </g>
          )}

          {/* Jungle Tim character */}
          <g>
            {/* Safari jacket */}
            <path d="M126 198 L142 132 H218 L234 198 Z" fill="#C49A52" stroke="#08182E" strokeWidth="3.5" />
            {/* Neck & Head */}
            <circle cx="180" cy="98" r="32" fill="#F2C39B" stroke="#08182E" strokeWidth="3.5" />
            {/* Safari Hat */}
            <path d="M144 74 Q180 42 216 74 Z" fill="#A67C37" stroke="#08182E" strokeWidth="3.5" />
            <ellipse cx="180" cy="74" rx="46" ry="8" fill="#B88D44" stroke="#08182E" strokeWidth="3.5" />

            {/* Clown wig & nose */}
            {clown && (
              <g>
                <circle cx="144" cy="86" r="14" fill="#FF3B3B" stroke="#08182E" strokeWidth="2.5" />
                <circle cx="216" cy="86" r="14" fill="#4CC9F0" stroke="#08182E" strokeWidth="2.5" />
                <circle cx="180" cy="103" r="8" fill="#FF2D2D" stroke="#08182E" strokeWidth="2.5" />
              </g>
            )}

            {/* Eyes & smile */}
            <circle cx="169" cy="94" r="3.5" fill="#08182E" />
            <circle cx="191" cy="94" r="3.5" fill="#08182E" />
            <path d="M168 112 Q180 122 192 112" fill="none" stroke="#08182E" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* Scene-specific visual prop */}
          {activeScene.id === 'turtle' && (
            <g transform="translate(248, 128)">
              <ellipse cx="30" cy="34" rx="24" ry="15" fill="#FFC72C" stroke="#08182E" strokeWidth="3" />
              <circle cx="56" cy="28" r="8" fill="#00F068" stroke="#08182E" strokeWidth="3" />
              <circle cx="59" cy="26" r="1.8" fill="#08182E" />
            </g>
          )}

          {activeScene.id === 'cats' && (
            <g transform="translate(245, 74)">
              <rect width="84" height="68" rx="10" fill="#FFFFFF" stroke="#08182E" strokeWidth="3" />
              <polygon points="24,26 28,12 38,22" fill="#FF8A3D" />
              <polygon points="60,26 56,12 46,22" fill="#FF8A3D" />
              <circle cx="42" cy="38" r="18" fill="#FF8A3D" />
              <circle cx="36" cy="36" r="2.5" fill="#08182E" />
              <circle cx="48" cy="36" r="2.5" fill="#08182E" />
              <text x="42" y="61" textAnchor="middle" fill="#08182E" fontSize="10" fontWeight="800">
                CATS ♥
              </text>
            </g>
          )}

          {activeScene.id === 'outro' && (
            <g transform="translate(262, 102)">
              <circle cx="24" cy="24" r="22" fill="#00F068" stroke="#08182E" strokeWidth="3" />
              <text x="24" y="32" textAnchor="middle" fontSize="22">
                👍
              </text>
            </g>
          )}
        </svg>

        {cutFlash && <div className="video-cut-flash">✂️ CUT!</div>}

        {hashtag && <div className="video-hashtag-banner">{tagText}</div>}

        <div className="video-caption">{activeScene.caption[lang]}</div>
      </div>

      <div className="video-controls">
        <div className="video-progress-track">
          <div className="video-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <button type="button" className="video-replay-btn" onClick={handleReplay}>
          {playing ? '↻ ' : '▶ '}
          {playing ? UI_TEXT[lang].replayClip : UI_TEXT[lang].playClip}
        </button>
      </div>
    </div>
  );
};
