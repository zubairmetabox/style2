'use client';

import { motion } from 'framer-motion';

const STREAMS = Array.from({ length: 18 }).map((_, index) => ({
  id: index,
  top: `${(index + 1) * 5}%`,
  duration: 4 + (index % 6)
}));

export function DataStream() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {STREAMS.map((stream) => (
        <motion.div
          key={stream.id}
          className="absolute left-[-20%] h-px w-[45%] bg-gradient-to-r from-transparent via-neon/60 to-transparent"
          style={{ top: stream.top }}
          initial={{ x: '-10%', opacity: 0.2 }}
          animate={{ x: '160%', opacity: [0.08, 0.45, 0.08] }}
          transition={{
            duration: stream.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'linear',
            delay: stream.id * 0.14
          }}
        />
      ))}
    </div>
  );
}
