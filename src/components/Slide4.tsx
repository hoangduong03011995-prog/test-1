import React from 'react';
import contentData from '../data/contentData.json';

const Slide4 = React.forwardRef<HTMLDivElement>((props, ref) => {
  const { slide4 } = contentData;

  return (
    <section ref={ref} id="slide4" className="relative w-full h-screen overflow-hidden bg-deep-bg flex items-center justify-center">
      
      {/* Background layer fog */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute bottom-0 w-full h-2/3 bg-cover bg-bottom opacity-80 mix-blend-screen"
          style={{ backgroundImage: `url('${slide4.backgroundLayer}')` }}
        ></div>
        {/* Gradient overlay to fade mist into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#0f172a]/80 to-[#0f172a]"></div>
      </div>

      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-5xl mx-auto -mt-20">
        <h1 className="font-hero text-5xl md:text-7xl lg:text-9xl tracking-widest text-white drop-shadow-2xl uppercase glow-text">
          {slide4.primaryTitle}
        </h1>
        <h1 className="font-hero text-5xl md:text-7xl lg:text-9xl tracking-widest text-white drop-shadow-2xl uppercase glow-text mt-2">
          {slide4.primaryTitle2}
        </h1>
        
        <div className="w-32 h-[2px] bg-accent/80 my-8"></div>
        
        <h2 className="font-serif italic text-2xl md:text-4xl text-accent/90 tracking-wider uppercase">
          {slide4.subtitle}
        </h2>
      </div>
    </section>
  );
});

Slide4.displayName = 'Slide4';
export default Slide4;
