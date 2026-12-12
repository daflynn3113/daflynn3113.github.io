
import React, {useEffect, useRef} from 'react';
import type {ReactNode} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';

type SkillCategory = {
  id: string;
  itemType: string;
  title: string;
  description: string;
  icon: string;
  path: string;
  sortOrder: number;
};

type PortfolioData = {
  items: SkillCategory[];
};

const categoryIcons: Record<string, ReactNode> = {
  'documentation-engineering': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="10" y="7" width="44" height="50" rx="5" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M21 21H43M21 29H43M21 37H39M21 45H35" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  ),
  'user-manuals': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="10" y="7" width="44" height="50" rx="5" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M21 21H43M21 29H43M21 37H39M21 45H35" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  ),
  'api-documentation': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M23 23L15 32L23 41M41 23L49 32L41 41M36 19L28 45" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  'docs-as-code': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M20 22H44M20 31H44M20 40H36" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
      <path d="M42 39L47 44L42 49" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  'ai-documentation': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <circle cx="32" cy="22" r="5" fill="#1d4ed8"/>
      <circle cx="20" cy="43" r="5" fill="#2563eb"/>
      <circle cx="44" cy="43" r="5" fill="#2563eb"/>
      <path d="M32 27V34M32 34L20 38M32 34L44 38" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
};

function Feature({
  title,
  icon,
  description,
  path,
  isClone = false,
}: {
  title: string;
  icon: ReactNode;
  description: string;
  path: string;
  isClone?: boolean;
}) {
  return (
    <Link
      to={path}
      className={styles.featureItem}
      aria-hidden={isClone || undefined}
      tabIndex={isClone ? -1 : undefined}>
      <div className={styles.featureIcon}>{icon}</div>
      <div className={styles.featureContent}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </Link>
  );
}

export default function HomepageFeatures(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;
  const carouselRef = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);
  const isFocused = useRef(false);
  const isTouching = useRef(false);
  const loopWidth = useRef(0);

  const categories = portfolio.items
    .filter((item) => item.itemType === 'skillCategory')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const scrollBySlide = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const firstSlide = carousel?.firstElementChild;

    if (!carousel || !(firstSlide instanceof HTMLElement)) {
      return;
    }

    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;
    const slideWidth = firstSlide.getBoundingClientRect().width + gap;

    if (direction < 0 && carousel.scrollLeft <= 1) {
      carousel.scrollLeft = loopWidth.current;
    }

    carousel.scrollBy({left: direction * slideWidth, behavior: 'smooth'});
  };

  const finishTouch = () => {
    isTouching.current = false;
    const carousel = carouselRef.current;

    if (carousel && carousel.scrollLeft <= 1) {
      carousel.scrollLeft = loopWidth.current;
    }
  };

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel || categories.length < 2) {
      return;
    }

    const firstSlide = carousel.children.item(0);
    const firstClone = carousel.children.item(categories.length);

    const measureLoop = () => {
      if (
        firstSlide instanceof HTMLElement &&
        firstClone instanceof HTMLElement
      ) {
        loopWidth.current = firstClone.offsetLeft - firstSlide.offsetLeft;
      }
    };

    measureLoop();
    window.addEventListener('resize', measureLoop);

    let lastTimestamp = 0;
    let animationFrame = 0;

    const animate = (timestamp: number) => {
      const elapsed = lastTimestamp
        ? Math.min(timestamp - lastTimestamp, 50)
        : 0;
      lastTimestamp = timestamp;

      const width = loopWidth.current;
      if (width > 0 && !isTouching.current) {
        if (carousel.scrollLeft >= width) {
          carousel.scrollLeft -= width;
        } else if (carousel.scrollLeft < 0) {
          carousel.scrollLeft += width;
        }

        if (
          !document.hidden &&
          !isHovered.current &&
          !isFocused.current
        ) {
          carousel.scrollLeft += elapsed * 30 / 1000;
        }
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', measureLoop);
    };
  }, [categories.length]);

  const carouselCategories = [
    ...categories.map((category) => ({category, isClone: false})),
    ...categories.map((category) => ({category, isClone: true})),
  ];

  return (
    <section className={styles.features} aria-label="Portfolio categories">
      <div className={styles.content}>
        <div
          className={styles.carousel}
          onMouseEnter={() => {
            isHovered.current = true;
          }}
          onMouseLeave={() => {
            isHovered.current = false;
          }}
          onFocusCapture={() => {
            isFocused.current = true;
          }}
          onBlurCapture={(event) => {
            const nextTarget = event.relatedTarget;
            if (
              !(nextTarget instanceof Node) ||
              !event.currentTarget.contains(nextTarget)
            ) {
              isFocused.current = false;
            }
          }}
          onTouchStart={() => {
            isTouching.current = true;
          }}
          onTouchEnd={finishTouch}
          onTouchCancel={finishTouch}>
          <div className={styles.carouselControls}>
            <button
              type="button"
              className={styles.carouselButton}
              aria-label="Previous categories"
              aria-controls="homepage-category-carousel"
              onClick={() => scrollBySlide(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className={styles.carouselButton}
              aria-label="Next categories"
              aria-controls="homepage-category-carousel"
              onClick={() => scrollBySlide(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
          <div
            id="homepage-category-carousel"
            className={styles.carouselViewport}
            ref={carouselRef}
            role="region"
            aria-label="Portfolio categories"
            aria-roledescription="carousel"
            tabIndex={0}>
            {carouselCategories.map(({category, isClone}, index) => (
              <div
                key={`${category.id}-${index}`}
                className={styles.slide}
                aria-hidden={isClone || undefined}
                role={isClone ? undefined : 'group'}
                aria-roledescription={isClone ? undefined : 'slide'}
                aria-label={
                  isClone
                    ? undefined
                    : `${index + 1} of ${categories.length}: ${category.title}`
                }>
                <Feature
                  title={category.title}
                  description={category.description}
                  icon={categoryIcons[category.icon]}
                  path={category.path}
                  isClone={isClone}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
