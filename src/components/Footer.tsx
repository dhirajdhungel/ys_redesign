import { Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#00725f] text-white py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-accent text-white mb-4">Yojana Solutions</h3>
            <p className="text-[#f7f6f4] opacity-90">
              Empowering businesses with tailored innovations and premium software solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a href="/" className="text-[#f7f6f4] opacity-90 hover:opacity-100 transition-opacity">
                Home
              </a>
              <a href="/services" className="text-[#f7f6f4] opacity-90 hover:opacity-100 transition-opacity">
                Services
              </a>
              <a href="/process" className="text-[#f7f6f4] opacity-90 hover:opacity-100 transition-opacity">
                Process
              </a>
              <a href="/clients" className="text-[#f7f6f4] opacity-90 hover:opacity-100 transition-opacity">
                Clients
              </a>
              <a href="/blog" className="text-[#f7f6f4] opacity-90 hover:opacity-100 transition-opacity">
                Blog
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3 text-[#f7f6f4] opacity-90">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@yojanasolutions.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#f7f6f4] opacity-80">
            © {new Date().getFullYear()} Yojana Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-[#CDAF6F] transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
