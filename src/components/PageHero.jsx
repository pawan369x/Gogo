import { Link } from 'react-router-dom'
import { ChevronRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { COLORS } from '../data/gogoData'
import { EASE_OUT } from './MotionPrimitives'

export default function PageHero({
  badge,
  title,
  highlight,
  subtitle,
  image,
  crumb,
  ctaLabel,
  ctaTo = '/contact',
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
      {image && (
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.25 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(112,199,171,0.16), transparent 45%), radial-gradient(circle at 85% 30%, rgba(239,30,36,0.14), transparent 40%), linear-gradient(180deg, rgba(8,13,18,0.6) 0%, #080D12 95%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mb-5 flex items-center gap-2 text-xs font-medium"
          style={{ color: 'rgba(249,235,209,0.65)' }}
        >
          <Link to="/" className="transition-colors hover:text-[#70C7AB]" style={{ textDecoration: 'none' }}>
            Home
          </Link>
          <ChevronRight size={14} />
          <span style={{ color: COLORS.mint }}>{crumb || title}</span>
        </motion.div>

        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: 'rgba(112,199,171,0.12)',
              borderColor: 'rgba(112,199,171,0.35)',
              color: COLORS.mint,
            }}
          >
            <Sparkles size={13} />
            {badge}
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT }}
          className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          style={{ color: COLORS.cream }}
        >
          {title}{' '}
          {highlight && (
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: `linear-gradient(120deg, ${COLORS.mint}, #A8E6CF)` }}
            >
              {highlight}
            </span>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT }}
          className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
          style={{ color: 'rgba(249,235,209,0.75)' }}
        >
          {subtitle}
        </motion.p>

        {ctaLabel && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to={ctaTo}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(120deg, ${COLORS.red}, ${COLORS.redDark})`,
                boxShadow: '0 10px 28px rgba(239,30,36,0.3)',
                textDecoration: 'none',
              }}
            >
              {ctaLabel}
            </Link>
            <Link
              to="/plan-trip"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all hover:bg-[#70C7AB]/15"
              style={{
                borderColor: 'rgba(112,199,171,0.45)',
                color: COLORS.mint,
                textDecoration: 'none',
              }}
            >
              Customize Trip
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  )
}
