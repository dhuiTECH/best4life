import Image from "next/image"; // <--- ADDED THIS IMPORT
import Link from 'next/link';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import RelatedContent from "@/components/RelatedContent";
import heroTownhomes from "../assets/hero-townhomes.jpg"; // <--- CHANGED PATHS
import seniorsBoardwalk from "../assets/seniors-boardwalk.jpg";
import affordableTownhomes from "../assets/townhomes.jpg";
import commonArea from "../assets/common-area.jpg";
import communitiesHero from "../assets/communities-hero.jpg";
import best4LifeLogo from "../assets/Best4Life_logo.png";

const Communities = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      {/* Hero Section */}
      <section className="relative pt-20 min-h-[500px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          {/* Left side - Content with geometric pattern */}
          <div className="relative bg-gradient-primary text-white flex items-center justify-center px-8 py-20 lg:py-32 overflow-hidden">
            {/* Decorative Sun */}
            <div className="absolute top-10 right-10 w-24 h-24 opacity-15">
              <div className="relative w-full h-full">
                <div className="absolute inset-0 bg-yellow-300/40 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/60 via-yellow-400/60 to-orange-500/60 rounded-full"></div>
              </div>
            </div>

            {/* Decorative Waves */}
            <div className="absolute bottom-0 left-0 right-0 opacity-8 h-32" style={{ color: "hsl(195, 70%, 25%)" }}>
              <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
                <path
                  fill="currentColor"
                  fillOpacity="1"
                  d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                ></path>
              </svg>
            </div>

            {/* Geometric pattern background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 transform rotate-45 -translate-x-32 -translate-y-32"></div>
              <div className="absolute top-20 left-20 w-48 h-48 bg-white/10 transform rotate-12"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/20 transform -rotate-12 -translate-x-40 translate-y-40"></div>
            </div>

            <div className="relative z-10 max-w-lg ml-0">
              <h1 className="text-5xl md:text-6xl font-elegant italic font-bold mb-6 text-secondary">
                Our Communities
              </h1>
              <p className="text-xl text-white leading-relaxed">
                Quality affordable living surrounded by nature's beauty
              </p>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative h-64 lg:h-auto">
            <Image
              src={communitiesHero}
              alt="Retirement community townhomes with scenic boardwalk and natural surroundings"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      {/* Featured Community */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto">
          <Card className="overflow-hidden border-none shadow-elegant hover:shadow-soft transition-all duration-500 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-80 lg:h-auto overflow-hidden group">
                <Image
                  src={affordableTownhomes}
                  alt="King's Landing Community"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-secondary text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Featured Community
                </div>
              </div>

              <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="h-5 w-5 text-secondary" />
                  <span className="text-sm">Barry's Bay, Ontario</span>
                </div>

                <h2 className="text-4xl font-elegant font-bold text-primary mb-4">​King's Landing</h2>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Experience quality affordable independent living in the heart of Barry's Bay. Our thoughtfully
                  designed community features beautiful townhomes, semi-detached homes, and low-rise apartments
                  surrounded by nature. Enjoy walking trails through the trees to the lake, close proximity to the
                  hospital, and all the amenities Barry's Bay has to offer.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <p className="text-sm text-muted-foreground">Living Options</p>
                    <p className="font-semibold text-primary">Independent Living</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Housing Types</p>
                    <p className="font-semibold text-primary">Townhomes & Apartments</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Natural Amenities</p>
                    <p className="font-semibold text-primary">Boardwalk & Lake Access</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold text-primary">Near Hospital & Town</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" size="lg" asChild className="flex-1">
                    <Link href="/contact">Schedule Tour</Link>
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>
      {/* Coming Soon */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-primary/5 via-secondary/10 to-accent/5 overflow-hidden">
        {/* Background Logo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
          <Image 
            src={best4LifeLogo} 
            alt="" 
            className="w-[800px] h-auto object-contain animate-pulse"
            aria-hidden="true"
          />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <div className="inline-block mb-6 px-6 py-2 bg-accent/10 rounded-full">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Coming Soon</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-elegant font-bold text-primary mb-6 animate-fade-in">
            Expanding to Serve You Better
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
            We're excited to announce that new Best4Life communities are in development. Join our mailing list to be the
            first to know about upcoming locations and opportunities.
          </p>
          
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Button variant="accent" size="lg" asChild className="shadow-lg hover:shadow-xl transition-all duration-300">
              <Link href="/contact">Get Notified</Link>
            </Button>
          </div>
        </div>
      </section>
      {/* Why Choose Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-elegant font-bold text-primary mb-6">Why Choose Best4Life?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="relative overflow-hidden border-none shadow-soft hover:shadow-elegant transition-all duration-500 group h-80">
              <div className="absolute inset-0">
                <Image
                  src={affordableTownhomes}
                  alt="Quality affordable townhomes"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-primary/30"></div>
              </div>
              <CardContent className="relative h-full flex flex-col justify-end p-8 text-center text-white">
                <h3 className="font-elegant text-2xl font-semibold mb-3 drop-shadow-lg">Quality Affordable Living</h3>
                <p className="text-sm drop-shadow-md">
                  Beautiful homes designed with colorful finishes and thoughtful aesthetics at prices you can afford.
                </p>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-none shadow-soft hover:shadow-elegant transition-all duration-500 group h-80">
              <div className="absolute inset-0">
                <Image
                  src={seniorsBoardwalk}
                  alt="Natural surroundings with boardwalk"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-primary/30"></div>
              </div>
              <CardContent className="relative h-full flex flex-col justify-end p-8 text-center text-white">
                <h3 className="font-elegant text-2xl font-semibold mb-3 drop-shadow-lg">Natural Surroundings</h3>
                <p className="text-sm drop-shadow-md">
                  Enjoy walking trails through the trees, boardwalk access to the lake, and the beauty of nature at your
                  doorstep.
                </p>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-none shadow-soft hover:shadow-elegant transition-all duration-500 group h-80">
              <div className="absolute inset-0">
                <Image
                  src={commonArea}
                  alt="Community gathering area"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-primary/30"></div>
              </div>
              <CardContent className="relative h-full flex flex-col justify-end p-8 text-center text-white">
                <h3 className="font-elegant text-2xl font-semibold mb-3 drop-shadow-lg">Community Connection</h3>
                <p className="text-sm drop-shadow-md">
                  Small common areas for gathering, especially during winter months, with options for meal delivery and
                  socializing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <RelatedContent currentPage="communities" />
      <Footer />
    </div>
  );
};
export default Communities;