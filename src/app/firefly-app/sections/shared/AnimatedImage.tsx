import { motion, MotionStyle } from 'motion/react';
import Image from 'next/image';

export const MotionImage = motion(Image);
interface AnimatedImageProps {
  src: string;
  alt: string;
  style: MotionStyle;
}

export const AnimatedImage = ({ src, alt, style }: AnimatedImageProps) => (
  <MotionImage
    src={src}
    width={519}
    height={1056}
    alt={alt}
    className="object-contain max-h-[80%] w-auto"
    style={style}
  />
);
