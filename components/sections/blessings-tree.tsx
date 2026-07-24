'use client';
import { Reveal } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

interface TreeBadge {
  name: string;
  x: string;
  y: string;
  color: 'pink' | 'blue' | 'green';
}

function LeafBadge({ name, color }: { name: string; color: 'pink' | 'blue' | 'green' }) {
  const styles = {
    pink: { bg: 'bg-white border-[#d4607a]', text: 'text-[#d4607a]', dot: 'bg-[#d4607a]' },
    blue: { bg: 'bg-white border-[#4a7fa5]', text: 'text-[#4a7fa5]', dot: 'bg-[#4a7fa5]' },
    green: { bg: 'bg-white border-[#3a7a4a]', text: 'text-[#3a7a4a]', dot: 'bg-[#3a7a4a]' },
  };
  const s = styles[color];
  return (
    <div className={`flex items-center gap-1.5 rounded-full border ${s.bg} px-3 py-1.5 shadow-md`}>
      <span className={`h-2 w-2 shrink-0 rounded-full ${s.dot}`} />
      <span className={`font-telugu text-sm font-medium ${s.text} whitespace-nowrap`}>{name}</span>
    </div>
  );
}

export function BlessingsTreeSection() {
  const { blessingsTree } = wedding;

  return (
    <section id="blessings-tree" className="mx-auto max-w-4xl px-6 py-4">
      <Reveal className="mb-8 text-center">
        <div className="mb-2 text-3xl">🌳</div>
        <h2 className="font-telugu text-4xl text-[#3b2d2d]">ఆశీర్వాద వృక్షం</h2>
        <span className="mx-auto mt-4 block h-px w-48 bg-gradient-to-r from-transparent via-[#c9a227]/60 to-transparent" />
        <p className="mt-4 font-telugu text-base text-[#7a6a5a]">
          మీ ఆశీస్సు ఈ పవిత్ర వృక్షంపై ఒక స్వర్ణ పత్రంగా వికసిస్తుంది.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative mx-auto" style={{ maxWidth: 640, height: 480 }}>
          {/* SVG Tree */}
          <svg
            viewBox="0 0 640 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Trunk */}
            <rect x="295" y="340" width="22" height="120" rx="8" fill="#8B5E3C" />
            <rect x="308" y="340" width="9" height="120" rx="4" fill="#6B4423" opacity="0.5" />

            {/* Left trunk branch */}
            <path d="M300 400 Q260 380 230 360" stroke="#8B5E3C" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M300 400 Q260 380 230 360" stroke="#6B4423" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.4" />

            {/* Right trunk branch */}
            <path d="M312 400 Q350 380 380 360" stroke="#8B5E3C" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M312 400 Q350 380 380 360" stroke="#6B4423" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.4" />

            {/* Main canopy - large center */}
            <ellipse cx="310" cy="220" rx="130" ry="110" fill="#4a8c5c" opacity="0.9" />
            <ellipse cx="310" cy="210" rx="110" ry="90" fill="#5aa06e" opacity="0.7" />

            {/* Left canopy */}
            <ellipse cx="185" cy="260" rx="100" ry="85" fill="#4a8c5c" opacity="0.85" />
            <ellipse cx="185" cy="252" rx="82" ry="68" fill="#5aa06e" opacity="0.65" />

            {/* Right canopy */}
            <ellipse cx="435" cy="260" rx="100" ry="85" fill="#4a8c5c" opacity="0.85" />
            <ellipse cx="435" cy="252" rx="82" ry="68" fill="#5aa06e" opacity="0.65" />

            {/* Small top canopy */}
            <ellipse cx="310" cy="150" rx="70" ry="60" fill="#5aa06e" opacity="0.8" />

            {/* Decorative dots / fruits */}
            {[
              [240, 200], [360, 190], [180, 250], [440, 240],
              [310, 170], [270, 280], [350, 270], [200, 300],
              [420, 290], [310, 240],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#f7a84a" opacity="0.75" />
            ))}

            {/* Branch lines inside canopy */}
            <path d="M305 340 Q290 290 260 250" stroke="#3a6e48" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
            <path d="M315 340 Q330 290 360 250" stroke="#3a6e48" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
            <path d="M305 340 Q280 270 220 240" stroke="#3a6e48" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.4" />
            <path d="M315 340 Q340 270 400 240" stroke="#3a6e48" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.4" />
          </svg>

          {/* Name badges positioned over the tree */}
          {blessingsTree.map((badge: TreeBadge, i: number) => (
            <div
              key={i}
              className="absolute"
              style={{ left: badge.x, top: badge.y, transform: 'translate(-50%, -50%)' }}
            >
              <LeafBadge name={badge.name} color={badge.color} />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
