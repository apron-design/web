'use client';

import React, { useEffect, useRef, useState } from 'react';
import { LogoLoop, LogoItem } from './LogoLoop';
import './TestimonialLoop.css';

export interface Testimonial {
  quote: string;
  name: string;
  company: string;
  role: 'developer' | 'designer';
}

export interface TestimonialLoopProps {
  testimonials: Testimonial[];
  speed?: number;
  direction?: 'up' | 'down';
  width?: number | string;
  gap?: number;
  pauseOnHover?: boolean;
  className?: string;
}

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-card__body">
        <p className="testimonial-card__quote">“{testimonial.quote}”</p>
      </div>
      <div className="testimonial-card__footer">
        <div className="testimonial-card__info">
          <span className="testimonial-card__name-company">
            {testimonial.name}@{testimonial.company}
          </span>
        </div>
      </div>
    </div>
  );
};

export const TestimonialLoop: React.FC<TestimonialLoopProps> = ({
  testimonials,
  speed = 50,
  direction = 'up',
  width = '100%',
  gap = 16,
  pauseOnHover = true,
  className
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    if (!isMobile || testimonials.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isMobile, testimonials.length]);

  const moveTo = (index: number) => {
    setActiveIndex((index + testimonials.length) % testimonials.length);
  };

  const logoItems: LogoItem[] = testimonials.map((testimonial, index) => ({
    node: <TestimonialCard testimonial={testimonial} key={index} />,
    ariaLabel: `Testimonial from ${testimonial.name} at ${testimonial.company}`
  }));

  return (
    <div className={`testimonial-loop ${className || ''}`}>
      {isMobile ? (
        <div
          className={`testimonial-mobile-carousel${isDragging ? ' is-dragging' : ''}`}
          aria-roledescription="carousel"
          aria-label="客户评价"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
            setIsDragging(true);
          }}
          onTouchEnd={(event) => {
            const startX = touchStartX.current;
            const endX = event.changedTouches[0]?.clientX;
            touchStartX.current = null;
            setIsDragging(false);
            if (startX == null || endX == null || Math.abs(endX - startX) < 40) return;
            moveTo(activeIndex + (endX < startX ? 1 : -1));
          }}
        >
          <div className="testimonial-mobile-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {testimonials.map((testimonial, index) => (
              <div className="testimonial-mobile-slide" key={`${testimonial.name}-${index}`}>
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
          <div className="testimonial-mobile-dots" aria-label={`第 ${activeIndex + 1} 条，共 ${testimonials.length} 条`}>
            {testimonials.map((testimonial, index) => (
              <button
                key={`${testimonial.name}-${index}`}
                type="button"
                className={index === activeIndex ? 'is-active' : ''}
                aria-label={`查看 ${testimonial.name} 的评价`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => moveTo(index)}
              />
            ))}
          </div>
        </div>
      ) : (
        <LogoLoop
          logos={logoItems}
          speed={speed}
          direction={direction}
          width={width}
          logoHeight={100}
          gap={gap}
          pauseOnHover={pauseOnHover}
          ariaLabel="User testimonials"
        />
      )}
    </div>
  );
};

export default TestimonialLoop;
