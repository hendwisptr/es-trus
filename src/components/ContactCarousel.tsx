import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import './ContactCarousel.css';

export interface ContactItem {
  id: string;
  title: string;
  description: string;
  subtitle: string;
  link: string;
  type: 'whatsapp' | 'instagram' | 'maps';
  color: string;
  bgColor: string;
}

interface ContactCarouselItemProps {
  key?: React.Key;
  item: ContactItem;
  index: number;
  itemWidth: number;
  trackItemOffset: number;
  x: any;
  transition: any;
}

const renderIcon = (type: string, color: string) => {
  switch (type) {
    case 'whatsapp':
      return (
        <img src="/wa.png" alt="WhatsApp" className="w-14 h-14 object-contain" />
      );
    case 'instagram':
      return (
        <Instagram size={38} strokeWidth={1.5} style={{ color }} />
      );
    case 'maps':
      return (
        <MapPin size={38} strokeWidth={1.5} style={{ color }} />
      );
    default:
      return null;
  }
};

const getButtonText = (type: string) => {
  switch (type) {
    case 'whatsapp':
      return 'Kirim Chat';
    case 'instagram':
      return 'Buka Instagram';
    case 'maps':
      return 'Lihat Rute';
    default:
      return 'Hubungi';
  }
};

const getSoftColor = (color: string) => {
  if (color === '#25D366') return 'rgba(37, 211, 102, 0.12)';
  if (color === '#E1306C') return 'rgba(225, 48, 108, 0.12)';
  if (color === '#0ea5e9') return 'rgba(14, 165, 233, 0.12)';
  return 'rgba(2, 132, 199, 0.05)';
};

function ContactCarouselItem({
  item,
  index,
  itemWidth,
  trackItemOffset,
  x,
  transition
}: ContactCarouselItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const range = [-(index + 1) * trackItemOffset, -index * trackItemOffset, -(index - 1) * trackItemOffset];
  const outputRange = [20, 0, -20]; // Subtle 3D rotation for fluid styling
  const rotateY = useTransform(x, range, outputRange, { clamp: false });

  return (
    <motion.a
      key={`${item.id}-${index}`}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-carousel-item group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: itemWidth,
        rotateY: rotateY,
        backgroundColor: item.bgColor,
        borderColor: 'rgba(2, 132, 199, 0.08)'
      }}
      transition={transition}
    >
      {/* 45-degree Soft Gradient Hover Overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `linear-gradient(to top right, ${getSoftColor(item.color)} 0%, #ffffff 100%)`
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between p-6 sm:p-8 min-h-[300px]">
        {/* Header containing icon and link bubble */}
        <div className="flex justify-between items-start w-full">
          {renderIcon(item.type, item.color)}

          <div className="p-2.5 rounded-full bg-white/80 border border-sky-100/40 text-slate-700 shadow-2xs group-hover:bg-black group-hover:text-white group-hover:border-transparent transition-all duration-300">
            <ArrowUpRight size={18} strokeWidth={2.5} />
          </div>
        </div>

        {/* Text Area */}
        <div className="mt-6 flex-1 flex flex-col justify-end">
          <h3 className="text-xl font-black tracking-tight text-slate-900 leading-tight">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed mt-2 line-clamp-3">
            {item.description}
          </p>
        </div>

        {/* Accent Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200/40 flex justify-between items-center w-full">
          <span className="text-xs sm:text-sm font-black text-slate-800 tracking-tight truncate max-w-[170px]">
            {item.subtitle}
          </span>
          <span
            className="text-xs font-black px-4 py-2 rounded-full border shadow-5xs transition-all duration-300 pointer-events-none backdrop-blur-md"
            style={{
              backgroundColor: isHovered ? item.color : 'rgba(255, 255, 255, 0.45)',
              color: isHovered ? '#ffffff' : item.color,
              borderColor: isHovered ? item.color : 'rgba(255, 255, 255, 0.65)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)'
            }}
          >
            {getButtonText(item.type)}
          </span>
        </div>
      </div>
    </motion.a>
  );
}

interface ContactCarouselProps {
  items: ContactItem[];
  baseWidth?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
}

const DRAG_BUFFER = 40;
const VELOCITY_THRESHOLD = 500;
const GAP = 20;
const SPRING_OPTIONS = { type: 'spring', stiffness: 350, damping: 35 };

export default function ContactCarousel({
  items = [],
  baseWidth = 340,
  autoplay = false,
  autoplayDelay = 4000,
  pauseOnHover = true,
  loop = false
}: ContactCarouselProps) {
  const [dynamicWidth, setDynamicWidth] = useState(baseWidth);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        // Full width minus safe container paddings on mobile
        setDynamicWidth(window.innerWidth - 40);
      } else {
        setDynamicWidth(baseWidth);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [baseWidth]);

  const containerPadding = 16;
  const itemWidth = dynamicWidth - containerPadding * 2;
  const trackItemOffset = itemWidth + GAP;

  const itemsForRender = useMemo(() => {
    if (!loop) return items;
    if (items.length === 0) return [];
    return [items[items.length - 1], ...items, items[0]];
  }, [items, loop]);

  const [position, setPosition] = useState(loop ? 1 : 0);
  const x = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pauseOnHover && containerRef.current) {
      const container = containerRef.current;
      const handleMouseEnter = () => setIsHovered(true);
      const handleMouseLeave = () => setIsHovered(false);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [pauseOnHover]);

  useEffect(() => {
    if (!autoplay || itemsForRender.length <= 1) return undefined;
    if (pauseOnHover && isHovered) return undefined;

    const timer = setInterval(() => {
      setPosition(prev => Math.min(prev + 1, itemsForRender.length - 1));
    }, autoplayDelay);

    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, isHovered, pauseOnHover, itemsForRender.length]);

  useEffect(() => {
    const startingPosition = loop ? 1 : 0;
    setPosition(startingPosition);
    x.set(-startingPosition * trackItemOffset);
  }, [items.length, loop, trackItemOffset, x]);

  useEffect(() => {
    if (!loop && position > itemsForRender.length - 1) {
      setPosition(Math.max(0, itemsForRender.length - 1));
    }
  }, [itemsForRender.length, loop, position]);

  const effectiveTransition = isJumping ? { duration: 0 } : SPRING_OPTIONS;

  const handleAnimationStart = () => {
    setIsAnimating(true);
  };

  const handleAnimationComplete = () => {
    if (!loop || itemsForRender.length <= 1) {
      setIsAnimating(false);
      return;
    }
    const lastCloneIndex = itemsForRender.length - 1;

    if (position === lastCloneIndex) {
      setIsJumping(true);
      const target = 1;
      setPosition(target);
      x.set(-target * trackItemOffset);
      requestAnimationFrame(() => {
        setIsJumping(false);
        setIsAnimating(false);
      });
      return;
    }

    if (position === 0) {
      setIsJumping(true);
      const target = items.length;
      setPosition(target);
      x.set(-target * trackItemOffset);
      requestAnimationFrame(() => {
        setIsJumping(false);
        setIsAnimating(false);
      });
      return;
    }

    setIsAnimating(false);
  };

  const handleDragEnd = (_: any, info: any) => {
    const { offset, velocity } = info;
    const direction =
      offset.x < -DRAG_BUFFER || velocity.x < -VELOCITY_THRESHOLD
        ? 1
        : offset.x > DRAG_BUFFER || velocity.x > VELOCITY_THRESHOLD
          ? -1
          : 0;

    if (direction === 0) return;

    setPosition(prev => {
      const next = prev + direction;
      const max = itemsForRender.length - 1;
      return Math.max(0, Math.min(next, max));
    });
  };

  const dragProps = {
    dragConstraints: {
      left: -trackItemOffset * Math.max(itemsForRender.length - 1, 0),
      right: 0
    },
    dragElastic: 0.15
  };

  const activeIndex =
    items.length === 0 ? 0 : loop ? (position - 1 + items.length) % items.length : Math.min(position, items.length - 1);

  return (
    <div
      ref={containerRef}
      className="contact-carousel-container"
      style={{
        width: `${dynamicWidth}px`,
        maxWidth: '100%',
        margin: '0 auto'
      }}
    >
      <motion.div
        className="contact-carousel-track"
        drag={isAnimating ? false : 'x'}
        {...dragProps}
        style={{
          width: itemWidth,
          gap: `${GAP}px`,
          perspective: 1000,
          perspectiveOrigin: `${position * trackItemOffset + itemWidth / 2}px 50%`,
          x
        }}
        onDragEnd={handleDragEnd}
        animate={{ x: -(position * trackItemOffset) }}
        transition={effectiveTransition}
        onAnimationStart={handleAnimationStart}
        onAnimationComplete={handleAnimationComplete}
      >
        {itemsForRender.map((item, index) => (
          <ContactCarouselItem
            key={`${item.id}-${index}`}
            item={item}
            index={index}
            itemWidth={itemWidth}
            trackItemOffset={trackItemOffset}
            x={x}
            transition={effectiveTransition}
          />
        ))}
      </motion.div>

      {/* Dynamic Indicators */}
      <div className="contact-indicators-container mt-1">
        <div className="contact-indicators">
          {items.map((_, index) => (
            <motion.div
              key={index}
              className={`contact-indicator ${activeIndex === index ? 'active' : 'inactive'}`}
              animate={{
                scale: activeIndex === index ? 1.2 : 1,
                width: activeIndex === index ? 20 : 8
              }}
              onClick={() => setPosition(loop ? index + 1 : index)}
              transition={{ duration: 0.2 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
