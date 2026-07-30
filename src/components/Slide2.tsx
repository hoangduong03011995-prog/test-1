import React from 'react';
import contentData from '../data/contentData.json';

const Slide2 = React.forwardRef<HTMLDivElement>((props, ref) => {
  const { slide2 } = contentData;

  return (
    <section ref={ref} id="slide2" className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image / Video alternative */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center slide-bg z-0"
        style={{ backgroundImage: `url('${slide2.background}')` }}
      ></div>
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-[#0f172a]/70 z-10"></div>
      
      <div className="relative z-20 px-6 max-w-3xl mx-auto text-center">
        <div className="glass-card p-10 md:p-16">
          <p className="font-serif text-xl md:text-2xl leading-loose text-gray-100 tracking-wide">
            {slide2.body}
          </p>
        </div>
      </div>
    </section>
  );
});

Slide2.displayName = 'Slide2';
export default Slide2;
