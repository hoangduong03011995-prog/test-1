import React, { useState } from 'react';
import contentData from '../data/contentData.json';
import { X } from 'lucide-react';

const Slide3 = React.forwardRef<HTMLDivElement>((props, ref) => {
  const { slide3 } = contentData;
  const sections = Object.values(slide3.sections);
  
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleOpen = (id: string) => setActiveSection(id);
  const handleClose = () => setActiveSection(null);

  const activeData = activeSection ? slide3.sections[activeSection as keyof typeof slide3.sections] : null;

  return (
    <section ref={ref} id="slide3" className="relative w-full h-screen overflow-hidden bg-deep-bg flex items-center justify-center">
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 h-full flex flex-col justify-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-12 text-center glow-text">{slide3.primaryTitle}</h2>
        
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((section, index) => (
            <div 
              key={section.id}
              onClick={() => handleOpen(section.id)}
              className="glass-card group cursor-pointer p-8 h-48 md:h-64 flex flex-col items-center justify-center text-center hover:bg-card-bg/60 transition-all duration-300"
            >
              <h3 className="font-serif text-2xl font-bold group-hover:text-accent transition-colors duration-300">
                {section.title}
              </h3>
              <div className="w-12 h-[1px] bg-accent/50 mt-4 group-hover:w-24 group-hover:bg-accent transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide-over Modal */}
      <div 
        className={`fixed inset-y-0 right-0 w-full md:w-2/3 lg:w-1/2 bg-card-bg/95 backdrop-blur-xl border-l border-accent/30 z-50 transform transition-transform duration-500 ease-in-out flex flex-col shadow-2xl ${activeSection ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {activeData && (
          <>
            <div className="flex justify-between items-center p-8 border-b border-white/10">
              <h3 className="font-serif text-3xl glow-text">{activeData.title}</h3>
              <button 
                onClick={handleClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-8 h-8 text-white/70 hover:text-white" />
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
              {activeData.id === 'map' ? (
                <div className="font-mono text-sm md:text-base whitespace-pre overflow-x-auto text-accent/90 p-6 bg-deep-bg/50 rounded-lg border border-accent/20">
                  {activeData.content.join('\n')}
                </div>
              ) : (
                <div className="space-y-6">
                  {activeData.content.map((paragraph, idx) => (
                    <p 
                      key={idx} 
                      className={`font-serif leading-loose text-lg ${
                        paragraph.match(/[\u4e00-\u9fa5]/) ? 'font-chinese text-xl text-accent/90' : 'text-gray-200'
                      }`}
                    >
                      {paragraph.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i < paragraph.split('\n').length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
      
      {/* Backdrop */}
      {activeSection && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm transition-opacity duration-300"
          onClick={handleClose}
        ></div>
      )}
    </section>
  );
});

Slide3.displayName = 'Slide3';
export default Slide3;
