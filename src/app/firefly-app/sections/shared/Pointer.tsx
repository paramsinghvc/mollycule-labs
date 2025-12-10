import { motion, MotionStyle } from 'motion/react';
import Image from 'next/image';

export const Pointer = ({
  title,
  style,
}: {
  title: string;
  style: MotionStyle;
}) => (
  <motion.div className="flex gap-3 items-center" style={style}>
    <Image src="/apps/firefly/firefly.svg" width={20} height={20} alt="" />
    <h3 className="text-white text-lg md:text-2xl">{title}</h3>
  </motion.div>
);
