import { motion } from 'framer-motion'

export const EASE_OUT = [0.22, 1, 0.36, 1]

export function StaggerContainer({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.09,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MotionCard({
  children,
  className = '',
  style,
  onClick,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      whileHover={{
        y: -7,
        scale: 1.015,
        transition: { type: 'spring', stiffness: 320, damping: 22 },
      }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export function StaggerCard({ children, className = '', style, onClick }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: EASE_OUT },
        },
      }}
      whileHover={{
        y: -7,
        scale: 1.015,
        transition: { type: 'spring', stiffness: 320, damping: 22 },
      }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export function FadeInUp({ children, className = '', delay = 0, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
