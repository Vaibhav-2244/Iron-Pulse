import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section: The Kinetic Monolith */}
      <section className="relative h-[1024px] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Elite Athlete Training" 
            className="w-full h-full object-cover filter brightness-[0.4] grayscale-[0.2]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuArb-li8KHHbQ1KElK068D_fP8Jda0xGRKEMfZqjrTOlAqFKVhBVBKQPe7NXb3BJoflEV8Qn1pwL1e1o6PdQH6M1r1zrDNl7GIL9BRXMll44YyMvHJUMr_c7xmVtQs4EpsClYi23T83B8qKs3bLzH5CY996Foxh9hqutbi7zI6mbUYDLjFwDNGSwR9TJ4h8IoEsDgZwLn6SAoRP01SoX53W6Y6Sg1EMYSo2Zci4NtvHF01Gp2smcK-jgWuqKggb2MIpLOyzbkF_tIyV" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent opacity-80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-60"></div>
        </div>
        
        <div className="relative z-10 px-8 md:px-24 w-full max-w-7xl">
          <div className="space-y-2 mb-4">
            <span className="font-label text-xs uppercase tracking-[0.2em] text-primary flex items-center gap-2">
              <span className="w-12 h-[1px] bg-primary"></span>
              Est. 2024 • Elite Training
            </span>
            <h1 className="font-headline text-6xl md:text-8xl lg:text-[7rem] font-black uppercase tracking-tighter leading-[0.85] text-on-background">
              FORGE YOUR<br/>
              <span className="text-primary-container italic">STRONGEST</span> SELF
            </h1>
          </div>
          <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed">
            Beyond the iron lies the discipline. Your transformation starts here. Join the elite community redefining the limits of human performance.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/membership" className="kinetic-gradient text-on-primary-container font-headline font-bold uppercase tracking-widest px-10 py-5 text-sm hover:shadow-[0_0_20px_rgba(0,230,57,0.3)] transition-all duration-300 active:scale-95 text-center">
              Join NOW
            </Link>
            <Link to="/programs" className="bg-surface-container-highest text-on-surface font-headline font-bold uppercase tracking-widest px-10 py-5 text-sm hover:bg-surface-container-high transition-all duration-300 active:scale-95 text-center">
              EXPLORE PROGRAMS
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-primary text-3xl">expand_more</span>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-surface-container-low py-20 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "500+", label: "Active Members" },
            { value: "24/7", label: "Access Control" },
            { value: "15+", label: "Elite Coaches" },
            { value: "10k", label: "Sq Ft Facility" }
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="font-headline text-5xl font-black text-on-background">{stat.value}</div>
              <div className="font-label text-xs uppercase tracking-widest text-primary mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Program Highlights */}
      <section className="py-24 px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-4">ENGINEERED<br/>FOR POWER</h2>
              <p className="text-on-surface-variant font-body">Our programs are built on scientific principles of hypertrophy, strength training, and metabolic conditioning.</p>
            </div>
            <Link to="/programs" className="text-primary font-headline font-black uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all">
              VIEW ALL PROGRAMS <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[800px] md:h-[600px]">
            {/* Main Feature */}
            <div className="md:col-span-8 relative group overflow-hidden bg-surface-container-high">
              <img alt="Hypertrophy Training" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPwewR4zPY212dReqMU74yxDuVxaSeZTRgFCMNfwyE2SA9TuiDJeFtcbGxd3xcVQu1ccsasPsC1XCmle2x56cdt5ovOvzveLXkr0AfPTxRQsZaWZhJeK4e6BLJGWlhBpAMOjnV5CH32qQ6_qYben7WpSPCufzcU434Tj6rPIkVIKumXzuMmfFOlqrzPJ_VAU96ZJcb7DTTp9FFUxeZnyj3zP9TZkvztkhQEz0Qvhf_OZcDXbGqwx0VhI_asRVtum388qpWwVOfmvBq" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8">
                <span className="bg-tertiary-container text-on-tertiary-fixed px-3 py-1 font-label text-[10px] font-bold uppercase tracking-widest mb-3 inline-block">Popular</span>
                <h3 className="font-headline text-3xl font-black uppercase tracking-tight text-white">Monolith Hypertrophy</h3>
                <p className="text-on-surface-variant text-sm max-w-sm mt-2">Maximum muscle growth through calculated volume and progressive overload.</p>
              </div>
            </div>
            
            {/* Side Card 1 */}
            <div className="md:col-span-4 relative group overflow-hidden bg-surface-container-high">
              <img alt="Strength Training" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyB_imCaXUWo-MFMPllrb5XMCCQMhNz7dUGYXWypdgAdn0CDrDFD8sy9hHU0hU6mYyTljXPQVk6sPRejYvNFnRlP5a9fku_-AUdU6kPEUSjrKgV9FKX4O9BXop1pp2l8M__BZylI1UGjSjekMhbSg0-rTsirBMdZTq0VugyvQAUUemgv_gVlfPw3L-o4670LLTSecBKWpMgG47smpocOAbUg6jDCMDQV6WLlwS3uxXkiX8qnwN_79gDQr8Y1XkUfeHwbobdn5knU5p" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline text-2xl font-black uppercase tracking-tight text-white">Pure Power</h3>
                <p className="text-on-surface-variant text-xs mt-2">Master the big three lifts and build raw, unadulterated strength.</p>
              </div>
            </div>
            
            {/* Bottom Card 1 */}
            <div className="md:col-span-4 relative group overflow-hidden bg-surface-container-high">
              <img alt="Cardio Conditioning" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHtt2fB3sFnERd4FUravliEnARq0B2NkY2sfPicKTM8NOMDvtHVj8YBCxHCPfDX24vGwUa9-zqghyRaWmzQJefIIvvssOvVaDZ2OVjRtJtYwDz-IafsyUzlBGuHMXl6oimNdkY6wrnMm3BZMn_N9Sbf4QiV6WQP0urbMpGMYua3ykohcCL2tnfGecR-4RgJ0vNSqb8bzXfj0sv9Qjj9yj3ia-ofSolJ0KH-Xv-TR-9VhG92qoOOAOD2P5cUVufyAJsVQluLKxl-KE7" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline text-2xl font-black uppercase tracking-tight text-white">Kinetic Pulse</h3>
                <p className="text-on-surface-variant text-xs mt-2">High-intensity intervals designed to incinerate fat and boost endurance.</p>
              </div>
            </div>
            
            {/* Bottom Card 2 */}
            <div className="md:col-span-8 relative group overflow-hidden bg-surface-container-high">
              <img alt="Nutrition coaching" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-Bl-WtuXS39PbkA-Hvcxg6DekUi_whOcEEM-WSWZNo42y44f9ROpCxWlzawjEaNTo5IUGTUWebbcY3EKpXUcemogsD9chCG8W-xOcnD0rAMa-Ydfebf-2sJw0h-Gq8r4Ny5z3uxRUNH2k-I3Z2Hol9PfzZ_jeMpuFLMMAm5rD0ZWy_e-4wtQBZ_X0RvY0iDM1G3CH6Mu7Kt4zLYJp0oH8lDA-NqECvCSAnacVqkF0WexPem5nLKNjDSCMyjkIOK4rMBKeC2wVJeuy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline text-3xl font-black uppercase tracking-tight text-white">Elite Nutrition</h3>
                <p className="text-on-surface-variant text-sm max-w-sm mt-2">Personalized fuel plans for peak athletic performance and recovery.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
