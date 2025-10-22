import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Link } from "react-router-dom";
import { Code, Globe, Smartphone, Palette, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #00725f 0%, #00A88B 100%)"
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRlY2hub2xvZ3klMjBuZXR3b3JrfGVufDF8fHx8MTc2MTA0MDgzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Abstract Technology"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative max-w-[1200px] mx-auto px-6 py-20 text-center">
          <h1 className="font-accent text-white text-[56px] md:text-[72px] mb-6 leading-tight">
            Creating Software that Simplifies<br />Complexity and Delivers Results
          </h1>
          <p className="text-white/90 text-[18px] md:text-[20px] max-w-[800px] mx-auto mb-8 leading-relaxed">
            Streamline operations, elevate productivity, and realize your ambitions with our premium expertise.
          </p>
          <Link to="/contact">
            <Button 
              size="lg"
              className="bg-white text-[#00725f] hover:bg-[#f7f6f4] transition-all duration-300 uppercase tracking-wider px-8 py-6"
            >
              Begin Your Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Clients Spotlight */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="mb-4">Partners in Success</h2>
            <Badge className="bg-[#CDAF6F] text-white hover:bg-[#CDAF6F]">
              5+ Delighted Clients
            </Badge>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {["UNIPHIN", "Chhangmi", "TechCorp", "InnovateX"].map((client) => (
              <div 
                key={client}
                className="border-2 border-[#CDAF6F] rounded-lg p-8 text-center hover:shadow-lg transition-shadow"
              >
                <p className="text-[#00725f] tracking-wider">{client}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Intro */}
      <section className="py-20 bg-[#f7f6f4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">Expertise Built on Trust</h2>
            <p className="text-[#333333] max-w-[700px] mx-auto">
              We deliver tailored solutions that transform your vision into reality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Code,
                title: "Custom Software Development",
                description: "Bespoke solutions designed precisely for your unique business needs",
                link: "/services#custom"
              },
              {
                icon: Globe,
                title: "Web Application Development",
                description: "Powerful web platforms that engage users and drive conversions",
                link: "/services#web"
              },
              {
                icon: Smartphone,
                title: "Mobile Application Development",
                description: "Intuitive mobile experiences across all platforms and devices",
                link: "/services#mobile"
              },
              {
                icon: Palette,
                title: "UI/UX Design",
                description: "Beautiful interfaces that delight users and strengthen your brand",
                link: "/services#design"
              }
            ].map((service, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 bg-white border-[#E0E0E0]">
                <service.icon className="w-12 h-12 text-[#00725f] mb-4" />
                <h3 className="mb-3">{service.title}</h3>
                <p className="text-[#333333] mb-4">{service.description}</p>
                <Link to={service.link} className="text-[#00725f] hover:text-[#00A88B] inline-flex items-center gap-2">
                  Explore
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mid CTA */}
      <section className="py-16 bg-[#00725f]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h2 className="text-white mb-2">Elevate Your Business Today</h2>
              <p className="text-white/90">
                Partner with us to unlock scalable, results-driven software solutions
              </p>
            </div>
            <div className="flex gap-4">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-white text-[#333333] min-w-[250px] focus:outline-none focus:ring-2 focus:ring-[#CDAF6F]"
              />
              <Button className="bg-[#CDAF6F] text-white hover:bg-[#b89a5f] uppercase tracking-wider">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Proven Process</h2>
            <p className="text-[#333333] max-w-[700px] mx-auto">
              From vision to reality, we guide you every step of the way
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We analyze your needs and objectives to create a comprehensive roadmap"
              },
              {
                step: "02",
                title: "Development",
                description: "Our agile approach ensures flexibility and ongoing collaboration"
              },
              {
                step: "03",
                title: "Deployment",
                description: "Flawless launch with continuous support and optimization"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00725f] to-[#00A88B] text-white flex items-center justify-center mx-auto mb-4">
                  <span>{item.step}</span>
                </div>
                <h3 className="mb-3">{item.title}</h3>
                <p className="text-[#333333]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/process">
              <Button 
                variant="outline" 
                className="border-[#00725f] text-[#00725f] hover:bg-[#00725f] hover:text-white"
              >
                View Full Process
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
