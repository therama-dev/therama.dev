import { motion } from 'motion/react'
import Layout from '../components/layout'

const paragraphs = [
  "Hi, I'm Rama! I am a Senior Software Engineer at Wipro with a passion for developing web applications that make a positive impact on peoples lives.",
  'In addition to coding and learning new tech, I enjoy exploring the outdoors, traveling, and spending time with my family and friends. I also love to play video games, watch movies, and TV shows, Cricket, Tennis and listen to music. Some of my favorite hobbies include cooking, photography, hanging with my dog.',
]

export default function About() {
  return (
    <Layout pageKey="about">
      <motion.div
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.12 } } }}
        className="w-full max-w-2xl"
      >
        <motion.p
          variants={{
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
          }}
          className="text-balance text-[15px] font-medium leading-relaxed text-ink sm:text-[17px]"
        >
          {paragraphs[0]}
        </motion.p>

        <motion.div
          variants={{
            initial: { opacity: 0, scaleX: 0.2 },
            animate: {
              opacity: 1,
              scaleX: 1,
              transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          style={{ originX: 0 }}
          className="my-7 h-px w-20 bg-gradient-to-r from-accent to-transparent"
          aria-hidden="true"
        />

        <motion.p
          variants={{
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
          }}
          className="text-pretty text-[14px] leading-[1.85] text-muted sm:text-[15px]"
        >
          {paragraphs[1]}
        </motion.p>
      </motion.div>
    </Layout>
  )
}
