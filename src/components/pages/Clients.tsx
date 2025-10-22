import { Link } from "react-router-dom";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { TrendingUp, Users, Award, Target, ArrowRight } from "lucide-react";

export function Clients() {
  const clients = [
    {
      name: "UNIPHIN",
      industry: "Education Technology",
      description: "Streamlined education management tools, boosting operational efficiency by 40%",
      metrics: [
        { label: "Efficiency Increase", value: "40%" },
        { label: "User Satisfaction", value: "95%" }
      ],
      quote: "Yojana transformed our vision into a powerful platform that our users love.",
      blogSlug: "uniphin-education-platform"
    },
    {
      name: "Chhangmi",
      industry: "E-Commerce",
      description: "Modern e-commerce platform with seamless user experience and robust inventory management",
      metrics: [
        { label: "Sales Growth", value: "65%" },
        { label: "Cart Conversion", value: "32%" }
      ],
      quote: "The team's expertise helped us scale our business beyond our expectations.",
      blogSlug: "chhangmi-ecommerce-transformation"
    },
    {
      name: "TechCorp",
      industry: "Enterprise Software",
      description: "Custom CRM solution designed for enterprise-level workflow automation",
      metrics: [
        { label: "Time Saved", value: "30hrs/week" },
        { label: "ROI", value: "250%" }
      ],
      quote: "Professional, reliable, and results-driven. Exactly what we needed.",
      blogSlug: "techcorp-crm-automation"
    },
    {
      name: "InnovateX",
      industry: "FinTech",
      description: "Secure financial platform with real-time analytics and compliance features",
      metrics: [
        { label: "Transactions/day", value: "50K+" },
        { label: "Uptime", value: "99.9%" }
      ],
      quote: "Security and performance were critical - Yojana delivered on both.",
      blogSlug: "innovatex-fintech-security"
    }
  ];

  const stats = [
    { icon: Users, value: "5+", label: "Satisfied Clients" },
    { icon: Award, value: "15+", label: "Projects Completed" },
    { icon: TrendingUp, value: "98%", label: "Client Retention" },
    { icon: Target, value: "100%", label: "On-Time Delivery" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="font-accent text-white mb-6">Our Esteemed Clients</h1>
          <p className="text-white/90 text-[18px] max-w-[700px] mx-auto mb-8">
            Building lasting partnerships through exceptional results and unwavering commitment
          </p>
          <Badge className="bg-[#CDAF6F] text-white hover:bg-[#CDAF6F] text-[16px] px-6 py-2">
            5+ Satisfied Partners and Counting
          </Badge>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00725f] to-[#00A88B] flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-[#00725f] mb-1">{stat.value}</div>
                <p className="text-[#333333]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 bg-[#f7f6f4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="mb-4">Trusted By</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {["UNIPHIN", "Chhangmi", "TechCorp", "InnovateX"].map((client) => (
              <div 
                key={client}
                className="border-2 border-[#CDAF6F] rounded-lg p-8 bg-white text-center hover:shadow-lg transition-all duration-300 flex items-center justify-center min-h-[120px]"
              >
                <p className="text-[#00725f] tracking-wider">{client}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">Success Stories</h2>
            <p className="text-[#333333] max-w-[700px] mx-auto">
              Real results for real businesses - explore our client case studies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {clients.map((client, index) => (
              <Card key={index} className="p-8 bg-[#f7f6f4] border-[#E0E0E0] hover:shadow-xl transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="mb-1">{client.name}</h3>
                    <p className="text-[#00725f]">{client.industry}</p>
                  </div>
                  <Badge className="bg-[#00725f] text-white hover:bg-[#00725f]">
                    Case Study
                  </Badge>
                </div>

                <p className="text-[#333333] mb-6 leading-relaxed">
                  {client.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {client.metrics.map((metric, i) => (
                    <div key={i} className="bg-white p-4 rounded-lg">
                      <div className="text-[#00725f] mb-1">{metric.value}</div>
                      <p className="text-[#333333]">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="border-l-4 border-[#CDAF6F] pl-4 mb-6">
                  <p className="text-[#333333] italic">"{client.quote}"</p>
                </div>

                <Link 
                  to={`/blog/${client.blogSlug}`}
                  className="inline-flex items-center gap-2 text-[#00725f] hover:text-[#00A88B] transition-colors"
                >
                  Read Full Case Study
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="py-20 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <svg className="w-16 h-16 text-[#CDAF6F] mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="text-white text-[24px] mb-8 italic leading-relaxed">
            "Working with Yojana Solutions has been transformative for our business. Their dedication to quality and their ability to understand our needs sets them apart."
          </blockquote>
          <p className="text-white/90">Emily Rodriguez</p>
          <p className="text-[#CDAF6F]">CEO, UNIPHIN</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f7f6f4]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="mb-6">Become Our Next Success Story</h2>
          <p className="text-[#333333] text-[18px] mb-8 max-w-[600px] mx-auto">
            Join our growing list of satisfied clients and experience the Yojana difference
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-[#00725f] text-white px-8 py-4 rounded-lg hover:bg-[#00A88B] transition-all duration-300 uppercase tracking-wider"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
