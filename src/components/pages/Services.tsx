import { Link } from "react-router-dom";
import { Code, Globe, Smartphone, Palette, Check, ArrowRight } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Services() {
  const services = [
    {
      id: "custom",
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored solutions that align perfectly with your vision and scale effortlessly.",
      bullets: [
        "Bespoke architecture designed for your unique requirements",
        "Seamless integrations with existing systems and workflows",
        "Long-term adaptability and scalability built in from day one"
      ],
      image: "https://images.unsplash.com/photo-1531498860502-7c67cf02f657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kZXxlbnwxfHx8fDE3NjA5OTg4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "web",
      icon: Globe,
      title: "Web Application Development",
      description: "Immersive web platforms that captivate users and maximize conversions.",
      bullets: [
        "Responsive frameworks that work flawlessly on any device",
        "Security-first design to protect your data and users",
        "Optimization for speed and performance at every touchpoint"
      ],
      image: "https://images.unsplash.com/photo-1603985585179-3d71c35a537c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYxMDI2NzUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "mobile",
      icon: Smartphone,
      title: "Mobile Application Development",
      description: "Intuitive apps that connect with users on-the-go, across all platforms.",
      bullets: [
        "Native and hybrid builds for iOS and Android",
        "User-focused features that drive engagement and retention",
        "Expert deployment and ongoing app store optimization"
      ],
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxMDUyMzA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: "design",
      icon: Palette,
      title: "UI/UX Design",
      description: "Elegant interfaces that amplify user satisfaction and brand prestige.",
      bullets: [
        "Research-driven prototypes based on real user behavior",
        "Iterative testing to ensure optimal usability",
        "Aesthetic harmony that elevates your brand identity"
      ],
      image: "https://images.unsplash.com/photo-1599580546605-a86af98dbdb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTAwOTk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const testimonials = [
    {
      quote: "Yojana delivered excellence beyond our expectations. Their attention to detail and commitment to quality is unmatched.",
      author: "Sarah Johnson",
      company: "TechCorp"
    },
    {
      quote: "The team's expertise and professionalism transformed our vision into a powerful digital solution.",
      author: "Michael Chen",
      company: "InnovateX"
    },
    {
      quote: "Working with Yojana was a game-changer for our business. They truly understand enterprise-level needs.",
      author: "Emily Rodriguez",
      company: "UNIPHIN"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="font-accent text-white mb-6">Our Services</h1>
          <p className="text-white/90 text-[18px] max-w-[700px] mx-auto">
            Comprehensive software solutions designed to transform your business and drive measurable results
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => (
        <section 
          key={service.id} 
          id={service.id}
          className={index % 2 === 0 ? "py-20 bg-white" : "py-20 bg-[#f7f6f4]"}
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#00725f] to-[#00A88B] flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2>{service.title}</h2>
                </div>
                
                <p className="text-[#333333] text-[18px] mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-4">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#00725f] mt-1 flex-shrink-0" />
                      <span className="text-[#333333]">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <Card className="overflow-hidden border-[#E0E0E0]">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[400px] object-cover"
                  />
                </Card>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">What Our Clients Say</h2>
            <p className="text-[#333333] max-w-[700px] mx-auto">
              Don't just take our word for it - hear from the businesses we've helped transform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 bg-[#f7f6f4] border-[#E0E0E0]">
                <div className="mb-6">
                  <svg className="w-10 h-10 text-[#CDAF6F]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-[#333333] mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p>{testimonial.author}</p>
                  <p className="text-[#00725f]">{testimonial.company}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h2 className="text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-white/90 text-[18px] mb-8">
            Let's discuss which of our services can help you achieve your goals
          </p>
          <Link to="/contact">
            <Button 
              size="lg"
              className="bg-white text-[#00725f] hover:bg-[#f7f6f4] transition-all duration-300 uppercase tracking-wider"
            >
              Get Started Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
