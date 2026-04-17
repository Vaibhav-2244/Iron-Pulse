export default function Membership() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <header className="max-w-4xl mb-20">
        <span className="font-label text-xs uppercase tracking-[0.2em] text-primary mb-4 block">Engineered for Excellence</span>
        <h1 className="font-headline font-black text-6xl md:text-8xl uppercase tracking-tighter leading-none text-on-surface">Choose Your <br/><span className="text-primary-container">Intensity level</span></h1>
        <p className="mt-8 text-secondary max-w-2xl text-lg leading-relaxed">Join the kinetic monolith. Our tiers are designed to provide the ultimate environment for physical transformation, combining raw power with luxury recovery.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        <div className="group relative bg-surface-container-low p-8 border-t-4 border-transparent hover:border-primary-container transition-all duration-300 flex flex-col">
          <div className="mb-8">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" data-icon="fitness_center">fitness_center</span>
            <h3 className="font-headline font-black text-3xl uppercase tracking-tighter mb-2">Basic</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-on-surface">$49</span>
              <span className="text-secondary font-label uppercase text-xs tracking-widest">/ Month</span>
            </div>
          </div>
          <div className="flex-grow space-y-6 mb-12">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">All-Hours Access</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Locker Room Access</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Standard Weights & Cardio</p>
            </div>
            <div className="flex items-start gap-4 opacity-30">
              <span className="material-symbols-outlined text-secondary text-xl" data-icon="block">block</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Towel Service</p>
            </div>
          </div>
          <a href="https://wa.me/917037153711?text=Hello%2C%20I%20am%20interested%20in%20the%20Basic%20membership%20plan." target="_blank" rel="noopener noreferrer" className="w-full bg-surface-container-highest py-4 font-headline font-black uppercase tracking-tighter text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-all duration-300 text-center flex items-center justify-center">JOIN THE PULSE</a>
        </div>
        
        <div className="group relative bg-surface-container-high p-8 border-t-4 border-primary-container flex flex-col shadow-[0_32px_64px_-12px_rgba(230,0,0,0.15)] md:scale-105 z-10 my-4 md:my-0">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container px-6 py-1 font-label font-bold text-xs uppercase tracking-widest">Recommended</div>
          <div className="mb-8 pt-4">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" data-icon="bolt">bolt</span>
            <h3 className="font-headline font-black text-3xl uppercase tracking-tighter mb-2">Pro</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-on-surface">$89</span>
              <span className="text-secondary font-label uppercase text-xs tracking-widest">/ Month</span>
            </div>
          </div>
          <div className="flex-grow space-y-6 mb-12">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Everything in Basic</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Unlimited HIIT Classes</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Premium Locker & Sauna</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Monthly Body Analysis</p>
            </div>
          </div>
          <a href="https://wa.me/917037153711?text=Hello%2C%20I%20am%20interested%20in%20the%20Pro%20membership%20plan." target="_blank" rel="noopener noreferrer" className="w-full kinetic-gradient py-5 font-headline font-black uppercase tracking-tighter text-on-primary-container hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-primary-container/20 text-center flex items-center justify-center">JOIN THE PULSE</a>
        </div>
        
        <div className="group relative bg-surface-container-low p-8 border-t-4 border-transparent hover:border-primary-container transition-all duration-300 flex flex-col">
          <div className="mb-8">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" data-icon="diamond">diamond</span>
            <h3 className="font-headline font-black text-3xl uppercase tracking-tighter mb-2">Elite</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-on-surface">$149</span>
              <span className="text-secondary font-label uppercase text-xs tracking-widest">/ Month</span>
            </div>
          </div>
          <div className="flex-grow space-y-6 mb-12">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Everything in Pro</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Personalized Nutrition Plan</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">24/7 Concierge Support</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Private Cryotherapy Pods</p>
            </div>
          </div>
          <a href="https://wa.me/917037153711?text=Hello%2C%20I%20am%20interested%20in%20the%20Elite%20membership%20plan." target="_blank" rel="noopener noreferrer" className="w-full bg-surface-container-highest py-4 font-headline font-black uppercase tracking-tighter text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-all duration-300 text-center flex items-center justify-center">JOIN THE PULSE</a>
        </div>
      </div>
      
      <section className="mt-32">
        <div className="bg-surface-container-lowest overflow-hidden flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 p-12 lg:p-20 order-2 md:order-1">
            <h2 className="font-headline font-black text-4xl md:text-5xl uppercase tracking-tighter mb-8 leading-none">The Kinetic <br/><span className="text-tertiary">Recovery Lounge</span></h2>
            <p className="text-secondary mb-10 text-lg">Membership grants you more than just equipment. Access our state-of-the-art recovery bays featuring percussive therapy, compression boots, and zero-gravity seating.</p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 font-label uppercase text-sm tracking-widest text-on-surface">
                <span className="w-2 h-2 bg-primary-container"></span> Infrared Sauna Sessions
              </li>
              <li className="flex items-center gap-3 font-label uppercase text-sm tracking-widest text-on-surface">
                <span className="w-2 h-2 bg-primary-container"></span> Cryotherapy Access
              </li>
              <li className="flex items-center gap-3 font-label uppercase text-sm tracking-widest text-on-surface">
                <span className="w-2 h-2 bg-primary-container"></span> Pro-Grade Supplement Bar
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 h-[400px] md:h-full md:min-h-[500px] order-1 md:order-2">
            <img 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Modern high-end luxury gym recovery lounge with dim lighting, sleek red neon accents, and high-tech massage chairs and recovery equipment" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh_Bwv-FdQJ0l8PV07vFZ1VH0Bg1vih9zFyvXi0DOhrD_p-gqCMrZ3fT2WYOSG7b-V3yqrSVExjde5O-pmap88CxPpD_WLHDR1k17_XeSdu7I4dj4ug9qRNgFU1oA6dMNsTIs_ZhfSTmBWta16Uww1ZFHm8SGb_HnMnZX7T4vyzSlXl9w3R_-jPL3xXha-bRTMQ9I7b1o6m11sykcPqzYqkq3KgT-Ccn0Ji1cRzlgspkPnrEtO1WsNf-crWtGaFf3dYGpUNJMCkapD"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
