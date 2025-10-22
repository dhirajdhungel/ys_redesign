import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import logo from "figma:asset/98276ea7b3a0ca0c696caddaea9c9477c9e6a8ee.png";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f7f6f4] border-b border-[#E0E0E0]">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Yojana Solutions" className="h-12" />
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-[#333333] hover:text-[#00725f] transition-colors">
            Home
          </Link>
          <Link to="/services" className="text-[#333333] hover:text-[#00725f] transition-colors">
            Services
          </Link>
          <Link to="/process" className="text-[#333333] hover:text-[#00725f] transition-colors">
            Process
          </Link>
          <Link to="/clients" className="text-[#333333] hover:text-[#00725f] transition-colors">
            Clients
          </Link>
          <Link to="/blog" className="text-[#333333] hover:text-[#00725f] transition-colors">
            Blog
          </Link>
          <Link to="/contact" className="text-[#333333] hover:text-[#00725f] transition-colors">
            Contact
          </Link>
        </div>

        <Link to="/contact">
          <Button 
            className="bg-[#00725f] text-white hover:bg-[#00A88B] transition-all duration-300 uppercase tracking-wider"
          >
            Schedule Free Consultation
          </Button>
        </Link>
      </div>
    </nav>
  );
}
