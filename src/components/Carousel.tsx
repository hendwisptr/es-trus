import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { Snowflake, Plus } from 'lucide-react';
import './Carousel.css';

export interface CarouselItemData {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  icon?: React.ReactNode;
}

interface CarouselItemProps {
  key?: React.Key;
  item: CarouselItemData;
  index: number;
  itemWidth: number;
  round: boolean;
  trackItemOffset: number;
  x: any;
  transition: any;
  onAdd?: (id: string) => void;
}

function CarouselItem({
  item,
  index,
  itemWidth,
  round,
  trackItemOffset,
  x,
  transition,
  onAdd
}: CarouselItemProps) {
  const range = [-(index + 1) * trackItemOffset, -index * trackItemOffset, -(index - 1) * trackItemOffset];
  const outputRange = [45, 0, -45]; // Subtle 3D rotation angle for better legibility than 90
  const rotateY = useTransform(x, range, outputRange, { clamp: false });

  // Add click handler to trigger adding product
  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering grab/drag behaviors
    if (onAdd) {
      onAdd(item.id);
    }
  };

  return (
    <motion.div
      key={`${item?.id ?? index}-${index}`}
      className={`carousel-item ${round ? 'round' : ''} group`}
      style={{
        width: itemWidth,
        height: 'auto',
        rotateY: rotateY,
        ...(round && { borderRadius: '50%' })
      }}
      transition={transition}
    >
      {/* Product Image Section */}
      <div className="relative w-full aspect-square rounded-[1.8rem] overflow-hidden bg-sky-50/10 border border-sky-100/80 transition-all duration-300 shadow-xs">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sky-950/20 via-transparent to-transparent pointer-events-none" />
        
        {/* Click to Add Indicator */}
        <button
          onClick={handleAddClick}
          className="absolute top-4 right-4 bg-sky-650/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-black border border-sky-400/30 shadow-md hover:bg-sky-700 hover:scale-105 transition-all duration-200 cursor-pointer flex items-center gap-1"
        >
          <Plus size={13} strokeWidth={3} />
          <span>Tambah</span>
        </button>
      </div>

      {/* Product Metadata Section */}
      <div className="flex justify-between items-start pt-3 pb-2 px-1 w-full gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-extrabold text-sm sm:text-base tracking-tight text-slate-800 uppercase truncate">
            {item.title}
          </h3>
          <p className="text-xs text-slate-400 font-semibold truncate">{item.description}</p>
        </div>
        <span className="font-black text-xs sm:text-sm text-sky-850 bg-white px-3 py-1.5 rounded-full border border-sky-100 whitespace-nowrap shadow-xs">
          Rp {item.price.toLocaleString("id-ID")}
        </span>
      </div>
    </motion.div>
  );
}

interface CarouselProps {
  items: CarouselItemData[];
  baseWidth?: number;
  autoplay?: boolean;
  autoplayDelay?: boolean | number;
  pauseOnHover?: boolean;
  loop?: boolean;
  round?: boolean;
  onAddItem?: (id: string) => void;
}

const DRAG_BUFFER = 40;
const VELOCITY_THRESHOLD = 500;
const GAP = 20; // Slightly larger gap for pristine spacing
const SPRING_OPTIONS = { type: 'spring', stiffness: 350, damping: 35 };

export default function Carousel({
  items = [],
  baseWidth = 340,
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = false,
  round = false,
  onAddItem
}: CarouselProps) {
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
  
  // Clean products list helper to avoid crashes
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

    const delayTime = typeof autoplayDelay === 'number' ? autoplayDelay : 3000;
    const timer = setInterval(() => {
      setPosition(prev => Math.min(prev + 1, itemsForRender.length - 1));
    }, delayTime);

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
      className={`carousel-container ${round ? 'round' : ''} bg-transparent border-0`}
      style={{
        width: `${dynamicWidth}px`,
        maxWidth: '100%',
        margin: '0 auto',
        ...(round && { height: `${dynamicWidth}px`, borderRadius: '50%' })
      }}
    >
      <motion.div
        className="carousel-track"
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
          <CarouselItem
            key={`${item?.id ?? index}-${index}`}
            item={item}
            index={index}
            itemWidth={itemWidth}
            round={round}
            trackItemOffset={trackItemOffset}
            x={x}
            transition={effectiveTransition}
            onAdd={onAddItem}
          />
        ))}
      </motion.div>
      
      {/* Dynamic Indicators */}
      <div className={`carousel-indicators-container ${round ? 'round' : ''} mt-1`}>
        <div className="carousel-indicators">
          {items.map((_, index) => (
            <motion.div
              key={index}
              className={`carousel-indicator ${activeIndex === index ? 'active' : 'inactive'}`}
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
