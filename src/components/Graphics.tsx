import React from 'react';
import { Language, LevelNumber, ProfileId } from '../types';

export const ResaidLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <span className={`resaid-logo ${compact ? 'resaid-logo--compact' : ''}`} aria-label="RESAID">
    <span className="resaid-bracket resaid-tl" />
    <span className="resaid-bracket resaid-tr" />
    <span className="resaid-bracket resaid-bl" />
    <span className="resaid-bracket resaid-br" />
    <span className="resaid-dot" />
    <span className="resaid-word">resaid</span>
  </span>
);

export const EuFlagIcon: React.FC = () => (
  <svg width="34" height="23" viewBox="0 0 34 23" aria-label="European Union Flag">
    <rect width="34" height="23" rx="2" fill="#003399" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const cx = 17 + Math.cos(angle) * 7.2;
      const cy = 11.5 + Math.sin(angle) * 7.2;
      return <circle key={i} cx={cx} cy={cy} r="1.15" fill="#FFCC00" />;
    })}
  </svg>
);

export const TurtleShellLogo: React.FC<{ size?: number }> = ({ size = 128 }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" className="turtle-logo" aria-hidden="true">
    {/* Head & flippers */}
    <ellipse cx="70" cy="18" rx="14" ry="15" fill="#00F068" stroke="#08182E" strokeWidth="4" />
    <circle cx="64.5" cy="14" r="2.6" fill="#08182E" />
    <circle cx="75.5" cy="14" r="2.6" fill="#08182E" />
    <ellipse cx="26" cy="48" rx="14" ry="9" transform="rotate(-32 26 48)" fill="#00F068" stroke="#08182E" strokeWidth="4" />
    <ellipse cx="114" cy="48" rx="14" ry="9" transform="rotate(32 114 48)" fill="#00F068" stroke="#08182E" strokeWidth="4" />
    <ellipse cx="32" cy="106" rx="13" ry="8" transform="rotate(32 32 106)" fill="#00F068" stroke="#08182E" strokeWidth="4" />
    <ellipse cx="108" cy="106" rx="13" ry="8" transform="rotate(-32 108 106)" fill="#00F068" stroke="#08182E" strokeWidth="4" />
    {/* Outer hexagonal shell */}
    <polygon
      points="70,26 112,48 112,96 70,118 28,96 28,48"
      fill="#FFC72C"
      stroke="#08182E"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Inner shell hexagon & ribs */}
    <polygon
      points="70,46 92,58 92,84 70,96 48,84 48,58"
      fill="#FFD86B"
      stroke="#08182E"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <line x1="70" y1="26" x2="70" y2="46" stroke="#08182E" strokeWidth="3.5" />
    <line x1="112" y1="48" x2="92" y2="58" stroke="#08182E" strokeWidth="3.5" />
    <line x1="112" y1="96" x2="92" y2="84" stroke="#08182E" strokeWidth="3.5" />
    <line x1="70" y1="118" x2="70" y2="96" stroke="#08182E" strokeWidth="3.5" />
    <line x1="28" y1="96" x2="48" y2="84" stroke="#08182E" strokeWidth="3.5" />
    <line x1="28" y1="48" x2="48" y2="58" stroke="#08182E" strokeWidth="3.5" />
  </svg>
);

export const RetroTV: React.FC<{ lang: Language }> = ({ lang }) => {
  const ticker = lang === 'tr' ? 'OY VER • OY VER • OY VER' : lang === 'fi' ? 'ÄÄNESTÄ • ÄÄNESTÄ • ÄÄNESTÄ' : 'VOTE • VOTE • VOTE';
  return (
    <svg width="190" height="156" viewBox="0 0 190 156" className="retro-tv" aria-hidden="true">
      {/* Antennas */}
      <line x1="72" y1="30" x2="48" y2="6" stroke="#FFC72C" strokeWidth="4" strokeLinecap="round" />
      <line x1="112" y1="30" x2="136" y2="6" stroke="#FFC72C" strokeWidth="4" strokeLinecap="round" />
      <circle cx="48" cy="6" r="4" fill="#00F068" />
      <circle cx="136" cy="6" r="4" fill="#00F068" />
      {/* TV Body */}
      <rect x="14" y="28" width="162" height="114" rx="16" fill="#2F4F7A" stroke="#FFC72C" strokeWidth="4" />
      {/* Screen */}
      <rect x="26" y="40" width="110" height="78" rx="10" fill="#0C2444" stroke="#08182E" strokeWidth="3" />
      {/* Cute Fish inside screen */}
      <g className="tv-fish">
        <polygon points="104,76 122,64 122,88" fill="#FF6B4A" />
        <ellipse cx="82" cy="76" rx="26" ry="16" fill="#FF8A3D" />
        <circle cx="70" cy="72" r="4.5" fill="#FFFFFF" />
        <circle cx="69" cy="72" r="2.2" fill="#08182E" />
        <circle cx="50" cy="64" r="3" fill="#4CC9F0" opacity="0.8" />
        <circle cx="44" cy="55" r="2" fill="#4CC9F0" opacity="0.6" />
      </g>
      {/* Ticker bar */}
      <rect x="26" y="100" width="110" height="18" rx="4" fill="#FFC72C" />
      <text x="81" y="113" textAnchor="middle" fill="#08182E" fontSize="9.5" fontWeight="900" fontFamily="Barlow Condensed, sans-serif">
        {ticker}
      </text>
      {/* Dials */}
      <circle cx="155" cy="58" r="9" fill="#B89CFF" stroke="#08182E" strokeWidth="2.5" />
      <circle cx="155" cy="84" r="9" fill="#00F068" stroke="#08182E" strokeWidth="2.5" />
      <rect x="145" y="104" width="20" height="4" rx="2" fill="#08182E" />
      <rect x="145" y="112" width="20" height="4" rx="2" fill="#08182E" />
      {/* Legs */}
      <line x1="44" y1="142" x2="36" y2="152" stroke="#FFC72C" strokeWidth="5" strokeLinecap="round" />
      <line x1="146" y1="142" x2="154" y2="152" stroke="#FFC72C" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

export const ProfileAvatar: React.FC<{ id: ProfileId; size?: number }> = ({ id, size = 72 }) => {
  if (id === 'green_alert') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="16" fill="#00F068" />
        <circle cx="40" cy="42" r="24" fill="#08182E" />
        <rect x="20" y="34" width="40" height="14" rx="7" fill="#00F068" />
        <circle cx="31" cy="41" r="4" fill="#08182E" />
        <circle cx="49" cy="41" r="4" fill="#08182E" />
        <polygon points="40,12 45,22 35,22" fill="#FFC72C" />
      </svg>
    );
  }
  if (id === 'turtle_truth') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="16" fill="#4CC9F0" />
        {/* Fedora hat */}
        <path d="M22 34 L30 16 L50 16 L58 34 Z" fill="#08182E" />
        <rect x="14" y="32" width="52" height="6" rx="3" fill="#08182E" />
        <rect x="27" y="27" width="26" height="4" fill="#FFC72C" />
        {/* Sunglasses */}
        <rect x="20" y="44" width="17" height="12" rx="4" fill="#08182E" />
        <rect x="43" y="44" width="17" height="12" rx="4" fill="#08182E" />
        <line x1="37" y1="49" x2="43" y2="49" stroke="#08182E" strokeWidth="3" />
        <path d="M32 64 Q40 69 48 64" fill="none" stroke="#08182E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <rect width="80" height="80" rx="16" fill="#FF8A3D" />
      <circle cx="40" cy="36" r="21" fill="#FFC72C" stroke="#08182E" strokeWidth="3" />
      <rect x="28" y="50" width="24" height="14" rx="4" fill="#FFC72C" stroke="#08182E" strokeWidth="3" />
      <circle cx="32" cy="35" r="5" fill="#08182E" />
      <circle cx="48" cy="35" r="5" fill="#08182E" />
      <polygon points="40,40 37,46 43,46" fill="#08182E" />
      <line x1="35" y1="54" x2="35" y2="62" stroke="#08182E" strokeWidth="2.5" />
      <line x1="40" y1="54" x2="40" y2="62" stroke="#08182E" strokeWidth="2.5" />
      <line x1="45" y1="54" x2="45" y2="62" stroke="#08182E" strokeWidth="2.5" />
    </svg>
  );
};

export const HexBadge: React.FC<{
  level: LevelNumber;
  state: 'locked' | 'active' | 'done';
  size?: number;
}> = ({ level, state, size = 44 }) => {
  const fill = state === 'done' ? '#FFC72C' : state === 'active' ? '#2F4F7A' : '#193152';
  const stroke = state === 'done' ? '#FFE48A' : state === 'active' ? '#FFC72C' : '#2C4A72';
  const iconColor = state === 'done' ? '#08182E' : state === 'active' ? '#FFC72C' : '#5B7BA6';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={`hex-badge hex-badge--${state}`}>
      <polygon
        points="32,4 58,18 58,46 32,60 6,46 6,18"
        fill={fill}
        stroke={stroke}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {level === 1 && (
        <g fill={iconColor}>
          <path d="M18 22 H46 V39 H32 L23 46 V39 H18 Z" opacity="0.22" />
          <polygon points="34,17 24,33 32,33 29,47 41,30 33,30" />
        </g>
      )}
      {level === 2 && (
        <g>
          <rect x="18" y="20" width="12" height="24" rx="2" fill={iconColor} />
          <rect x="34" y="20" width="12" height="24" rx="2" fill="none" stroke={iconColor} strokeWidth="3" />
          <line x1="32" y1="15" x2="32" y2="49" stroke={iconColor} strokeWidth="2.5" strokeDasharray="3 3" />
        </g>
      )}
      {level === 3 && (
        <g stroke={iconColor} strokeWidth="3" fill="none" strokeLinecap="round">
          <circle cx="24" cy="40" r="5" />
          <circle cx="40" cy="40" r="5" />
          <line x1="27" y1="36" x2="41" y2="20" />
          <line x1="37" y1="36" x2="23" y2="20" />
        </g>
      )}
      {level === 4 && (
        <polygon points="18,20 46,20 36,34 36,46 28,43 28,34" fill={iconColor} />
      )}
      {level === 5 && (
        <g stroke={iconColor} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="19,28 28,28 39,20 39,44 28,36 19,36" fill={iconColor} />
          <line x1="44" y1="26" x2="52" y2="38" />
          <line x1="52" y1="26" x2="44" y2="38" />
        </g>
      )}
      {level === 6 && (
        <g stroke={iconColor} strokeWidth="3" fill="none">
          <circle cx="32" cy="32" r="4" fill={iconColor} />
          <circle cx="32" cy="32" r="10" />
          <circle cx="32" cy="32" r="16" strokeDasharray="5 3" />
        </g>
      )}
    </svg>
  );
};

export const CatMemePreview: React.FC<{
  selectedIds: string[];
  topText: string;
  bottomText: string;
  hashtag: string;
}> = ({ selectedIds, topText, bottomText, hashtag }) => {
  const has = (id: string) => selectedIds.includes(id);
  const angry = has('arrogant') || has('hysterical') || has('cultish');

  return (
    <div className="meme-card">
      <div className="meme-text meme-text--top">{topText}</div>
      <svg viewBox="0 0 320 210" className="meme-svg" aria-label="Cat Meme Illustration">
        {/* Background */}
        <rect width="320" height="210" fill={has('cultish') ? '#3B1E78' : angry ? '#2B1F4E' : '#254D78'} />

        {/* Cultish hypnotic rings */}
        {has('cultish') && (
          <g stroke="#B89CFF" strokeWidth="2.5" fill="none" opacity="0.45">
            <circle cx="160" cy="105" r="35" />
            <circle cx="160" cy="105" r="62" />
            <circle cx="160" cy="105" r="90" />
            <circle cx="160" cy="105" r="120" />
          </g>
        )}

        {/* Parachute */}
        {has('parachute') && (
          <g>
            <path d="M105 56 Q160 8 215 56 Z" fill="#FF6B4A" stroke="#08182E" strokeWidth="3" />
            <line x1="115" y1="56" x2="145" y2="92" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="205" y1="56" x2="175" y2="92" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        )}

        {/* Purple Pillow / Couch */}
        <rect x="44" y="142" width="232" height="46" rx="22" fill="#7B5CE6" stroke="#08182E" strokeWidth="4" />
        <rect x="64" y="152" width="192" height="14" rx="7" fill="#9D83FF" opacity="0.45" />

        {/* Tuxedo Cat Body */}
        <ellipse cx="160" cy="134" rx="58" ry="38" fill="#161D2F" stroke="#08182E" strokeWidth="4" />
        <ellipse cx="160" cy="144" rx="26" ry="20" fill="#F4F6FA" />

        {/* Cat Ears */}
        <polygon points="118,92 124,56 146,78" fill="#161D2F" stroke="#08182E" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="202,92 196,56 174,78" fill="#161D2F" stroke="#08182E" strokeWidth="4" strokeLinejoin="round" />

        {/* Cat Head */}
        <circle cx="160" cy="96" r="36" fill="#161D2F" stroke="#08182E" strokeWidth="4" />
        <ellipse cx="160" cy="109" rx="18" ry="12" fill="#F4F6FA" />

        {/* Arrogant Crown */}
        {has('arrogant') && (
          <polygon
            points="136,64 142,40 153,54 160,36 167,54 178,40 184,64"
            fill="#FFC72C"
            stroke="#08182E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        )}

        {/* Eyes */}
        <circle cx="146" cy="92" r="7" fill={has('hysterical') ? '#FF4D4D' : '#FFC72C'} />
        <circle cx="174" cy="92" r="7" fill={has('hysterical') ? '#FF4D4D' : '#FFC72C'} />
        <circle cx="146" cy="92" r="3" fill="#08182E" />
        <circle cx="174" cy="92" r="3" fill="#08182E" />

        {/* Angry eyebrows */}
        {angry && (
          <g stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round">
            <line x1="136" y1="81" x2="154" y2="87" />
            <line x1="184" y1="81" x2="166" y2="87" />
          </g>
        )}

        {/* Hysterical lightning bolts */}
        {has('hysterical') && (
          <g fill="#FFC72C">
            <polygon points="78,66 64,92 75,92 68,112 90,84 78,84" />
            <polygon points="244,66 230,92 241,92 234,112 256,84 244,84" />
          </g>
        )}

        {/* Snuggly hearts */}
        {has('snuggly') && (
          <g fill="#FF6B9D" fontSize="22">
            <text x="68" y="88">♥</text>
            <text x="234" y="84">♥</text>
          </g>
        )}

        {/* Nose & whiskers */}
        <polygon points="156,102 164,102 160,107" fill="#FF8A9B" />
        <line x1="126" y1="103" x2="144" y2="105" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="126" y1="111" x2="144" y2="110" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="194" y1="103" x2="176" y2="105" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="194" y1="111" x2="176" y2="110" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
      <div className="meme-text meme-text--bottom">{bottomText}</div>
      <div className="meme-tag">{hashtag}</div>
    </div>
  );
};

export const HexConfetti: React.FC = () => {
  const pieces = [
    { left: '6%', delay: '0s', duration: '3.6s', color: '#FFC72C' },
    { left: '16%', delay: '0.7s', duration: '4.1s', color: '#00F068' },
    { left: '28%', delay: '0.2s', duration: '3.8s', color: '#B89CFF' },
    { left: '41%', delay: '1.1s', duration: '4.4s', color: '#FF6B4A' },
    { left: '55%', delay: '0.4s', duration: '3.5s', color: '#FFC72C' },
    { left: '68%', delay: '1.3s', duration: '4.0s', color: '#00F068' },
    { left: '79%', delay: '0.6s', duration: '3.9s', color: '#4CC9F0' },
    { left: '91%', delay: '0.9s', duration: '4.2s', color: '#FFC72C' },
  ];
  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          className="confetti-hex"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
};
