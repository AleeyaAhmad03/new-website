import React, { useEffect, useMemo, useRef, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollFloatProps {
  children: string | string[];
  scrollContainerRef?: RefObject<HTMLElement>;
  containerClassName?: string;
  textClassName?: string;
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
  allowWrap?: boolean;
}

function splitWords(line: string, keyPrefix: string) {
  return line.split(' ').flatMap((word, wordIndex, words) => {
    const wordSpan = (
      <span className="inline-block whitespace-nowrap" key={`${keyPrefix}-word-${wordIndex}`}>
        {word.split('').map((char, charIndex) => (
          <span className="inline-block word" key={charIndex}>
            {char}
          </span>
        ))}
      </span>
    );
    if (wordIndex === words.length - 1) return [wordSpan];
    return [wordSpan, ' '];
  });
}

const ScrollFloat: React.FC<ScrollFloatProps> = ({
  children,
  scrollContainerRef,
  containerClassName = '',
  textClassName = '',
  animationDuration = 1,
  ease = 'back.inOut(2)',
  scrollStart = 'center bottom+=50%',
  scrollEnd = 'bottom bottom-=40%',
  stagger = 0.03,
  allowWrap = false
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);

  const lines = useMemo(() => (Array.isArray(children) ? children : [children]), [children]);

  const splitText = useMemo(() => {
    if (!allowWrap) {
      return splitWords(lines.join(' '), 'line-0');
    }
    return lines.map((line, lineIndex) => (
      <span className="block whitespace-normal wrap-normal" key={`line-${lineIndex}`}>
        {splitWords(line, `line-${lineIndex}`)}
      </span>
    ));
  }, [lines, allowWrap]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller = scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;

    const charElements = el.querySelectorAll('.word');

    gsap.fromTo(
      charElements,
      {
        willChange: 'opacity, transform',
        opacity: 0,
        yPercent: 120,
        scaleY: 2.3,
        scaleX: 0.7,
        transformOrigin: '50% 0%'
      },
      {
        duration: animationDuration,
        ease: ease,
        opacity: 1,
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        stagger: stagger,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: scrollStart,
          end: scrollEnd,
          scrub: true
        }
      }
    );
  }, [scrollContainerRef, animationDuration, ease, scrollStart, scrollEnd, stagger]);

  return (
    <h2 ref={containerRef} className={`my-5 overflow-hidden ${containerClassName}`}>
      <span
        className={`inline-block text-[clamp(1.6rem,4vw,3rem)] leading-[1.5] ${
          allowWrap ? 'whitespace-normal wrap-normal max-w-full' : ''
        } ${textClassName}`}
      >
        {splitText}
      </span>
    </h2>
  );
};

export default ScrollFloat;
