import { motion } from 'motion/react'
import Layout from '../components/layout'

export default function Projects() {
  return (
    <Layout pageKey="projects">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        <p className="text-center text-sm uppercase tracking-[0.32em] text-muted">projects</p>
      </motion.div>
    </Layout>
  )
}
