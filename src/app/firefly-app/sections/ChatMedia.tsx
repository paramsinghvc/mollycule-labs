import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { useAnimatedTransform } from './shared/useAnimatedTransform';
import { Pointer } from './shared/Pointer';
import { AnimatedImage } from './shared/AnimatedImage';

const ChatMedia = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const titleAnim = useAnimatedTransform(scrollYProgress, {
    start: 0,
    midIn: 0.1,
    midOut: 0.6,
    end: 0.7,
  });

  const firstItemAnim = useAnimatedTransform(scrollYProgress, {
    start: 0.1,
    midIn: 0.2,
    midOut: 0.6,
    end: 0.7,
  });

  const secondItemAnim = useAnimatedTransform(scrollYProgress, {
    start: 0.2,
    midIn: 0.3,
    midOut: 0.7,
    end: 0.8,
  });

  const thirdItemAnim = useAnimatedTransform(scrollYProgress, {
    start: 0.3,
    midIn: 0.4,
    midOut: 0.8,
    end: 0.9,
  });

  const items = [
    {
      title: 'Share albums',
      image: '/apps/firefly/screenshots/chatAlbums.png',
      alt: 'Firefly grid screen',
      anim: firstItemAnim,
    },
    {
      title: 'Share photos',
      image: '/apps/firefly/screenshots/chatImage.png',
      alt: 'Firefly filters screen',
      anim: secondItemAnim,
    },
    {
      title: 'Share Live location',
      image: '/apps/firefly/screenshots/chatLocation.png',
      alt: 'Firefly filters screen',
      anim: thirdItemAnim,
    },
  ];

  return (
    <section
      ref={ref}
      className="relative w-full h-[200vh] bg-fixed"
      id="chatMedia"
    >
      <div className="sticky top-0 h-dvh w-full flex flex-col items-center justify-start p-20">
        <motion.h1
          className="text-white text-3xl md:text-4xl text-center mb-8"
          style={titleAnim}
        >
          Share media in chats
        </motion.h1>

        <div className="flex items-center justify-around w-full h-full flex-col md:flex-row">
          {/* Left column (text pointers) */}
          <div className="flex flex-col gap-4">
            {items.map(({ title, anim }) => (
              <Pointer key={title} title={title} style={anim} />
            ))}
          </div>

          {/* Right column (animated images) */}
          <div className="flex h-full items-center gap-8 overflow-x-auto md:overflow-x-hidden overflow-y-hidden">
            {items.map(({ image, alt, anim, title }) => (
              <AnimatedImage key={title} src={image} alt={alt} style={anim} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatMedia;
