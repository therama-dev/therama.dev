import { motion } from 'motion/react'
import Layout from './layout'

export default function LegalPage({ pageKey, title, updated, sections }) {
  return (
    <Layout pageKey={pageKey}>
      <motion.div
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
        className="w-full max-w-2xl"
      >
        <motion.h1
          variants={{
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
          }}
          className="text-[22px] font-semibold text-ink sm:text-[26px]"
        >
          {title}
        </motion.h1>
        <motion.p
          variants={{
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
          }}
          className="mt-2 text-[13px] text-muted"
        >
          Last updated: {updated}
        </motion.p>

        {sections.map((section) => (
          <motion.section
            key={section.heading}
            variants={{
              initial: { opacity: 0, y: 14 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-7"
          >
            <h2 className="text-[16px] font-semibold text-ink sm:text-[17px]">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-2 text-pretty text-[14px] leading-[1.85] text-muted sm:text-[15px]">
                {paragraph}
              </p>
            ))}
          </motion.section>
        ))}
      </motion.div>
    </Layout>
  )
}
