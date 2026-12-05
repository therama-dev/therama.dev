import Head from 'next/head'
import Script from 'next/script'
import { AnimatePresence } from 'motion/react'
import Container from './container'
import PageTransition from './page-transition'
import SiteFooter from './site-footer'
import SiteHeader from './site-header'
import { site } from '../lib/site'

export default function Layout({ children, pageKey }) {
  return (
    <div className="relative flex min-h-svh flex-col overflow-x-hidden">
      {/* Decorative background — purely visual, hidden from assistive tech. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-blueprint opacity-70" />
        <div className="absolute left-1/2 top-[-18rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-halo blur-2xl sm:h-[42rem] sm:w-[42rem]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <Head>
        <title>{site.title}</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta name="description" content={site.description} />
        <meta name="keywords" content="Rama Subba Reddy, Therama, Senior Software Engineer, portfolio, React, Next.js, TypeScript" />
        <meta name="author" content="Rama Subba Reddy" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="Rama Subba Reddy - Senior Software Engineer" />
        <meta property="og:description" content={site.description} />
        <meta property="og:image" content="https://cdn.therama.dev/apps/images/therama-dev-large.png" />
        <meta property="og:url" content={site.url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="therama.dev" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rama Subba Reddy - Senior Software Engineer" />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content="https://cdn.therama.dev/apps/images/therama-dev-large.png" />
      </Head>

      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-XJRSB73WJX"
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XJRSB73WJX');
        `}
      </Script>

      <SiteHeader />

      <main className="flex flex-1 items-center justify-center px-0 py-24 sm:py-28">
        <Container>
          <div className="relative">
            {/* Hairline frame that separates content from the backdrop. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-5 -inset-y-8 rounded-[2rem] border border-line/70 bg-surface/40 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset] backdrop-blur-sm sm:-inset-x-10 sm:-inset-y-10"
            />
            <div className="relative flex flex-col items-center">
              <AnimatePresence mode="wait" initial={false}>
                <PageTransition key={pageKey}>{children}</PageTransition>
              </AnimatePresence>
              <div className="my-8 h-px w-16 bg-line" aria-hidden="true" />
              <SiteFooter />
            </div>
          </div>
        </Container>
      </main>
    </div>
  )
}
