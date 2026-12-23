import Head from 'next/head'
import Image from 'next/image'
import { motion } from 'motion/react'
import Layout from '../components/layout'
import { site } from '../lib/site'

const stagger = {
  animate: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
}

const rise = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Home() {
  return (
    <Layout pageKey="home">
      <Head>
        <meta name="google-adsense-account" content="ca-pub-8619596764534622" />
      </Head>
      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="flex w-full flex-col items-center text-center"
      >
        <motion.div variants={rise} className="relative mb-10">
          {/* Accent ring + halo framing the portrait. */}
          <span
            aria-hidden="true"
            className="absolute -inset-3 rounded-full bg-halo opacity-90 blur-md"
          />
          <span
            aria-hidden="true"
            className="absolute -inset-[3px] rounded-full bg-gradient-to-b from-accent/70 via-line/40 to-transparent"
          />
          <Image
            src="/rama.jpeg"
            alt="Rama"
            width={128}
            height={128}
            priority
            className="relative h-32 w-32 rounded-full object-cover shadow-lg ring-1 ring-line"
          />
        </motion.div>

        <motion.h1
          variants={rise}
          className="text-balance text-[1.6rem] font-semibold uppercase leading-tight tracking-[0.2em] text-ink sm:text-[2rem] sm:tracking-[0.24em]"
        >
          {site.displayName}
        </motion.h1>

        <motion.div variants={rise} className="my-8 flex items-center gap-4" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-line" />
          <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-line" />
        </motion.div>

        <motion.h2
          variants={rise}
          className="text-sm uppercase tracking-[0.32em] text-muted sm:text-base sm:tracking-[0.36em]"
        >
          {site.role}
        </motion.h2>

        <motion.p variants={rise} className="mt-8 max-w-xl text-pretty text-[14px] leading-[1.85] text-muted sm:text-[15px]">
          I build high-impact web applications and share ideas through side projects on therama.dev, including{' '}
          <a href="https://reelcast.therama.dev" className="text-ink underline underline-offset-4">
            Reelcast
          </a>
          , which tracks what is showing in Indian theatres and arriving on streaming. My work centres on Angular, React,
          TailwindCSS and frontend performance.
        </motion.p>
      </motion.div>
    </Layout>
  )
}
