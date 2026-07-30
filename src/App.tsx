import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Slide1 from './components/Slide1';
import Slide2 from './components/Slide2';
import Slide3 from './components/Slide3';
import Slide4 from './components/Slide4';
import ScrollNav from './components/ScrollNav';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const slide1Ref = useRef<HTMLDivElement>(null);
  const slide2Ref = useRef<HTMLDivElement>(null);
  const slide3Ref = useRef<HTMLDivElement>(null);
  const slide4Ref = useRef<HTMLDivElement>(null);
  
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [slide1Ref, slide2Ref, slide3Ref, slide4Ref];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Basic setup for ScrollTrigger to update active nav dot
      const slideElements = gsap.utils.toArray('.slide-section') as HTMLElement[];
      const scroller = containerRef.current;
      
      slideElements.forEach((slide, i) => {
        ScrollTrigger.create({
          trigger: slide,
          scroller: scroller,
          start: "top center",
          end: "bottom center",
          onToggle: self => {
            if (self.isActive) {
              setCurrentSlide(i);
            }
          }
        });
        
        // Add entry animations for each slide content
        const content = slide.querySelector('.relative.z-20');
        if (content) {
          gsap.fromTo(content, 
            { y: 50, opacity: 0 },
            { 
              y: 0, 
              opacity: 1, 
              duration: 1.5, 
              ease: "power3.out",
              scrollTrigger: {
                trigger: slide,
                scroller: scroller,
                start: "top 60%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
        
        // Parallax for backgrounds
        const bg = slide.querySelector('.slide-bg');
        if (bg) {
          gsap.to(bg, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
              trigger: slide,
              scroller: scroller,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleNavigate = (index: number) => {
    slides[index].current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory bg-deep-bg custom-scrollbar">
      <div className="slide-section snap-center"><Slide1 ref={slide1Ref} /></div>
      <div className="slide-section snap-center"><Slide2 ref={slide2Ref} /></div>
      <div className="slide-section snap-center"><Slide3 ref={slide3Ref} /></div>
      <div className="slide-section snap-center"><Slide4 ref={slide4Ref} /></div>
      
      <ScrollNav currentSlide={currentSlide} totalSlides={4} onNavigate={handleNavigate} />
    </div>
  );
}
