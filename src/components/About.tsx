import Image from "next/image"; // <--- ADDED THIS IMPORT
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import RelatedContent from "@/components/RelatedContent";
import affordableTownhomes from "../assets/affordable-townhomes.jpg"; // <--- CHANGED PATHS
import freedomIndependent from "../assets/freedom-independent.jpg";
import communityVibrant from "../assets/community-vibrant.jpg";
import missionSeniors from "../assets/mission-seniors.jpg";
import visionCommunity from "../assets/vision-community.jpg";
import valuesCare from "../assets/values-care.jpg";
import teamSeniorsCommunity from "../assets/team-seniors-community.jpg";
import seniorsLakeSunshine from "../assets/seniors-lake-sunshine.jpg";
import ceoLakeSunshine from "../assets/ceo-lake-sunshine.jpg";

const About = () => {
  return <div className="min-h-screen">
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
            <div className="absolute bottom-0 left-0 right-0 opacity-8 h-32" style={{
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
            
            <div className="relative z-10 max-w-lg ml-0">
              <h1 className="text-5xl md:text-6xl font-elegant italic font-bold mb-6">
                <span className="link-underline text-secondary">Our Story</span>
              </h1>
              <p className="text-xl text-white leading-relaxed">
                Quality Living, Thoughtful Communities
              </p>
            </div>
          </div>
          
          {/* Right side - Image */}
          <div className="relative h-64 lg:h-auto">
            <Image src={ceoLakeSunshine} alt="Best4Life CEO at the lakeside community" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-5xl border-2 border-primary/20 rounded-2xl p-12 shadow-elegant bg-gradient-to-br from-white to-muted/10">
          <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-elegant font-bold mb-6">
              <span className="link-underline text-primary">Our Commitment</span>
            </h2>
            <p className="text-xl text-secondary font-semibold mb-4">
              Empowering Your Best Life
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-center">
              Best4Life creates welcoming, supportive communities where seniors thrive, maintain independence, and enjoy a fulfilling lifestyle. <span className="hidden md:inline">We address the growing need for affordable, quality, and independent senior living solutions.</span>
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="leading-relaxed text-base md:text-lg text-center">
              Our vision is rooted in core values of dignity, choice, community, and value. 
              <span className="hidden md:inline">We focus on thoughtful design and accessibility within an affordable framework, 
              ensuring essential quality and comfort without compromise. Every decision we make 
              is guided by our commitment to empowering seniors to live their best, independent 
              lives in communities that celebrate natural beauty and foster genuine connection.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Mission */}
            <div className="text-center">
              <div className="relative mb-6">
                <Image src={missionSeniors} alt="Our mission - seniors living independently" className="w-full h-64 object-cover rounded-t-lg shadow-lg" />
                <div className="relative -mt-8">
                  <svg viewBox="0 0 300 60" className="w-full" preserveAspectRatio="none">
                    <path d="M0,30 Q75,10 150,30 T300,30 L300,60 L0,60 Z" className="fill-accent" />
                  </svg>
                  <h3 className="absolute inset-0 flex items-center justify-center text-white font-elegant text-3xl font-bold -mt-4">
                    our mission
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground text-base leading-relaxed px-4">
                To cultivate enriching, nature-centered environments where every senior and individual with disabilities is empowered to live with complete independence, wellness, and deep community connection.
              </p>
            </div>

            {/* Vision */}
            <div className="text-center">
              <div className="relative mb-6">
                <Image src={visionCommunity} alt="Our vision - thriving community" className="w-full h-64 object-cover rounded-t-lg shadow-lg" />
                <div className="relative -mt-8">
                  <svg viewBox="0 0 300 60" className="w-full" preserveAspectRatio="none">
                    <path d="M0,30 Q75,10 150,30 T300,30 L300,60 L0,60 Z" className="fill-accent" />
                  </svg>
                  <h3 className="absolute inset-0 flex items-center justify-center text-white font-elegant text-3xl font-bold -mt-4">
                    our vision
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground text-base leading-relaxed px-4">
                A future where individuals of all abilities have the choice to live their best life, thriving with dignity and purpose as valued, active participants in their local community.
              </p>
            </div>

            {/* Values */}
            <div className="text-center">
              <div className="relative mb-6">
                <Image src={seniorsLakeSunshine} alt="Our values - caring community" className="w-full h-64 object-cover rounded-t-lg shadow-lg" />
                <div className="relative -mt-8">
                  <svg viewBox="0 0 300 60" className="w-full" preserveAspectRatio="none">
                    <path d="M0,30 Q75,10 150,30 T300,30 L300,60 L0,60 Z" className="fill-accent" />
                  </svg>
                  <h3 className="absolute inset-0 flex items-center justify-center text-white font-elegant text-3xl font-bold -mt-4">
                    our values
                  </h3>
                </div>
              </div>
              <div className="text-muted-foreground text-base leading-relaxed px-4">
                <p className="mb-4">​At our core are the individual needs, safety, and goals of our clients. In living this value, we are guided by our commitment to dignity, respect, and fostering a safe, independent lifestyle</p>
                <div className="space-y-2 text-accent font-semibold">
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl md:text-5xl font-elegant font-bold mb-6">
                <span className="link-underline text-primary">Thoughtful Planning</span>
              </h2>
              <p className="text-xl text-secondary font-semibold mb-6">
                Enduring Value
              </p>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
                <p>
                  <strong className="text-primary">Site Selection:</strong> We choose locations offering natural beauty and local amenities<span className="hidden md:inline">, ensuring residents enjoy both tranquility and convenient access to essential services</span>.
                </p>
                <p>
                  <strong className="text-primary">Design Principles:</strong> Simple, energy-efficient, and accessible architecture<span className="hidden md:inline"> that blends harmoniously with the environment while providing lasting comfort and value</span>.
                </p>
                <p>
                  <strong className="text-primary">Resident Experience:</strong> Every aspect centers on convenience, safety, and connection<span className="hidden md:inline">, creating a true sense of home and belonging</span>.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="bg-gradient-primary text-white border-none shadow-elegant overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                    <div className="p-8">
                      <h3 className="text-3xl font-elegant font-bold mb-4">Affordable</h3>
                      <p className="text-white/90">Quality Living Solutions for Everyone</p>
                    </div>
                    <div className="relative h-full min-h-[200px]">
                      <Image src={affordableTownhomes} alt="Affordable townhomes" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-secondary text-primary border-none shadow-elegant overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                    <div className="p-8">
                      <h3 className="text-3xl font-elegant font-bold mb-4">Independent</h3>
                      <p className="text-primary/90">Living with Dignity and Freedom</p>
                    </div>
                    <div className="relative h-full min-h-[200px]">
                      <Image src={freedomIndependent} alt="Independent living" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-accent text-white border-none shadow-elegant overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                    <div className="p-8">
                      <h3 className="text-3xl font-elegant font-bold mb-4">Community</h3>
                      <p className="text-white/90">Connected Living in Natural Settings</p>
                    </div>
                    <div className="relative h-full min-h-[200px]">
                      <Image src={communityVibrant} alt="Community living" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-24 px-6 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image src={teamSeniorsCommunity} alt="Happy seniors in retirement community" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-primary/60"></div>
        </div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-elegant font-bold mb-6">
            <span className="link-underline text-secondary">Our Dedicated Visionaries</span>
          </h2>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            The Best4Life team brings decades of experience in community development 
            and senior living solutions. <span className="hidden md:inline">Our vision is driven by a genuine commitment to creating 
            communities where dignity, choice, and independence thrive within an affordable framework.</span>
          </p>
        </div>
      </section>

      <RelatedContent currentPage="about" />

      <Footer />
    </div>;
};
export default About;