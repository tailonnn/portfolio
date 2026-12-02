import { useId, useState } from 'react'
// "Dobra" — o mascote da marca.
// Uma folha de papel viva, com o canto dobrado como um topete e
// linhas de texto na barriga: a página que ainda vai virar site.
// Os olhos seguem o mouse pelas variáveis CSS --mx / --my.

export type Mood = 'neutral' | 'happy' | 'wow' | 'think' | 'wink' | 'proud'
export type Pose = 'idle' | 'wave' | 'point' | 'hold' | 'cheer' | 'lens'

type Props = {
  mood?: Mood
  pose?: Pose
  className?: string
  title?: string
  /** Desliga o acompanhamento do mouse (ex.: dentro da narrativa) */
  still?: boolean
  /** Anda (pernas alternando) enquanto a página rola */
  walk?: boolean
}

const INK = 'var(--dobra-limb, #0b0c0b)'
const FACE = '#0b0c0b'

export function Dobra({ mood: moodIn = 'neutral', pose = 'idle', className = '', title, still, walk }: Props) {
  const uid = useId().replace(/:/g, '')
  const [hop, setHop] = useState(0)
  const mood: Mood = hop ? 'happy' : moodIn
  const eyesClosed = mood === 'happy' || mood === 'proud'
  const onHop = () => {
    setHop((h) => h + 1)
    window.setTimeout(() => setHop(0), 700)
  }
  return (
    <svg
      viewBox="-30 -14 180 178"
      onPointerDown={onHop}
      className={`dobra ${still ? 'dobra--still' : ''} ${walk ? 'dobra--walker' : ''} ${hop ? 'is-hop' : ''} dobra--${pose} dobra--${mood} ${className}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`m${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6f7f8" />
          <stop offset=".38" stopColor="#c3c7ca" />
          <stop offset=".55" stopColor="#8f9599" />
          <stop offset=".72" stopColor="#dfe2e4" />
          <stop offset="1" stopColor="#a4a9ad" />
        </linearGradient>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5e6468" />
          <stop offset="1" stopColor="#2c3033" />
        </linearGradient>
      </defs>
      {/* sombra no chão */}
      <ellipse className="dobra__shadow" cx="60" cy="158" rx="40" ry="5" fill="rgba(0,0,0,.28)" />

      {/* braço esquerdo (do personagem, à direita de quem vê fica o direito) */}
      <g className="dobra__arm dobra__arm--l">
        {pose === 'hold' || pose === 'cheer' ? (
          <path d="M16 92 Q-6 70 -6 46" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M16 96 Q0 108 2 124" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
        )}
        <circle cx={pose === 'hold' || pose === 'cheer' ? -6 : 2} cy={pose === 'hold' || pose === 'cheer' ? 44 : 126} r="6" fill={INK} />
      </g>

      {/* pernas */}
      <g className="dobra__legs">
        <g className="dobra__leg dobra__leg--l">
          <path d="M42 136 V150" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M34 152 H48" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        </g>
        <g className="dobra__leg dobra__leg--r">
          <path d="M78 136 V150" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M72 152 H86" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        </g>
      </g>

      {/* corpo: folha com canto dobrado */}
      <g className="dobra__body">
        <path
          d="M22 8 H78 L106 36 V126 Q106 136 96 136 H24 Q14 136 14 126 V16 Q14 8 22 8 Z"
          fill={`url(#m${uid})`}
          stroke={FACE}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* reflexo do metal */}
        <path d="M24 16 L36 16 L22 60 L22 30 Z" fill="rgba(255,255,255,.75)" />
        <path d="M96 60 L98 60 L98 124 L94 128 Z" fill="rgba(0,0,0,.12)" />
        {/* dobra */}
        <path
          className="dobra__fold"
          d="M78 8 V28 Q78 36 86 36 H106 Z"
          fill={`url(#f${uid})`}
          stroke={FACE}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* linhas de texto na barriga */}
        <g className="dobra__lines" stroke="var(--green-sig, #3be37f)" strokeWidth="5" strokeLinecap="round">
          <path d="M34 110 H86" />
          <path d="M34 121 H70" />
        </g>
      </g>

      {/* rosto */}
      <g className="dobra__face">
        {/* sobrancelhas */}
        {mood === 'think' && (
          <>
            <path d="M34 50 L50 54" stroke={FACE} strokeWidth="4" strokeLinecap="round" />
            <path d="M70 48 Q78 42 88 47" stroke={FACE} strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        )}
        {mood === 'wow' && (
          <>
            <path d="M33 46 Q42 40 51 45" stroke={FACE} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M69 45 Q78 40 87 46" stroke={FACE} strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        )}

        {eyesClosed ? (
          <g stroke={FACE} strokeWidth="5" fill="none" strokeLinecap="round">
            <path d="M33 70 Q42 58 51 70" />
            <path d="M69 70 Q78 58 87 70" />
          </g>
        ) : (
          <g className="dobra__eyes">
            <circle cx="42" cy="68" r={mood === 'wow' ? 14 : 12} fill="#fff" stroke={FACE} strokeWidth="2.5" />
            {mood === 'wink' ? (
              <path d="M66 70 Q78 62 90 70" stroke={FACE} strokeWidth="5" fill="none" strokeLinecap="round" />
            ) : (
              <circle cx="78" cy="68" r={mood === 'wow' ? 14 : 12} fill="#fff" stroke={FACE} strokeWidth="2.5" />
            )}
            <g className="dobra__pupils">
              <circle cx="43" cy="69" r={mood === 'wow' ? 4.5 : 6} fill={FACE} />
              {mood !== 'wink' && <circle cx="79" cy="69" r={mood === 'wow' ? 4.5 : 6} fill={FACE} />}
              <circle cx="45" cy="66" r="1.8" fill="#fff" />
              {mood !== 'wink' && <circle cx="81" cy="66" r="1.8" fill="#fff" />}
            </g>
          </g>
        )}

        {/* bochechas */}
        <ellipse cx="30" cy="84" rx="6" ry="3.5" fill="rgba(59,227,127,.55)" />
        <ellipse cx="90" cy="84" rx="6" ry="3.5" fill="rgba(59,227,127,.55)" />

        {/* boca */}
        {mood === 'happy' || mood === 'proud' ? (
          <path d="M48 84 Q60 100 72 84 Z" fill={FACE} />
        ) : mood === 'wow' ? (
          <ellipse cx="60" cy="90" rx="6" ry="7" fill={FACE} />
        ) : mood === 'think' ? (
          <path d="M52 90 Q60 87 70 92" stroke={FACE} strokeWidth="4" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M50 86 Q60 95 70 86" stroke={FACE} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        )}
      </g>

      {/* braço direito: muda conforme a pose */}
      <g className="dobra__arm dobra__arm--r">
        {pose === 'point' && (
          <>
            <path d="M106 90 Q126 84 142 74" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="143" cy="73" r="6" fill={INK} />
            <path d="M146 70 L156 64" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          </>
        )}
        {(pose === 'wave' || pose === 'hold' || pose === 'cheer') && (
          <>
            <path d="M106 92 Q128 70 126 46" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="126" cy="44" r="6" fill={INK} />
          </>
        )}
        {pose === 'lens' && (
          <>
            <path d="M106 96 Q122 92 126 80" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M128 76 L134 66" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <circle cx="140" cy="54" r="13" fill="rgba(255,255,255,.55)" stroke={INK} strokeWidth="4.5" />
          </>
        )}
        {pose === 'idle' && (
          <>
            <path d="M106 96 Q120 108 118 124" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="118" cy="126" r="6" fill={INK} />
          </>
        )}
      </g>
    </svg>
  )
}
