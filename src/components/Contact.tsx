'use client';

import Image from "next/image"; // <--- ADDED THIS IMPORT
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import RelatedContent from "@/components/RelatedContent";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import contactHero from "../assets/contact-hero.jpg"; // <--- CHANGED PATH

const Contact = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "general",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thank you for your interest!",
      description: "We'll contact you within 24 hours to schedule your visit."
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      interest: "general",
      message: ""
    });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 min-h-[600px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          {/* Left side - Content with geometric pattern */}
          <div className="relative bg-gradient-primary text-white flex items-center justify-center px-8 py-24 lg:py-40 overflow-hidden">
            {/* Decorative Sun */}
            <div className="absolute top-10 right-10 w-32 h-32 opacity-20 animate-pulse">
              <div className="relative w-full h-full">
                <div className="absolute inset-0 bg-yellow-300/40 rounded-full blur-3xl"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/60 via-yellow-400/60 to-orange-500/60 rounded-full"></div>
              </div>
            </div>

            {/* Decorative Waves */}
            <div className="absolute bottom-0 left-0 right-0 opacity-10 h-40" style={{
            color: 'hsl(195, 70%, 25%)'
          }}>
              <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
                <path fill="currentColor" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
              </svg>
            </div>

            {/* Geometric pattern background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 transform rotate-45 -translate-x-32 -translate-y-32"></div>
              <div className="absolute top-20 left-20 w-48 h-48 bg-white/10 transform rotate-12"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/20 transform -rotate-12 -translate-x-40 translate-y-40"></div>
            </div>
            
            <div className="relative z-10 max-w-lg ml-0 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-elegant italic font-bold mb-6 text-secondary">
                Get in Touch
              </h1>
              <p className="text-xl text-white leading-relaxed">
                We're here to answer your questions and help you discover your best life
              </p>
            </div>
          </div>
          
          {/* Right side - Image */}
          <div className="relative h-80 lg:h-auto overflow-hidden">
            <Image src={contactHero} alt="Beautiful senior living community exterior with landscaping" className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-32 px-6 bg-gradient-to-b from-white via-secondary/5 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8 animate-fade-in">
              <div>
                <h2 className="text-4xl font-elegant font-bold text-primary mb-6">
                  Contact Information
                </h2>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                  Reach out to us through any of these channels, and we'll respond promptly.
                </p>
              </div>

              <Card className="border-none shadow-elegant bg-white/80 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
                <CardContent className="p-8 space-y-8">
                  <div className="flex items-start gap-5 group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-2 text-lg">Call Us</h3>
                      <a href="tel:5035551234" className="text-base text-muted-foreground hover:text-primary transition-colors">
                        (503) 555-1234
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-2 text-lg">Email Us</h3>
                      <a href="mailto:info@best4life.com" className="text-base text-muted-foreground hover:text-primary transition-colors">
                        info@best4life.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-2 text-lg">Office Hours</h3>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        Monday - Friday: 9am - 6pm<br />
                        Saturday: 10am - 4pm<br />
                        Sunday: By appointment
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <Card className="border-none shadow-elegant bg-white hover:shadow-glow transition-all duration-500">
                <CardContent className="p-10">
                  <h2 className="text-4xl font-elegant font-bold text-primary mb-6">Contact Us Now</h2>
                  <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
                    Fill out the form below and we'll contact you to schedule a personalized tour 
                    of our community.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3 group">
                        <Label htmlFor="name" className="text-base font-semibold">Full Name *</Label>
                        <Input 
                          id="name" 
                          name="name" 
                          value={formData.name} 
                          onChange={handleChange} 
                          placeholder="John Smith" 
                          className="h-12 transition-all duration-300 focus:shadow-md" 
                          required 
                        />
                      </div>

                      <div className="space-y-3 group">
                        <Label htmlFor="email" className="text-base font-semibold">Email Address *</Label>
                        <Input 
                          id="email" 
                          name="email" 
                          type="email" 
                          value={formData.email} 
                          onChange={handleChange} 
                          placeholder="john@example.com" 
                          className="h-12 transition-all duration-300 focus:shadow-md" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3 group">
                        <Label htmlFor="phone" className="text-base font-semibold">Phone Number *</Label>
                        <Input 
                          id="phone" 
                          name="phone" 
                          type="tel" 
                          value={formData.phone} 
                          onChange={handleChange} 
                          placeholder="(503) 555-0123" 
                          className="h-12 transition-all duration-300 focus:shadow-md" 
                          required 
                        />
                      </div>

                      <div className="space-y-3 group">
                        <Label htmlFor="interest" className="text-base font-semibold">I'm Interested In *</Label>
                        <select 
                          id="interest" 
                          name="interest" 
                          value={formData.interest} 
                          onChange={handleChange} 
                          className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all duration-300 focus:shadow-md" 
                          required
                        >
                          <option value="general">General Information</option>
                          <option value="tour">Schedule a Tour</option>
                          <option value="independent">Independent Living</option>
                          <option value="assisted">Assisted Living</option>
                          <option value="pricing">Pricing Information</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-3 group">
                      <Label htmlFor="message" className="text-base font-semibold">Message</Label>
                      <Textarea 
                        id="message" 
                        name="message" 
                        value={formData.message} 
                        onChange={handleChange} 
                        placeholder="Tell us more about what you're looking for..." 
                        rows={6} 
                        className="transition-all duration-300 focus:shadow-md resize-none" 
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="luxury" 
                      size="lg" 
                      className="w-full md:w-auto px-12 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Submit Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      

      <RelatedContent currentPage="contact" />

      <Footer />
    </div>;
};
export default Contact;