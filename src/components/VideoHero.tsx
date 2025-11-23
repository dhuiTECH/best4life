'use client';

import Link from 'next/link';
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";
interface VideoHeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
}
const VideoHero = ({
  title,
  subtitle,
  ctaText = "Explore Our Community",
  ctaLink = "/communities"
}: VideoHeroProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  return (
    <section className="relative h-screen w-full overflow-hidden">
        {/* Video Background */}
        <video ref={videoRef} autoPlay loop muted={isMuted} playsInline className="absolute inset-0 h-full w-full object-cover">
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-overlay" />

        {/* Decorative Sun */}
        <div className="absolute top-10 right-10 w-24 h-24 opacity-20">
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-yellow-300/40 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/60 via-yellow-400/60 to-orange-500/60 rounded-full"></div>
          </div>
        </div>

        {/* Decorative Waves */}
        <div className="absolute bottom-0 left-0 right-0 opacity-10 h-32" style={{ color: 'hsl(195, 70%, 25%)' }}>
          <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
            <path fill="currentColor" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-5xl mx-auto space-y-8 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-elegant font-bold text-white leading-tight">
              {title}
            </h1>
            
            {subtitle && <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light">
                {subtitle}
              </p>}

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button variant="hero" size="xl" asChild>
                <Link href={ctaLink}>{ctaText}</Link>
              </Button>
              <Button variant="hero" size="xl" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link href="/contact">Contact Us Now</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Video Controls */}
        

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          
        </div>
      </section>
  );
};
export default VideoHero;