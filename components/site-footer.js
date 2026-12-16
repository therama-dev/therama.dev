import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedinIn, faNpm, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { motion } from 'motion/react'
import { socials } from '../lib/site'

const icons = {
  github: faGithub,
  twitter: faTwitter,
  linkedin: faLinkedinIn,
  npm: faNpm,
}

export default function SiteFooter() {
  return (
    <div className="flex flex-col items-center gap-2">
      <motion.footer
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center gap-1"
      >
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
            className="group relative grid h-11 w-11 place-items-center rounded-full text-muted transition-colors duration-300 hover:text-accent"
          >
            <span className="absolute inset-0 scale-75 rounded-full bg-accent-soft/0 transition-all duration-300 group-hover:scale-100 group-hover:bg-accent-soft/70" />
            <FontAwesomeIcon
              icon={icons[social.icon]}
              className="relative text-[18px] transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        ))}
      </motion.footer>
      <div className="flex items-center gap-4 text-xs text-muted">
        <a href="/privacy" className="transition-colors duration-300 hover:text-accent">
          Privacy policy
        </a>
        <a href="/terms" className="transition-colors duration-300 hover:text-accent">
          Terms of use
        </a>
      </div>
    </div>
  )
}
