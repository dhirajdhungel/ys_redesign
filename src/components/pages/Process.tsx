import { Link } from "react-router-dom";
import { Search, Palette, RefreshCw, Shield, Rocket } from "lucide-react";
import { Card } from "../ui/card";

export function Process() {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Discovery Phase",
      description: "In-depth analysis to capture your objectives and establish a solid foundation.",
      bullets: [
        "Collaborative workshops with key stakeholders",
        "Comprehensive requirement mapping and documentation",
        "Market research and competitive analysis"
      ],
      color: "from-[#00725f] to-[#00A88B]"
    },
    {
      number: "02",
      icon: Palette,
      title: "Design & Prototyping",
      description: "Crafting intuitive blueprints for validation before development begins.",
      bullets: [
        "Detailed user flows and journey mapping",
        "Interactive mockups and clickable prototypes",
        "Stakeholder feedback and iterative refinement"
      ],
      color: "from-[#00A88B] to-[#00725f]"
    },
    {
      number: "03",
      icon: RefreshCw,
      title: "Agile Development",
      description: "Flexible iterations with ongoing input to ensure we stay aligned with your vision.",
      bullets: [
        "Two-week sprint cycles with regular reviews",
        "Adaptive refinements based on your feedback",
        "Continuous integration and deployment practices"
      ],
      color: "from-[#00725f] to-[#00A88B]"
    },
    {
      number: "04",
      icon: Shield,
      title: "Testing & Quality Assurance",
      description: "Comprehensive validation for impeccable results and flawless performance.",
      bullets: [
        "Multi-level testing: unit, integration, and end-to-end",
        "Performance tuning and optimization",
        "Security audits and vulnerability assessments"
      ],
      color: "from-[#00A88B] to-[#00725f]"
    },
    {
      number: "05",
      icon: Rocket,
      title: "Deployment & Support",
      description: "Flawless launch with sustained partnership and proactive maintenance.",
      bullets: [
        "Versatile hosting solutions tailored to your needs",
        "Comprehensive documentation and training",
        "Proactive maintenance and ongoing support"
      ],
      color: "from-[#00725f] to-[#00A88B]"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="font-accent text-white mb-6">Transparent, Collaborative Process</h1>
          <p className="text-white/90 text-[18px] max-w-[700px] mx-auto">
            From Vision to Reality: Our Proven Methodology
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#f7f6f4]">
        <div className="max-w-[900px] mx-auto px-6">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00725f] via-[#00A88B] to-[#00725f] hidden md:block" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Number Circle */}
                  <div className={`absolute left-0 w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white z-10 hidden md:flex`}>
                    <span>{step.number}</span>
                  </div>

                  {/* Content Card */}
                  <Card className="md:ml-24 p-8 bg-white border-[#E0E0E0] hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}>
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="md:hidden text-[#00725f] mb-1">{step.number}</div>
                        <h3 className="mb-2">{step.title}</h3>
                        <p className="text-[#333333] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-3 ml-16">
                      {step.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#00725f] mt-2 flex-shrink-0" />
                          <span className="text-[#333333]">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Our Process Works */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">Why Our Process Works</h2>
            <p className="text-[#333333] max-w-[700px] mx-auto">
              Our methodology is built on years of experience and industry best practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Transparency",
                description: "You're involved at every stage with clear communication and regular updates"
              },
              {
                title: "Flexibility",
                description: "Our agile approach allows us to adapt to changing requirements and priorities"
              },
              {
                title: "Quality",
                description: "Rigorous testing and quality assurance ensure exceptional results every time"
              }
            ].map((benefit, index) => (
              <Card key={index} className="p-8 text-center bg-[#f7f6f4] border-[#E0E0E0] hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00725f] to-[#00A88B] text-white flex items-center justify-center mx-auto mb-4">
                  <span>{index + 1}</span>
                </div>
                <h3 className="mb-3">{benefit.title}</h3>
                <p className="text-[#333333]">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-white mb-6">Ready to Get Started?</h2>
          <p className="text-white/90 text-[18px] mb-8 max-w-[600px] mx-auto">
            Let's discuss how our proven process can bring your vision to life
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-white text-[#00725f] px-8 py-4 rounded-lg hover:bg-[#f7f6f4] transition-all duration-300 uppercase tracking-wider"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
