'use client';

import React, { useState, useEffect } from 'react';
import { TreeDeciduous, Waves, Flower2, Dumbbell, Heart, Users } from 'lucide-react'; // <--- Switched to Lucide Icons

const InteractiveSelector = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);
  
  // <--- Changed images to use direct paths from the 'public' folder
  const options = [
    {
      title: "Walking Trails",
      description: "Scenic paths through nature",
      image: "/wellness-trail-optimized.jpg",
      icon: <TreeDeciduous size={24} className="text-white" />
    },
    {
      title: "Lake Boardwalk",
      description: "Peaceful waterfront strolls",
      image: "/wellness-boardwalk-optimized.jpg",
      icon: <Waves size={24} className="text-white" />
    },
    {
      title: "Outdoor Gardens",
      description: "Beautiful flower gardens",
      image: "/wellness-garden-optimized.jpg",
      icon: <Flower2 size={24} className="text-white" />
    },
    {
      title: "Outdoor Fitness",
      description: "Stay active in fresh air",
      image: "/wellness-fitness-outdoor-optimized.jpg",
      icon: <Dumbbell size={24} className="text-white" />
    },
    {
      title: "Wellness Programs",
      description: "Yoga, tai chi & more",
      image: "/wellness-yoga-optimized.jpg",
      icon: <Heart size={24} className="text-white" />
    },
    {
      title: "Gathering Space",
      description: "Connect with neighbors",
      image: "/common-area-optimized.jpg",
      icon: <Users size={24} className="text-white" />
    }
  ];

  const handleOptionClick = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  const handleTouchStart = (index: number) => {
    handleOptionClick(index);
  };

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    options.forEach((_, i) => {
      const timer = setTimeout(() => {
        setAnimatedOptions(prev => [...prev, i]);
      }, 180 * i);
      timers.push(timer);
    });
    
    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[400px] md:min-h-[600px] bg-background py-6 md:py-16">
      {/* Header Section */}
      <div className="w-full max-w-2xl px-4 md:px-6 mb-6 md:mb-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-2 md:mb-3 tracking-tight animate-fadeInTop delay-300">
          Natural Wellness
        </h2>
        <p className="text-base md:text-lg lg:text-xl text-muted-foreground font-medium max-w-xl mx-auto animate-fadeInTop delay-600">
          Explore natural wellness in our communities through scenic trails, tranquil spaces, and outdoor activities.
        </p>
      </div>

      {/* Options Container */}
      <div className="options flex w-full max-w-[900px] px-2 md:px-0 h-[220px] md:h-[400px] mx-0 items-stretch overflow-x-auto md:overflow-hidden relative">
        {options.map((option, index) => (
          <div
            key={index}
            className={`
              option relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out cursor-pointer touch-manipulation
              ${activeIndex === index ? 'active' : ''}
            `}
            style={{
              // <--- Used simple string path here (removed .src)
              backgroundImage: `url('${option.image}')`,
              backgroundSize: activeIndex === index ? 'auto 100%' : 'auto 120%',
              backgroundPosition: 'center',
              backfaceVisibility: 'hidden',
              opacity: animatedOptions.includes(index) ? 1 : 0,
              transform: animatedOptions.includes(index) ? 'translateX(0)' : 'translateX(-60px)',
              minWidth: '35px',
              minHeight: '100px',
              margin: 0,
              borderRadius: 0,
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: activeIndex === index ? 'hsl(var(--primary))' : 'hsl(var(--border))',
              touchAction: 'manipulation',
              backgroundColor: 'hsl(var(--background))',
              boxShadow: activeIndex === index 
                ? '0 20px 60px rgba(0,0,0,0.50)' 
                : '0 10px 30px rgba(0,0,0,0.30)',
              flex: activeIndex === index ? '7 1 0%' : '1 1 0%',
              zIndex: activeIndex === index ? 10 : 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'flex-grow, box-shadow, background-size, background-position'
            }}
            onClick={() => handleOptionClick(index)}
            onTouchStart={() => handleTouchStart(index)}
          >
            {/* Shadow effect */}
            <div 
              className="shadow absolute left-0 right-0 pointer-events-none transition-all duration-700 ease-in-out"
              style={{
                bottom: activeIndex === index ? '0' : '-40px',
                height: '120px',
                boxShadow: activeIndex === index 
                  ? 'inset 0 -120px 120px -120px #000, inset 0 -120px 120px -80px #000' 
                  : 'inset 0 -120px 0px -120px #000, inset 0 -120px 0px -80px #000'
              }}
            ></div>
            
            {/* Label with icon and info */}
            <div className="label absolute left-0 right-0 bottom-2 md:bottom-5 flex items-center justify-start h-8 md:h-12 z-2 pointer-events-none px-1.5 md:px-4 gap-1.5 md:gap-3 w-full">
              <div className="icon min-w-[28px] md:min-w-[44px] max-w-[28px] md:max-w-[44px] h-[28px] md:h-[44px] flex items-center justify-center rounded-full bg-[rgba(32,32,32,0.85)] backdrop-blur-[10px] shadow-[0_1px_4px_rgba(0,0,0,0.18)] border border-[hsl(var(--border))] md:border-2 flex-shrink-0 flex-grow-0 transition-all duration-200">
                <div className="scale-[0.6] md:scale-100">
                  {option.icon}
                </div>
              </div>
              <div className="info text-white whitespace-pre relative">
                <div 
                  className="main font-bold text-xs md:text-lg transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {option.title}
                </div>
                <div 
                  className="sub text-[10px] md:text-base text-gray-300 transition-all duration-700 ease-in-out"
                  style={{
                    opacity: activeIndex === index ? 1 : 0,
                    transform: activeIndex === index ? 'translateX(0)' : 'translateX(25px)'
                  }}
                >
                  {option.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Custom animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideFadeIn {
          0% {
            opacity: 0;
            transform: translateX(-60px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInFromTop {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInTop {
          opacity: 0;
          transform: translateY(-20px);
          animation: fadeInFromTop 0.8s ease-in-out forwards;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
        }
        
        .delay-600 {
          animation-delay: 0.6s;
        }
      `}} />
    </div>
  );
};

export default InteractiveSelector;