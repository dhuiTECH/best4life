import Link from 'next/link';
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface RelatedLink {
  title: string;
  description: string;
  path: string;
}

interface RelatedContentProps {
  currentPage: 'home' | 'about' | 'communities' | 'contact';
}

const allLinks: Record<string, RelatedLink> = {
  home: {
    title: "Home",
    description: "Discover luxury senior living",
    path: "/"
  },
  about: {
    title: "About Us",
    description: "Learn about our commitment to quality living",
    path: "/about"
  },
  communities: {
    title: "Our Communities",
    description: "Explore King's Landing in Barry's Bay",
    path: "/communities"
  },
  contact: {
    title: "Get in Touch",
    description: "Schedule a visit or ask questions",
    path: "/contact"
  }
};

const RelatedContent = ({ currentPage }: RelatedContentProps) => {
  const relatedLinks = Object.entries(allLinks)
    .filter(([key]) => key !== currentPage)
    .map(([, value]) => value);

  return (
    <section className="py-16 px-6 bg-gradient-subtle">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-elegant font-bold text-center mb-12">
          <span className="link-underline text-primary">Explore More</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedLinks.map((link, index) => (
            <Link key={index} href={link.path}>
              <Card className="h-full border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-elegant group">
                <CardContent className="p-6 flex flex-col h-full">
                  <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 flex-grow">
                    {link.description}
                  </p>
                  <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedContent;
