'use client';
import { Reveal } from '@/components/ornaments';
import { wedding } from '@/lib/wedding-data';

interface FamilyMember {
  role: string;
  name: string;
  detail: string;
}

function FlowerIcon({ color }: { color: 'pink' | 'blue' }) {
  const c = color === 'pink' ? '#d4607a' : '#4a7fa5';
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <ellipse
          key={i}
          cx={20 + 9 * Math.cos((angle * Math.PI) / 180)}
          cy={20 + 9 * Math.sin((angle * Math.PI) / 180)}
          rx="5"
          ry="3"
          transform={`rotate(${angle} ${20 + 9 * Math.cos((angle * Math.PI) / 180)} ${20 + 9 * Math.sin((angle * Math.PI) / 180)})`}
          fill={c}
          opacity="0.85"
        />
      ))}
      <circle cx="20" cy="20" r="5" fill={c} />
    </svg>
  );
}

function FamilyCard({
  title,
  subtitle,
  members,
  color,
  delay,
}: {
  title: string;
  subtitle: string;
  members: FamilyMember[];
  color: 'pink' | 'blue';
  delay: number;
}) {
  const dotColor = color === 'pink' ? 'bg-[#d4607a]' : 'bg-[#4a7fa5]';
  const titleColor = color === 'pink' ? 'text-[#d4607a]' : 'text-[#4a7fa5]';
  const roleColor = color === 'pink' ? 'text-[#d4607a]' : 'text-[#4a7fa5]';

  return (
    <Reveal delay={delay} className="w-full">
      <div className="rounded-3xl border border-[#e6d9bf] bg-[#fdfaf4] p-8 shadow-sm">
        {/* Header */}
        <div className="mb-6 flex flex-col items-center text-center">
          <FlowerIcon color={color} />
          <h3 className={`mt-3 font-telugu text-2xl ${titleColor}`}>{title}</h3>
          <p className="mt-1 font-telugu text-sm text-[#7a6a5a]">{subtitle}</p>
          <span className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-[#c9a227]/50 to-transparent" />
        </div>

        {/* Members */}
        <div className="space-y-6">
          {members.map((member, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${dotColor}`} />
              <div>
                <p className={`font-telugu text-xs ${roleColor}`}>{member.role}</p>
                <p className="font-telugu text-lg text-[#3b2d2d]">{member.name}</p>
                <p className="font-telugu text-sm text-[#7a6a5a]">{member.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function FamilyDetailsSection() {
  const { family } = wedding;

  return (
    <section id="family" className="mx-auto max-w-5xl px-6 py-4">
      <Reveal className="mb-10 text-center">
        <p className="font-telugu text-sm text-[#c9a227]">♡ కుటుంబ వివరాలు ♡</p>
        <h2 className="mt-2 font-telugu text-4xl text-[#3b2d2d]">కుటుంబ సభ్యులు</h2>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        <FamilyCard
          title={family.bride.title}
          subtitle={family.bride.subtitle}
          members={family.bride.members}
          color="pink"
          delay={0}
        />
        <FamilyCard
          title={family.groom.title}
          subtitle={family.groom.subtitle}
          members={family.groom.members}
          color="blue"
          delay={0.15}
        />
      </div>
    </section>
  );
}
