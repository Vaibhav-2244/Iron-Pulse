import { useState } from 'react';

export default function Contact() {
  const [operatorName, setOperatorName] = useState('');
  const [secureEmail, setSecureEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = `Transmission from ${operatorName || 'Unknown Operator'}`;
    const body = `${message}\n\nOperator Email: ${secureEmail}`;
    window.location.href = `mailto:vibhu7258@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <div className="pt-24 min-h-screen">
      {/* Section 1: Hero Header */}
      <section className="relative h-[409px] md:h-[512px] flex items-end px-6 md:px-12 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Cinematic wide shot of a luxury gym with high ceilings and moody dramatic lighting" 
            className="w-full h-full object-cover opacity-40" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvsbPPc4f4SCjbtoHDOQGaPNPlgJqyUg55Bv04GBD6Lu8jLrsQFDk_3S2ZZEI1oArOSoPJ3UOiCOaUCq4hYnV_qM74_CwNyVN-d9lrVgespeBdTFLMnJVsrtPBBkKC22TLhe9zM1iu-PuDYUw28HKJ8Bedn6EQWgfkfYjHK-0IwjLBOO2jHFfyzeKYlJT8ki6l4ugqgIkt5IO6OwSybDmR-jldeAbvW3saEJt6NYyWlxK--Lc85p_o8SLrtx5F7Y36Lk7r6u4kQhb2"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl w-full">
          <span className="inline-block text-primary font-label text-sm font-bold tracking-[0.2em] uppercase mb-4">Operational Status: Active</span>
          <h1 className="text-6xl md:text-9xl font-headline font-black tracking-tighter uppercase leading-none [text-shadow:_0_0_20px_rgba(230,0,0,0.4)]">
            COMMAND <br/> <span className="text-primary-container">CENTER</span>
          </h1>
        </div>
      </section>

      {/* Section 2 & 3: Contact Grid */}
      <section className="px-6 md:px-12 py-24 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Section 3: Details (Left Side / 4 Columns) */}
          <div className="lg:col-span-4 space-y-12 order-2 lg:order-1">
            <div>
              <h3 className="font-headline text-2xl font-bold uppercase tracking-tight mb-8">Base Coordinates</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 flex-shrink-0 bg-surface-container-high flex items-center justify-center transition-all group-hover:bg-primary-container">
                    <span className="material-symbols-outlined text-on-surface">location_on</span>
                  </div>
                  <div>
                    <p className="font-label text-xs uppercase tracking-widest text-primary mb-1">HQ Address</p>
                    <p className="text-on-surface font-medium leading-relaxed">101 Kinetic Monolith Blvd,<br/>Steel District, San Francisco, CA 94105</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 flex-shrink-0 bg-surface-container-high flex items-center justify-center transition-all group-hover:bg-primary-container">
                    <span className="material-symbols-outlined text-on-surface">call</span>
                  </div>
                  <div>
                    <p className="font-label text-xs uppercase tracking-widest text-primary mb-1">Direct Line</p>
                    <p className="text-on-surface font-medium">+1 (415) 555-IRON</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 flex-shrink-0 bg-surface-container-high flex items-center justify-center transition-all group-hover:bg-primary-container">
                    <span className="material-symbols-outlined text-on-surface">encrypted</span>
                  </div>
                  <div>
                    <p className="font-label text-xs uppercase tracking-widest text-primary mb-1">Secure Email</p>
                    <p className="text-on-surface font-medium">comms@ironpulse.club</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-12 border-t border-outline-variant/20">
              <h4 className="font-label text-xs uppercase tracking-widest text-primary mb-6">Operational Hours</h4>
              <ul className="space-y-3 font-body text-sm">
                <li className="flex justify-between"><span>Mon — Fri</span> <span className="text-on-surface font-bold">04:00 - 00:00</span></li>
                <li className="flex justify-between"><span>Sat — Sun</span> <span className="text-on-surface font-bold">06:00 - 22:00</span></li>
              </ul>
            </div>
          </div>
          
          {/* Section 2: Contact Form (Right Side / 8 Columns) */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="bg-surface-container-low p-8 md:p-12 relative overflow-hidden group">
              {/* Background pulse texture */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              
              <form className="relative z-10 space-y-8" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <label className="block font-label text-xs uppercase tracking-[0.2em] text-secondary mb-3">Operator Name</label>
                    <input 
                      className="w-full bg-surface-container-lowest border-none border-b-2 border-transparent focus:border-primary focus:ring-0 text-on-surface py-4 px-0 placeholder:text-surface-bright transition-all" 
                      placeholder="e.g. ALEX CARTER" 
                      type="text" 
                      value={operatorName}
                      onChange={(e) => setOperatorName(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <label className="block font-label text-xs uppercase tracking-[0.2em] text-secondary mb-3">Secure Email</label>
                    <input 
                      className="w-full bg-surface-container-lowest border-none border-b-2 border-transparent focus:border-primary focus:ring-0 text-on-surface py-4 px-0 placeholder:text-surface-bright transition-all" 
                      placeholder="YOUR@IDENTITY.COM" 
                      type="email" 
                      value={secureEmail}
                      onChange={(e) => setSecureEmail(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="relative">
                  <label className="block font-label text-xs uppercase tracking-[0.2em] text-secondary mb-3">Transmission Message</label>
                  <textarea 
                    className="w-full bg-surface-container-lowest border-none border-b-2 border-transparent focus:border-primary focus:ring-0 text-on-surface py-4 px-0 placeholder:text-surface-bright transition-all resize-none" 
                    placeholder="DETAIL YOUR OBJECTIVES..." 
                    rows="5"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>
                
                <button 
                  className="w-full md:w-auto bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-headline font-black uppercase tracking-widest px-12 py-6 flex items-center justify-center gap-4 hover:shadow-[0_0_30px_rgba(230,0,0,0.4)] transition-all group" 
                  type="submit"
                >
                  SEND TRANSMISSION
                  <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-2">send</span>
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </section>

      {/* Section 4: Subtle Textured Background Image */}
      <section className="relative h-[614px] md:h-[819px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Close up of matte black professional gym weights and equipment in a moody luxury setting" 
            className="w-full h-full object-cover grayscale opacity-20 contrast-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuMwHwomxEOJBmPS_S73FyfZu_iEpbSRog6-04OMq3G20-RGU_Lll0ZqbCYtz2rXQ0lAcI2TQTUq-G7lESlP_Jb6J-aWKTpUMUDcjzsv41q97tOAg7zgqgs5Irr6LaWM7NTnGcP-CQiiqTBqoCzXPfdfp32n38-W5079JPnPLGYm2dsIuHB3SjiW3K_G4AZKEjih6JfQPTzFkmZQKOMcEIra1XHaA1KWpjkyhwSaxzoXiyqP5JhmFxpoSXg-qdb26LxCfRZhFFiuzc"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface via-transparent to-surface"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-1 bg-primary-container"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tight max-w-2xl mx-auto leading-none mb-8">
            BUILT FOR <span className="text-primary">ELITE</span> PERFORMANCE.
          </h2>
          <p className="font-body text-secondary text-lg md:text-xl max-w-xl mx-auto uppercase tracking-widest">
            Your evolution begins inside the monolith.
          </p>
        </div>
      </section>
    </div>
  );
}
