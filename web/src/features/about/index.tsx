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
import { useQuery } from '@tanstack/react-query'
import {
  ArrowUpRight,
  Blocks,
  ChartNoAxesCombined,
  KeyRound,
  Route,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { RichContent } from '@/components/rich-content'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { isHttpUrl, isLikelyHtml } from '@/lib/content-format'
import { requireServerSuccess } from '@/lib/server-error-message'

import { getAboutContent } from './api'

function EmptyAboutState() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()
  const features = [
    {
      icon: Blocks,
      title: t('One API for every model'),
      description: t(
        'Connect to leading AI providers through a consistent, OpenAI-compatible interface.'
      ),
    },
    {
      icon: Route,
      title: t('Smarter model routing'),
      description: t(
        'Route requests across providers and channels to keep your applications moving.'
      ),
    },
    {
      icon: KeyRound,
      title: t('Fine-grained access'),
      description: t(
        'Manage API keys, users, and permissions from one self-hosted control plane.'
      ),
    },
    {
      icon: ChartNoAxesCombined,
      title: t('Usage you can understand'),
      description: t(
        'Track requests, tokens, and costs with clear, detailed usage records.'
      ),
    },
  ]
  const providers = [
    { name: 'OpenAI', indicatorClass: 'bg-emerald-500' },
    { name: 'Claude', indicatorClass: 'bg-amber-500' },
    { name: 'Gemini', indicatorClass: 'bg-blue-500' },
  ]

  return (
    <div className='mx-auto max-w-6xl px-4 py-10 sm:py-16'>
      <section className='relative isolate overflow-hidden rounded-3xl border bg-card px-6 py-12 shadow-sm sm:px-12 sm:py-16'>
        <div aria-hidden='true' className='pointer-events-none absolute -top-36 right-[-5rem] z-0 size-[30rem] rounded-full bg-primary/10 blur-3xl' />
        <div aria-hidden='true' className='pointer-events-none absolute -bottom-48 left-[-7rem] z-0 size-[28rem] rounded-full bg-primary/5 blur-3xl' />
        <div className='relative z-10 max-w-3xl'>
          <div className='text-primary mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold tracking-wide'>
            <Sparkles aria-hidden='true' className='size-3.5' />
            {t('One platform. Every model.')}
          </div>
          <h1 className='text-4xl font-semibold tracking-tight sm:text-6xl'>
            {t('Your AI stack,')} <span className='text-primary'>{t('connected.')}</span>
          </h1>
          <p className='text-muted-foreground mt-5 max-w-2xl text-base leading-7 sm:text-lg'>
            {t('New API brings models, providers, and usage management together behind one reliable gateway, built for teams that want control without the complexity.')}
          </p>
          <div className='mt-8 flex flex-wrap items-center gap-3'>
            <Button
              render={
                <a href='https://github.com/QuantumNous/new-api' target='_blank' rel='noopener noreferrer' />
              }
              size='lg'
            >
              {t('Explore the project')}
              <ArrowUpRight aria-hidden='true' />
            </Button>
            <span className='text-muted-foreground inline-flex items-center gap-2 px-2 text-sm'>
              <ShieldCheck aria-hidden='true' className='size-4 text-primary' />
              {t('Open source and self-hosted')}
            </span>
          </div>
        </div>
        <div aria-hidden='true' className='relative z-10 mt-12 grid max-w-3xl grid-cols-3 gap-3 sm:mt-16 sm:gap-4'>
          {providers.map((provider) => (
            <div key={provider.name} className='bg-background/70 flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-medium shadow-sm sm:py-4 sm:text-sm'>
              <span className={`size-2 rounded-full ${provider.indicatorClass}`} />
              {provider.name}
            </div>
          ))}
        </div>
      </section>

      <section className='py-12 sm:py-16' aria-labelledby='about-features-title'>
        <div className='mb-7 flex flex-col gap-2 sm:mb-8'>
          <p className='text-primary text-xs font-semibold tracking-[0.18em] uppercase'>{t('Built for the way you build')}</p>
          <h2 id='about-features-title' className='text-2xl font-semibold tracking-tight sm:text-3xl'>
            {t('Everything you need to run AI, in one place.')}
          </h2>
        </div>
        <div className='grid gap-4 sm:grid-cols-2'>
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className='bg-card/70 transition-colors hover:bg-card'>
                <CardContent className='flex gap-4 p-5 sm:p-6'>
                  <div className='bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl'>
                    <Icon aria-hidden='true' className='size-5' />
                  </div>
                  <div className='space-y-1.5'>
                    <h3 className='font-semibold'>{feature.title}</h3>
                    <p className='text-muted-foreground text-sm leading-6'>{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <footer className='border-t pt-6 text-xs leading-6 text-muted-foreground sm:flex sm:items-center sm:justify-between sm:gap-6'>
        <p>
          <a href='https://github.com/QuantumNous/new-api' target='_blank' rel='noopener noreferrer' className='text-foreground font-medium hover:text-primary'>New API</a>{' '}
          © {currentYear} {t('QuantumNous')} · {t('| Based on')}{' '}
          <a href='https://github.com/songquanpeng/one-api' target='_blank' rel='noopener noreferrer' className='hover:text-primary'>{t('One API')}</a>{' '}
          © 2023 <a href='https://github.com/songquanpeng' target='_blank' rel='noopener noreferrer' className='hover:text-primary'>{t('JustSong')}</a>
        </p>
        <a href='https://github.com/QuantumNous/new-api/blob/main/LICENSE' target='_blank' rel='noopener noreferrer' className='mt-2 inline-block hover:text-primary sm:mt-0'>
          {t('Licensed under AGPL v3.0')}
        </a>
      </footer>
    </div>
  )
}

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: async () => requireServerSuccess(await getAboutContent()),
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isHttpUrl(rawContent)
  const contentIsHtml = hasContent && isLikelyHtml(rawContent)

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto flex max-w-4xl flex-col gap-4 py-12'>
          <Skeleton className='h-8 w-[45%]' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
        </div>
      </PublicLayout>
    )
  }

  if (!hasContent) {
    return (
      <PublicLayout>
        <EmptyAboutState />
      </PublicLayout>
    )
  }

  if (isUrl) {
    return (
      <PublicLayout showMainContainer={false}>
        <iframe
          src={rawContent}
          className='h-[calc(100vh-3.5rem)] w-full border-0'
          title={t('About')}
          sandbox='allow-forms allow-popups allow-popups-to-escape-sandbox allow-scripts'
        />
      </PublicLayout>
    )
  }

  if (contentIsHtml) {
    return (
      <PublicLayout showMainContainer={false}>
        <RichContent
          mode='html'
          htmlVariant='isolated'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className='mx-auto max-w-6xl px-4 py-8'>
        <RichContent
          mode='markdown'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
      </div>
    </PublicLayout>
  )
}
