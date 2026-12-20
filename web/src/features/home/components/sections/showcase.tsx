/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { ArrowRight, Waypoints } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Link } from '@tanstack/react-router'

import { AnimateInView } from '@/components/animate-in-view'
import { getLobeIcon } from '@/lib/lobe-icon'
import { cn } from '@/lib/utils'

const ORBIT_PROVIDERS = [
  'OpenAI',
  'Claude.Color',
  'Gemini.Color',
  'DeepSeek.Color',
  'Qwen.Color',
  'Doubao.Color',
] as const

const MARQUEE_PROVIDERS = [
  'OpenAI',
  'Claude.Color',
  'Gemini.Color',
  'DeepSeek.Color',
  'Qwen.Color',
  'Doubao.Color',
  'Mistral.Color',
  'Moonshot.Color',
  'XAI.Color',
  'Zhipu.Color',
] as const

function OrbitVisual() {
  const { t } = useTranslation()

  return (
    <div className='relative mx-auto flex size-[300px] items-center justify-center sm:size-[340px]'>
      {/* orbit rings */}
      <div
        aria-hidden
        className='absolute inset-0 rounded-full border border-border/40'
      />
      <div
        aria-hidden
        className='absolute inset-[15%] rounded-full border border-dashed border-border/40'
      />
      <div
        aria-hidden
        className='showcase-orbit-ring absolute inset-0 rounded-full'
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 280deg, color-mix(in oklch, var(--primary) 60%, transparent) 330deg, transparent 360deg)',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
          WebkitMask:
            'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
        }}
      />
      <div
        aria-hidden
        className='showcase-orbit-ring-reverse absolute inset-[15%] rounded-full'
        style={{
          background:
            'conic-gradient(from 180deg, transparent 0deg, transparent 270deg, color-mix(in oklch, var(--chart-5) 60%, transparent) 320deg, transparent 360deg)',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
          WebkitMask:
            'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
        }}
      />

      {/* orbiting provider chips (top + bottom anchors on outer ring) */}
      {ORBIT_PROVIDERS.map((icon, i) => {
        const positions = [
          'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2',
          'right-[6%] top-[18%]',
          'right-0 top-1/2 translate-y-1/2',
          'right-[6%] bottom-[18%]',
          'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2',
          'left-[6%] top-[18%]',
        ]
        return (
          <div
            key={icon}
            className={cn(
              'showcase-float border-border/60 bg-background absolute flex size-11 items-center justify-center rounded-xl border shadow-sm sm:size-12',
              positions[i]
            )}
            style={{ animationDelay: `${i * 0.8}s` }}
            title={icon.replace('.Color', '')}
          >
            {getLobeIcon(icon, 22)}
          </div>
        )
      })}

      {/* center gateway node */}
      <div className='border-border/60 bg-background relative z-10 flex size-24 flex-col items-center justify-center gap-1.5 rounded-2xl border shadow-lg shadow-primary/5 sm:size-28'>
        <div className='from-primary/15 to-chart-5/15 absolute inset-0 rounded-2xl bg-gradient-to-br' />
        <Waypoints className='text-primary relative size-7' strokeWidth={1.5} />
        <span className='text-foreground/70 relative text-[10px] font-semibold tracking-wider uppercase'>
          {t('Gateway')}
        </span>
        <span className='showcase-pulse-dot absolute -top-1 -right-1 flex size-3'>
          <span className='bg-chart-5 absolute inline-flex h-full w-full rounded-full opacity-60' />
          <span className='bg-chart-5 relative inline-flex size-3 rounded-full' />
        </span>
      </div>
    </div>
  )
}

function ProviderMarquee() {
  const row = (ariaHidden: boolean, keyPrefix: string) => (
    <div
      aria-hidden={ariaHidden}
      className='flex shrink-0 items-center gap-3 pr-3'
    >
      {MARQUEE_PROVIDERS.map((icon) => (
        <div
          key={`${keyPrefix}-${icon}`}
          className='border-border/40 bg-muted/30 text-muted-foreground hover:border-primary/30 hover:text-foreground flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors'
        >
          {getLobeIcon(icon, 16)}
          <span>{icon.replace('.Color', '')}</span>
        </div>
      ))}
    </div>
  )

  return (
    <div className='showcase-marquee-container relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]'>
      <div className='showcase-marquee flex w-max'>
        {row(false, 'a')}
        {row(true, 'b')}
      </div>
    </div>
  )
}

export function Showcase() {
  const { t } = useTranslation()

  const stats = [
    { value: '40+', label: t('upstream providers') },
    { value: '100+', label: t('models supported') },
    { value: '99.9%', label: t('uptime target') },
  ]

  return (
    <section className='relative z-10 overflow-hidden px-6 py-24 md:py-32'>
      {/* aurora background */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
      >
        <div
          className='showcase-aurora absolute -top-40 left-1/4 h-[420px] w-[620px] rounded-full opacity-25 blur-[100px] dark:opacity-20'
          style={{
            background:
              'radial-gradient(ellipse, oklch(0.72 0.18 250 / 80%), transparent 70%)',
          }}
        />
        <div
          className='showcase-aurora absolute top-1/3 -right-40 h-[380px] w-[540px] rounded-full opacity-20 blur-[100px] dark:opacity-15'
          style={{
            animationDelay: '-9s',
            background:
              'radial-gradient(ellipse, oklch(0.68 0.19 325 / 70%), transparent 70%)',
          }}
        />
      </div>

      <div className='mx-auto max-w-6xl'>
        <AnimateInView className='mb-14 text-center md:mb-20'>
          <p className='text-muted-foreground mb-3 text-xs font-medium tracking-widest uppercase'>
            {t('One Gateway, Every Model')}
          </p>
          <h2 className='text-2xl font-bold tracking-tight md:text-3xl'>
            {t('Route anything.')}
            <span className='from-primary via-chart-4 to-chart-5 showcase-shimmer-text bg-gradient-to-r bg-clip-text text-transparent'>
              {t(' Pay for what you use.')}
            </span>
          </h2>
          <p className='text-muted-foreground/80 mx-auto mt-4 max-w-xl text-sm leading-relaxed md:text-base'>
            {t(
              'One endpoint in front of every major AI provider, with billing, rate limiting and observability built in.'
            )}
          </p>
        </AnimateInView>

        <div className='grid items-center gap-12 lg:grid-cols-2 lg:gap-8'>
          <AnimateInView animation='fade-left'>
            <OrbitVisual />
          </AnimateInView>

          <div>
            <AnimateInView animation='fade-right' delay={100}>
              <h3 className='mb-3 text-lg font-semibold'>
                {t('Bring your own keys. Keep your stack.')}
              </h3>
              <p className='text-muted-foreground mb-6 text-sm leading-relaxed'>
                {t(
                  'Connect OpenAI, Claude, Gemini, DeepSeek, Qwen and dozens more behind one API. Switch models without touching client code.'
                )}
              </p>
            </AnimateInView>

            <AnimateInView animation='fade-right' delay={200}>
              <div className='mb-8 grid grid-cols-3 gap-4'>
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className='border-border/40 bg-muted/20 rounded-xl border px-4 py-3 text-center'
                  >
                    <div className='from-foreground to-foreground/60 bg-gradient-to-r bg-clip-text text-xl font-bold text-transparent tabular-nums'>
                      {s.value}
                    </div>
                    <div className='text-muted-foreground mt-0.5 text-[11px] leading-tight'>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </AnimateInView>

            <AnimateInView animation='fade-right' delay={300}>
              <Link
                to='/pricing'
                className='group border-border/50 hover:border-primary/40 hover:bg-muted/40 inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors'
              >
                {t('Explore models')}
                <ArrowRight className='size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Link>
            </AnimateInView>
          </div>
        </div>

        <AnimateInView className='mt-16 md:mt-20' delay={100}>
          <ProviderMarquee />
        </AnimateInView>
      </div>
    </section>
  )
}
