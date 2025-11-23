'use client';

import Image from "next/image"; // <--- 1. Added Import
import Link from 'next/link';
import type { Route } from "next";
import VideoHero from "@/components/VideoHero";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
// <--- 2. Fixed Paths (changed @ to ..)
import communityExterior from "../assets/community-exterior.jpg";
import townhomesExterior from "../assets/hero-townhomes.jpg";
import barrysBayLocation from "../assets/barrys-bay-location.jpg";
import apartmentInterior from "../assets/apartment-interior.jpg";
import diningRoom from "../assets/dining-room.jpg";
import seniorsBoardwalk from "../assets/seniors-boardwalk.jpg";
import commonArea from "../assets/common-area.jpg";
import welcomeBg from "../assets/welcome-bg.jpg";
import wellnessHolistic from "../assets/wellness-holistic.jpg";
import communityVibrant from "../assets/community-vibrant.jpg";
import livingExceptional from "../assets/living-exceptional.jpg";
import freedomIndependent from "../assets/freedom-independent.jpg";
import logo from "../assets/Best4Life_logo.png";
import anhartLogo from "../assets/anhart_logo_transparent.png";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import RelatedContent from "@/components/RelatedContent";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import InteractiveSelector from "@/components/ui/interactive-selector";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number").max(20, "Phone number is too long"),
  message: z.string().min(10, "Message must be at least 10 characters").max(500, "Message must be less than 500 characters")
});

const Home = () => {
  const { toast } = useToast();
  const heroSection = useScrollAnimation<HTMLDivElement>();
  const partnerSection = useScrollAnimation();
  const welcomeSection = useScrollAnimation();
  const pillarsSection = useScrollAnimation();
  const featuredSection = useScrollAnimation();
  const amenitiesSection = useScrollAnimation();
  const testimonialSection = useScrollAnimation();
  const ctaSection = useScrollAnimation();
  
  const form = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: ""
    }
  });

  const onSubmit = (values) => {
    console.log(values);
    toast({
      title: "Thank you for your interest!",
      description: "We'll contact you within 24 hours to schedule your visit."
    });
    form.reset();
  };

  const testimonials = [{
    quote: "Moving to Best4Life was the best decision we ever made. The community is vibrant, the staff is caring, and we've never felt more alive.",
    name: "Margaret & Robert Thompson",
    details: "Residents since 2022"
  }, {
    quote: "The amenities are outstanding, and the sense of community is incredible. Every day feels like a new adventure with friends who have become like family.",
    name: "Patricia Jenkins",
    details: "Resident since 2021"
  }, {
    quote: "I was hesitant at first, but the staff made the transition seamless. The dining is exceptional, and I've never been more active or engaged in my life.",
    name: "William Chen",
    details: "Resident since 2023"
  }, {
    quote: "Best4Life has exceeded all our expectations. From the wellness programs to the social activities, every detail is thoughtfully designed for our enjoyment.",
    name: "Dorothy & James Martinez",
    details: "Residents since 2020"
  }, {
    quote: "The peace of mind knowing that excellent care is available if needed, combined with the independence we enjoy daily, makes this the perfect home.",
    name: "Richard Anderson",
    details: "Resident since 2022"
  }];

  const lifestyleBoxes = [{
    image: wellnessHolistic,
    title: "Natural Wellness",
    description: "Explore natural wellness in our communities through scenic walking trails, tranquil boardwalks to the lake, meditation gardens, and outdoor fitness areas. Our communities are designed to connect you with nature every day, promoting physical and mental well-being in a peaceful environment.",
    cta: "EXPLORE WELLNESS",
    link: "/wellness",
    useInteractiveSelector: true
  }, {
    image: communityVibrant,
    title: "Community Connection",
    description: "Small common areas for gathering, especially during winter months.",
    cta: "EXPLORE COMMUNITY",
    link: "/communities"
  }, {
    image: livingExceptional,
    title: "Quality Living",
    description: "Beautiful homes with colorful finishes and thoughtful aesthetic design.",
    cta: "EXPLORE HOMES",
    link: "/communities"
  }, {
    image: freedomIndependent,
    title: "Independent Living",
    description: "Maintain your independence in your own townhome or apartment.",
    cta: "EXPLORE FREEDOM",
    link: "/about"
  }];

  return (
    <div className="min-h-screen">
        <Navigation />

        <div ref={heroSection.ref} className={`transition-all duration-1000 ease-out ${heroSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <VideoHero title=" Live Your Best Life. Your Way." subtitle="Experience affordable senior living in communities designed for active, engaged, and independent lifestyles." />
        </div>

        {/* Partner Section */}
        <section ref={partnerSection.ref} className={`py-16 px-6 bg-white transition-all duration-1000 ease-out ${partnerSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              <div className="text-center md:text-right">
                <p className="text-lg text-muted-foreground mb-2">In Collaboration With</p>
                <a href="https://anhart.ca/" target="_blank" rel="noopener noreferrer" className="inline-block hover-scale">
                  <Image src={anhartLogo} alt="Anhart Affordable Housing" className="h-24 md:h-28 w-auto" />
                </a>
              </div>
              <div className="hidden md:block w-px h-24 bg-border"></div>
              <div className="text-center md:text-left max-w-md">
                <h2 className="text-2xl font-elegant font-bold text-primary mb-3">Trusted Developer</h2>
                <p className="text-muted-foreground leading-relaxed text-left">
                  Anhart brings over 20 years of experience and 20+ global partnerships to create exceptional senior
                  living communities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Welcome Section */}
        <section ref={welcomeSection.ref} className={`relative min-h-[600px] md:min-h-[800px] px-6 py-16 md:py-32 flex items-stretch overflow-hidden transition-all duration-1000 ease-out ${welcomeSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Animated gradient borders */}
          <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-primary-glow to-primary transition-all duration-1000 z-20 ${welcomeSection.isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} />
          <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-primary-glow via-accent transition-all duration-1000 delay-300 z-20 ${welcomeSection.isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} />

          <div className="absolute inset-0">
            <Image src={welcomeBg} alt="Elegant senior living community interior with modern design" className="w-full h-full object-cover scale-110" />
          </div>
          <div className="absolute inset-0 bg-gradient-overlay opacity-40 z-10" />
          <div className="absolute inset-0 bg-gradient-overlay opacity-40 z-10" />

          <div className="container mx-auto relative z-10 flex flex-col justify-between gap-8 md:gap-0">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-elegant font-bold text-white mb-4 flex flex-col md:flex-row items-center md:items-center gap-3 md:gap-4">
                <span>Welcome to</span>
                <Image src={logo} alt="Best4Life" className="h-24 md:h-32 lg:h-40 w-auto" />
              </h2>
            </div>

            <div className="max-w-2xl md:ml-auto">
              <p className="text-base md:text-xl lg:text-2xl text-white leading-relaxed">
                At Best4Life, we believe your golden years should be affordable, comfortable, and surrounded by nature.
                Our communities are thoughtfully designed to provide quality independent living at prices you can afford,
                with beautiful homes featuring colorful finishes and nature at your doorstep.
              </p>
            </div>
          </div>
        </section>

        {/* Lifestyle Boxes */}
        <section ref={pillarsSection.ref} className={`py-20 transition-all duration-1000 ease-out ${pillarsSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="space-y-0">
            {lifestyleBoxes.map((box, index) => <div key={index} className="relative min-h-[400px] group overflow-hidden">
                {box.useInteractiveSelector ? <div className="w-full h-full">
                    <InteractiveSelector />
                  </div> : <>
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{
                backgroundImage: `url(${box.image.src})` // <--- 3. Added .src for background image fix
              }} />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />

                    <div className="relative z-10 container mx-auto px-6 h-full min-h-[350px] flex items-center">
                      <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-elegant font-bold text-white mb-4">{box.title}</h2>
                        <p className="text-xl text-white/90 mb-8 leading-relaxed">{box.description}</p>
                        <Button variant="hero" size="lg" asChild className="group-hover:scale-105 transition-transform duration-300">
                          <Link href={box.link as Route}>{box.cta}</Link>
                        </Button>
                      </div>
                    </div>
                  </>}
              </div>)}
          </div>
        </section>

        {/* Featured Community */}
        <section ref={featuredSection.ref} className={`py-24 px-6 bg-white transition-all duration-1000 ease-out ${featuredSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4">Featured Community</p>
                <h2 className="text-4xl md:text-5xl font-elegant font-bold text-primary mb-6">
                  King's Landing at<br></br> Barry's Bay
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Experience quality affordable independent living in the heart of Barry's Bay. Our thoughtfully designed
                  community features beautiful townhomes, semi-detached homes, and low-rise apartments surrounded by
                  nature. Enjoy walking trails through the trees to the lake, close proximity to the hospital, and all the
                  amenities Barry's Bay has to offer.
                </p>
                <ul className="space-y-3 mb-8 text-muted-foreground">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    Independent & Assisted Living Options
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    Forest trails to the lake; hospital &amp; amenities nearby.
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    Community connection and spaces.
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    24/7 Security & Support Services
                  </li>
                </ul>
                <Button variant="luxury" size="lg" asChild>
                  <Link href="/communities">Launching 2026</Link>
                </Button>
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                {/* Townhome Box */}
                <div className="lg:ml-12">
                  {/* <--- 4. Swapped all <img> for <Image /> below */}
                  <Image src={townhomesExterior} alt="Townhomes at King's Landing" className="rounded-lg shadow-elegant w-full h-auto hover-scale" />
                  <p className="text-sm text-muted-foreground mt-2 text-center">Modern Townhomes</p>
                </div>
                
                {/* Barry's Bay Location Box - Diagonal */}
                <div className="lg:-mt-4">
                  <Image src={barrysBayLocation} alt="Barry's Bay Location" className="rounded-lg shadow-elegant w-full h-auto hover-scale" />
                  <p className="text-sm text-muted-foreground mt-2 text-center">Beautiful Barry's Bay</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Units & Homes */}
        <section ref={amenitiesSection.ref} className={`relative py-16 px-6 bg-gradient-to-br from-primary via-primary to-primary-foreground text-white overflow-hidden transition-all duration-1000 ease-out ${amenitiesSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Decorative Sun */}
          <div className="absolute top-8 right-8 w-20 h-20">
            <div className="relative w-full h-full">
              {/* Animated glow effect */}
              <div className="absolute inset-0 bg-yellow-300/60 rounded-full blur-2xl animate-pulse"></div>

              {/* Sun core */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/70 via-yellow-400/70 to-orange-500/70 rounded-full shadow-xl"></div>

              {/* Sun rays */}
              {[...Array(12)].map((_, i) => <div key={i} />)}
            </div>
          </div>

          {/* Decorative Waves */}
          <div className="absolute bottom-0 left-0 right-0 opacity-20 animate-wave h-32">
            <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
              <path fill="currentColor" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 opacity-15 animate-wave-slow h-32">
            <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
              <path fill="currentColor" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>

          <style dangerouslySetInnerHTML={{
          __html: `
            @keyframes wave {
              0%, 100% {
                transform: translateX(0) translateY(0);
              }
              50% {
                transform: translateX(-40px) translateY(-8px);
              }
            }
            
            @keyframes wave-slow {
              0%, 100% {
                transform: translateX(0) translateY(0);
              }
              50% {
                transform: translateX(40px) translateY(-6px);
              }
            }
            
            .animate-wave {
              animation: wave 6s ease-in-out infinite;
            }
            
            .animate-wave-slow {
              animation: wave-slow 9s ease-in-out infinite;
            }
          `
        }} />

          <div className="container mx-auto relative size-15">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-elegant font-bold mb-4">Featured Units & Homes</h2>
              <p className="text-lg text-white/90 max-w-3xl mx-auto">Beautifully designed spaces with modern amenities</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Townhome - Exterior */}
              <div className="relative group overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border-2 border-white/20 shadow-2xl hover:shadow-white/20 transition-all duration-300">
                <div className="overflow-hidden">
                  <Image src={townhomesExterior} alt="Townhome Exterior" className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-elegant font-bold">Independent Townhome</h3>
                    <span className="text-lg font-semibold bg-white/20 px-3 py-1 rounded-full">1,200 sq ft</span>
                  </div>
                  <ul className="space-y-2 text-white/90 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>2 Bedrooms, 2 Bathrooms</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>Private entrance & patio</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>Modern kitchen & attached garage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>In-suite laundry & storage</span>
                    </li>
                  </ul>
                  <div className="pt-4 border-t border-white/20">
                    <Button variant="hero" size="default" className="w-full" asChild>
                      <a href="https://anhart.ca/" target="_blank" rel="noopener noreferrer">
                        Learn More About Our Homes
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Apartment - Interior */}
              <div className="relative group overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border-2 border-white/20 shadow-2xl hover:shadow-white/20 transition-all duration-300">
                <div className="overflow-hidden">
                  <Image src={apartmentInterior} alt="Apartment Interior" className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-elegant font-bold">Deluxe Interior  </h3>
                    <span className="text-lg font-semibold bg-white/20 px-3 py-1 rounded-full">850 sq ft</span>
                  </div>
                  <ul className="space-y-2 text-white/90 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>1 Bedroom, 1 Bathroom</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>Open-concept with balcony</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>Full kitchen & climate control</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-300 font-bold">✓</span>
                      <span>Energy efficient appliances</span>
                    </li>
                  </ul>
                  <div className="pt-4 border-white/20">
                    <Button variant="hero" size="default" className="w-full" asChild>
                      <a href="https://anhart.ca/" target="_blank" rel="noopener noreferrer">
                        Learn More About Our Homes
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section ref={testimonialSection.ref} className={`py-24 px-6 bg-white transition-all duration-1000 ease-out ${testimonialSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="container mx-auto max-w-6xl">
            <Carousel opts={{
            align: "start",
            loop: true
          }} plugins={[Autoplay({
            delay: 5000,
            stopOnInteraction: false
          })]} className="w-full">
              <CarouselContent>
                {testimonials.map((testimonial, index) => <CarouselItem key={index} className="md:basis-1/1 lg:basis-1/1">
                    <div className="p-6">
                      <div className="space-y-6 text-center">
                        <div className="text-secondary text-5xl">"</div>
                        <blockquote className="text-2xl md:text-3xl font-elegant italic text-primary leading-relaxed">
                          {testimonial.quote}
                        </blockquote>
                        <div className="pt-4">
                          <p className="font-semibold text-lg">{testimonial.name}</p>
                          <p className="text-muted-foreground">{testimonial.details}</p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>)}
              </CarouselContent>
            </Carousel>
          </div>
        </section>

        {/* CTA Section */}
        <section ref={ctaSection.ref} className={`py-10 px-6 bg-gradient-primary text-white transition-all duration-1000 ease-out ${ctaSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-elegant font-bold mb-6">Begin Your Best Life Today</h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Schedule a personal tour and discover why Best4Life is the perfect place to call home.
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="bg-white/10 backdrop-blur-sm rounded-lg p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="name" render={({
                  field
                }) => <FormItem>
                        <FormLabel className="text-white">Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="John Smith" {...field} className="bg-white/20 border-white/30 text-white placeholder:text-white/60" />
                        </FormControl>
                        <FormMessage className="text-white/90" />
                      </FormItem>} />
                  <FormField control={form.control} name="email" render={({
                  field
                }) => <FormItem>
                        <FormLabel className="text-white">Email Address *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} className="bg-white/20 border-white/30 text-white placeholder:text-white/60" />
                        </FormControl>
                        <FormMessage className="text-white/90" />
                      </FormItem>} />
                </div>

                <FormField control={form.control} name="phone" render={({
                field
              }) => <FormItem>
                      <FormLabel className="text-white">Phone Number *</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="(503) 555-0123" {...field} className="bg-white/20 border-white/30 text-white placeholder:text-white/60" />
                      </FormControl>
                      <FormMessage className="text-white/90" />
                    </FormItem>} />

                <FormField control={form.control} name="message" render={({
                field
              }) => <FormItem>
                      <FormLabel className="text-white">Message *</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about your interests..." {...field} rows={4} className="bg-white/20 border-white/30 text-white placeholder:text-white/60" />
                      </FormControl>
                      <FormMessage className="text-white/90" />
                    </FormItem>} />

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button type="submit" variant="hero" size="xl">
                    Submit Request
                  </Button>
                  <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                    <Link href="/communities">View Communities</Link>
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </section>

        <RelatedContent currentPage="home" />

        <Footer />
      </div>
  );
};
export default Home;