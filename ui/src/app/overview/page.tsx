"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';

const LOGO_SVG = (
  <svg width="52" height="52" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ol1" x1="0%" y1="0%" x2="60%" y2="100%">
        <stop offset="0%" stopColor="#9d55f5"/>
        <stop offset="100%" stopColor="#4a0fa3"/>
      </linearGradient>
      <linearGradient id="ol2" x1="100%" y1="0%" x2="40%" y2="100%">
        <stop offset="0%" stopColor="#bb88ff"/>
        <stop offset="100%" stopColor="#6610b8"/>
      </linearGradient>
    </defs>
    <path d="M18,178 C16,174 14,168 18,162 L62,28 C65,18 72,14 80,16 C88,18 90,26 87,34 L44,168 C42,176 36,182 28,181 C22,180 19,179 18,178Z" fill="url(#ol1)"/>
    <path d="M28,178 L70,44 L80,30 L75,24 L55,26 L36,172Z" fill="#2a0060" opacity="0.5"/>
    <path d="M114,34 C111,24 116,16 126,16 C134,16 140,22 142,30 L182,150 C185,160 182,170 174,174 C166,178 158,172 155,162 L126,88 L158,168 C162,178 156,186 146,185 C138,184 132,176 130,166 L94,36 C91,26 96,18 106,17 C112,16 116,22 114,34Z" fill="url(#ol2)"/>
    <path d="M50,116 C48,108 54,102 62,102 L138,102 C146,102 150,108 148,116 C146,124 140,128 132,128 L60,128 C52,128 52,124 50,116Z" fill="url(#ol1)"/>
    <path d="M30,160 C28,148 34,136 46,128 L62,128 C58,136 56,148 60,160 C64,172 60,180 50,180 C38,180 32,172 30,160Z" fill="url(#ol2)"/>
  </svg>
);

const features = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"/>
      </svg>
    ),
    title: "Voice Agents",
    description: "Build real-time AI voice agents for inbound & outbound calls with sub-second latency.",
    href: "/workflow",
    cta: "Create Agent",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5"/>
      </svg>
    ),
    title: "Campaigns",
    description: "Launch high-volume outbound calling campaigns at scale with intelligent retry logic.",
    href: "/campaigns",
    cta: "Start Campaign",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
      </svg>
    ),
    title: "Models & Providers",
    description: "Connect any LLM, STT, or TTS provider — OpenAI, Deepgram, ElevenLabs, and more.",
    href: "/model-configurations",
    cta: "Configure Models",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6Z"/>
      </svg>
    ),
    title: "Telephony",
    description: "Connect Twilio, Vonage, Telnyx, or any SIP provider for real phone call routing.",
    href: "/telephony-configurations",
    cta: "Setup Telephony",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z"/>
      </svg>
    ),
    title: "Tools & Integrations",
    description: "Give your agents tools — calendar booking, CRM lookups, custom APIs, and webhooks.",
    href: "/tools",
    cta: "Add Tools",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/>
      </svg>
    ),
    title: "Analytics & Reports",
    description: "Track call outcomes, agent performance, latency metrics and usage in real time.",
    href: "/reports",
    cta: "View Reports",
  },
];

export default function OverviewPage() {
  const { user, provider } = useAuth();
  const firstName = user?.displayName?.split(" ")[0] || (user as any)?.email?.split("@")[0] || null;

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Hero section */}
      <div className="relative overflow-hidden border-b" style={{ borderColor: 'var(--border)' }}>
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 60% 80% at 50% -20%, oklch(from var(--av-purple-500) l c h / 0.12) 0%, transparent 70%)'
        }} />
        <div className="relative max-w-5xl mx-auto px-8 py-14">
          <div className="flex items-start gap-5">
            <div className="flex-shrink-0 mt-1">
              {LOGO_SVG}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--av-purple-400)',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  border: '1px solid oklch(from var(--av-purple-400) l c h / 0.3)',
                  background: 'oklch(from var(--av-purple-500) l c h / 0.08)',
                }}>Autonomy AI</span>
                <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>v1.24.0</span>
              </div>
              <h1 style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 1.1,
                marginBottom: '0.75rem',
              }}>
                {firstName ? (
                  <>Welcome back, <span style={{ color: 'var(--av-purple-400)' }}>{firstName}</span></>
                ) : (
                  <>Voice AI, <span style={{ color: 'var(--av-purple-400)' }}>reimagined</span></>
                )}
              </h1>
              <p style={{ fontSize: '1rem', color: 'var(--muted-foreground)', maxWidth: '520px', lineHeight: 1.6 }}>
                Build, deploy and scale AI voice agents for any use case — customer support, sales, scheduling, and beyond.
              </p>
            </div>
          </div>

          {/* Quick stats strip */}
          <div className="mt-10 flex flex-wrap gap-6">
            {[
              { label: 'Sub-second latency', value: '<800ms' },
              { label: 'Providers', value: '10+' },
              { label: 'Telephony', value: '6 carriers' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--av-purple-400)' }}>
                  {stat.value}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature grid */}
      <div className="max-w-5xl mx-auto px-8 py-12">
        <div style={{
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--av-purple-400)',
          marginBottom: '1.5rem',
          fontFamily: "'Syne', sans-serif",
        }}>Platform modules</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <Link key={feature.title} href={feature.href} style={{ textDecoration: 'none' }}>
              <div
                className="group h-full rounded-xl border p-5 transition-all duration-200"
                style={{
                  background: 'var(--card)',
                  borderColor: 'var(--border)',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = 'oklch(from var(--av-purple-400) l c h / 0.5)';
                  el.style.boxShadow = '0 0 0 1px oklch(from var(--av-purple-500) l c h / 0.08), 0 8px 24px oklch(from var(--av-purple-900) l c h / 0.1)';
                  el.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = 'var(--border)';
                  el.style.boxShadow = 'none';
                  el.style.transform = 'translateY(0)';
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div style={{
                    width: '36px', height: '36px',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'oklch(from var(--av-purple-500) l c h / 0.1)',
                    color: 'var(--av-purple-400)',
                    border: '1px solid oklch(from var(--av-purple-400) l c h / 0.2)',
                  }}>
                    {feature.icon}
                  </div>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: 'var(--muted-foreground)', opacity: 0.4, transition: 'opacity 200ms' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
                  </svg>
                </div>
                <h3 style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '15px', fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--foreground)',
                  marginBottom: '6px',
                }}>{feature.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--muted-foreground)', lineHeight: 1.55 }}>
                  {feature.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex items-center gap-4 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
          <Button asChild style={{ background: 'linear-gradient(135deg, #8b21e8, #5a0db0)', color: '#fff', fontFamily: "'Syne', sans-serif", fontWeight: 700, letterSpacing: '-0.01em', padding: '0.6rem 1.4rem' }}>
            <Link href="/workflow/create">Create your first agent →</Link>
          </Button>
          <a href="https://docs.autonomy-voice.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: 'var(--muted-foreground)', textDecoration: 'none' }} className="hover:text-foreground transition-colors">
            Read the docs ↗
          </a>
        </div>
      </div>
    </div>
  );
}
