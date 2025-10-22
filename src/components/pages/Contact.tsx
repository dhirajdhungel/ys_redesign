import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#00725f] to-[#00A88B]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="font-accent text-white mb-6">Initiate Your Free Consultation</h1>
          <p className="text-white/90 text-[18px] max-w-[700px] mx-auto">
            Let's discuss how we can transform your vision into reality
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[#f7f6f4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="p-8 bg-white border-[#E0E0E0]">
              <h2 className="mb-8">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-[#333333]">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="John Doe"
                    required
                    className="mt-2 bg-[#f7f6f4] border-[#E0E0E0] focus:border-[#00725f] focus:ring-[#00725f]"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-[#333333]">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="john@company.com"
                    required
                    className="mt-2 bg-[#f7f6f4] border-[#E0E0E0] focus:border-[#00725f] focus:ring-[#00725f]"
                  />
                </div>

                <div>
                  <Label htmlFor="subject" className="text-[#333333]">Subject</Label>
                  <Select value={formData.subject} onValueChange={(value) => handleChange("subject", value)}>
                    <SelectTrigger className="mt-2 bg-[#f7f6f4] border-[#E0E0E0] focus:border-[#00725f] focus:ring-[#00725f]">
                      <SelectValue placeholder="Select a topic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="custom">Custom Software Development</SelectItem>
                      <SelectItem value="web">Web Application Development</SelectItem>
                      <SelectItem value="mobile">Mobile Application Development</SelectItem>
                      <SelectItem value="design">UI/UX Design</SelectItem>
                      <SelectItem value="consultation">General Consultation</SelectItem>
                      <SelectItem value="support">Support & Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message" className="text-[#333333]">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Tell us about your project..."
                    required
                    rows={6}
                    className="mt-2 bg-[#f7f6f4] border-[#E0E0E0] focus:border-[#00725f] focus:ring-[#00725f]"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#00725f] text-white hover:bg-[#00A88B] transition-all duration-300 uppercase tracking-wider"
                >
                  Submit
                </Button>
              </form>
            </Card>

            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="mb-6">Get in Touch</h2>
                <p className="text-[#333333] leading-relaxed mb-8">
                  Ready to start your project? Contact us today for a free consultation. 
                  Our team is here to answer your questions and help you achieve your goals.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="p-6 bg-white border-[#E0E0E0] hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00725f] to-[#00A88B] flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="mb-2">Email</h4>
                      <a href="mailto:info@yojanasolutions.com" className="text-[#00725f] hover:text-[#00A88B]">
                        info@yojanasolutions.com
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-white border-[#E0E0E0] hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00725f] to-[#00A88B] flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="mb-2">Phone</h4>
                      <a href="tel:+15551234567" className="text-[#00725f] hover:text-[#00A88B]">
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-white border-[#E0E0E0] hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00725f] to-[#00A88B] flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="mb-2">Address</h4>
                      <p className="text-[#333333]">
                        123 Innovation Street<br />
                        San Francisco, CA 94102<br />
                        United States
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-white border-[#E0E0E0] hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00725f] to-[#00A88B] flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="mb-2">Business Hours</h4>
                      <p className="text-[#333333]">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Map Placeholder */}
              <Card className="overflow-hidden border-[#E0E0E0]">
                <div className="w-full h-[300px] bg-gradient-to-br from-[#00725f] to-[#00A88B] flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="opacity-75">Map Location</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">Frequently Asked Questions</h2>
            <p className="text-[#333333] max-w-[700px] mx-auto">
              Quick answers to common questions about working with us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[900px] mx-auto">
            {[
              {
                question: "What is your typical project timeline?",
                answer: "Project timelines vary based on scope and complexity, typically ranging from 8-16 weeks for most projects."
              },
              {
                question: "Do you offer ongoing support?",
                answer: "Yes, we provide comprehensive maintenance and support packages to ensure your solution continues to perform optimally."
              },
              {
                question: "What industries do you serve?",
                answer: "We work across various industries including education, e-commerce, finance, healthcare, and enterprise software."
              },
              {
                question: "How do you ensure quality?",
                answer: "We employ rigorous testing, code reviews, and quality assurance practices throughout the development process."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 bg-[#f7f6f4] border-[#E0E0E0]">
                <h4 className="mb-3 text-[#00725f]">{faq.question}</h4>
                <p className="text-[#333333]">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
