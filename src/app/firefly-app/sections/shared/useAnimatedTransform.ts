import { MotionValue } from 'motion';
import { useTransform } from 'motion/react';

export interface AnimatedItemConfig {
  start: number;
  midIn: number;
  midOut: number;
  end: number;
}

export const useAnimatedTransform = (
  scrollYProgress: MotionValue<number>,
  { start, midIn, midOut, end }: AnimatedItemConfig
) => {
  const opacity = useTransform(
    scrollYProgress,
    [start, midIn, midOut, end],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [start, midIn, midOut, end],
    [100, 0, 0, -100]
  );
  return { opacity, y };
};
