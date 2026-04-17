import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getLinkClass = (path) => {
    const baseClass = "duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:text-[#FFB4A8] hover:scale-105 transition-transform uppercase font-headline font-black tracking-tighter text-display-lg";
    return location.pathname === path 
      ? `text-[#FFB4A8] border-b-2 border-[#E60000] pb-1 ${baseClass}`
      : `text-[#E5E2E1] opacity-80 ${baseClass}`;
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#131313] shadow-2xl flex justify-between items-center px-8 py-6 max-w-none">
      <Link to="/" className="text-2xl font-black italic tracking-tighter text-[#E60000] font-headline">IRON PULSE</Link>
      <div className="hidden md:flex items-center gap-8">
        <Link className={getLinkClass('/')} to="/">Home</Link>
        <Link className={getLinkClass('/programs')} to="/programs">Programs</Link>
        <Link className={getLinkClass('/membership')} to="/membership">Membership</Link>
        <Link className={getLinkClass('/gallery')} to="/gallery">Gallery</Link>
        <Link className={getLinkClass('/reviews')} to="/reviews">Reviews</Link>
        <Link className={getLinkClass('/contact')} to="/contact">Contact</Link>
      </div>
      <button 
        className="md:hidden text-on-surface hover:text-primary transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span className="material-symbols-outlined text-3xl">
          {isMobileMenuOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#131313] shadow-2xl flex flex-col items-center py-6 gap-6 md:hidden border-t border-[#5F3F3A]/20">
          <Link className={getLinkClass('/')} to="/" onClick={closeMobileMenu}>Home</Link>
          <Link className={getLinkClass('/programs')} to="/programs" onClick={closeMobileMenu}>Programs</Link>
          <Link className={getLinkClass('/membership')} to="/membership" onClick={closeMobileMenu}>Membership</Link>
          <Link className={getLinkClass('/gallery')} to="/gallery" onClick={closeMobileMenu}>Gallery</Link>
          <Link className={getLinkClass('/reviews')} to="/reviews" onClick={closeMobileMenu}>Reviews</Link>
          <Link className={getLinkClass('/contact')} to="/contact" onClick={closeMobileMenu}>Contact</Link>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0E0E0E] w-full px-8 py-12 flex flex-col items-center gap-6 border-t border-[#5F3F3A]/15">
      <div className="text-xl font-black text-[#E60000] font-headline tracking-tighter">IRON PULSE</div>
      <div className="flex flex-wrap justify-center gap-8 font-['Manrope'] text-label-md uppercase tracking-widest">
        <Link className="text-[#E5E2E1]/60 hover:text-[#00E639] transition-colors" to="/privacy">Privacy Policy</Link>
        <Link className="text-[#E5E2E1]/60 hover:text-[#00E639] transition-colors" to="/terms">Terms of Service</Link>
        <Link className="text-[#E5E2E1]/60 hover:text-[#00E639] transition-colors" to="/health">Health Commitment</Link>
      </div>
      <div className="text-on-surface-variant/40 text-[10px] font-label uppercase tracking-widest text-center mt-4">
        © 2024 IRON PULSE FITNESS CLUB. THE KINETIC MONOLITH.
      </div>
      <div className="flex gap-6 mt-2">
        <a className="text-[#E5E2E1]/60 hover:text-[#E60000] transition-colors" href="#"><span className="material-symbols-outlined">brand_awareness</span></a>
        <a className="text-[#E5E2E1]/60 hover:text-[#E60000] transition-colors" href="#"><span className="material-symbols-outlined">fitness_center</span></a>
        <a className="text-[#E5E2E1]/60 hover:text-[#E60000] transition-colors" href="#"><span className="material-symbols-outlined">share</span></a>
      </div>
    </footer>
  );
};

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col pt-[104px]">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
