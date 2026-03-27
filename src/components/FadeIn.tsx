import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const itemVariants = {
  initial: { opacity: 0, y: 12 },
  animate: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

export default function FadeIn({ children, delay = 0, className = '' }: Props) {
  return (
    <motion.div
      variants={itemVariants}
      initial="initial"
      animate="animate"
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}
