import { motion } from 'motion/react'
import Layout from '../components/layout'

const paragraphs = [
  "Hi, I'm Rama! I am a Senior Software Engineer at Wipro with a passion for developing web applications that make a positive impact on peoples lives.",
  'In addition to coding and learning new tech, I enjoy exploring the outdoors, traveling, and spending time with my family and friends. I also love to play video games, watch movies, and TV shows, Cricket, Tennis and listen to music. Some of my favorite hobbies include cooking, photography, hanging with my dog.',
]

const lists = [
  {
    heading: 'What I do',
    items: [
      'Architect and ship performant JavaScript applications with clean, reusable component patterns.',
      'Mentor teams on Angular, modern React tooling, TailwindCSS flows and frontend performance debugging.',
      'Tinker with UI motion and accessibility to make every interaction feel intentional.',
    ],
  },
  {
    heading: 'Currently',
    items: [
      'Polishing therama.dev and experimenting with new layouts.',
      'Exploring how to blend storytelling with technical portfolios.',
    ],
  },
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

        {lists.map((list) => (
          <section key={list.heading} className="mt-8">
            <h2 className="text-[16px] font-semibold text-ink sm:text-[17px]">{list.heading}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.85] text-muted sm:text-[15px]">
              {list.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </motion.div>
    </Layout>
  )
}
