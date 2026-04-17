export default function Gallery() {
  return (
    <div className="pt-32 pb-20 px-8 max-w-screen-2xl mx-auto">
      {/* Hero Header */}
      <header className="mb-20">
        <div className="flex items-baseline gap-4 mb-2">
          <span className="w-12 h-1 bg-primary-container block"></span>
          <p className="font-label text-label-md uppercase tracking-[0.2em] text-tertiary">The Kinetic Monolith</p>
        </div>
        <h1 className="font-headline font-black text-7xl md:text-8xl uppercase tracking-tighter leading-none text-on-surface">
            Visual <span className="text-primary-container">Dominance</span>
        </h1>
        <p className="mt-6 text-on-surface-variant text-lg max-w-2xl font-body">
            Explore the atmospheric depths of our elite training facility. Precision equipment meets raw architectural power.
        </p>
      </header>

      {/* Gallery Grid (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[350px]">
        {/* Main Forge - Big Feature */}
        <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden bg-surface-container-high cursor-pointer">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            alt="Cinematic wide shot of a luxury bodybuilding gym with heavy iron plates and dumbbells" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZNwuaTQjFhEMY6NJN-JHxX7yPc9saNE5kHS9dVM7_z3_rSLiocgSYvc08rb4BOauG5PAyo4TNlQ6SDB68o-6mjZgyUCkZp4CzKiTkpxjSZF1TdUInVeRCc7aYYEfccUASpO0-ObUmu1rv0gPaXl27zddB-err0_if9_UFw9nnipxZldQPtkg7ZW6GEdrPhoKenTYgEOIqCIjVAITXQ3i3Fio0wM1oSFei3zCiq_4g4d1e_YZKb9lJiNXmyd0-EFdLw23VDxNTyPOI"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent opacity-60"></div>
          <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <p className="font-label text-xs uppercase tracking-widest text-primary mb-1">Heavy Strength Zone</p>
            <h3 className="font-headline font-black text-4xl uppercase tracking-tighter">The Main Forge</h3>
          </div>
          <div className="absolute inset-0 border-[10px] border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
        
        {/* Recovery Lab */}
        <div className="md:col-span-1 group relative overflow-hidden bg-surface-container-high cursor-pointer">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            alt="Modern cryogenic therapy chamber" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU2ZGvHBqHakokh8WU9dAdbk9PEx3ABuIu62KUF71IDm6LNBRVSUtL6OWbSfsACAGmsRshrLw0suyzMTTqs2DVAUnjHJRpb69kxJk-ztjuPMiI44JlX5QiWqH6MqdN0X5LCAI3obaTmd9SuBaoq4yEa74g7KzzE2VE_Q7bOcaqwPxn2NICmL67yHuyhFQ1srUsO9LI3zve8lJIzSwE-A07XABzqvg6OX6VDTVD5TEI4hl2_vPpexGHCcrONMhsIhQW08HEmeoiqZuf"
          />
          <div className="absolute inset-0 bg-[#353534]/60 backdrop-blur-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
            <span className="material-symbols-outlined text-tertiary text-4xl mb-2" data-icon="ac_unit">ac_unit</span>
            <h4 className="font-headline font-black text-xl uppercase tracking-tighter">Recovery Lab</h4>
            <p className="text-xs uppercase tracking-widest text-on-surface/60 mt-2">Cryo & Hydro Therapy</p>
          </div>
        </div>
        
        {/* Cardio Deck */}
        <div className="md:col-span-1 group relative overflow-hidden bg-surface-container-high cursor-pointer">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            alt="Row of high-end treadmills" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXHQIW7XUiE9rH19AsaYIWVX9ajJquNwgjvSL4Bv6KIi2YIVuJZPTyDcbBSNZiOnZgNArNXKJiX5_7G-dgzsUC2Lkv7jEsAfb_T5-O-3lzNuGfKp_UEZTFkCCODtefm9OCm9W0ZoVaEs7jyQM6GAKAQslLscppsToBXe_vyUxPYgLNc0lfEKBwgfBmH31h5IQCMqOcp9hOrFj2a7f5CoUFwYwC537IFHkTr-ck3G-JAo1XDh919E8n4PMATQhOVhEbdmL5o1HW3kzx"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 to-transparent flex items-end p-6">
            <div>
              <h4 className="font-headline font-black text-xl uppercase tracking-tighter">The Pulse Tier</h4>
              <p className="text-[10px] uppercase tracking-widest text-on-surface-variant">Metabolic Conditioning</p>
            </div>
          </div>
        </div>
        
        {/* Power Racks */}
        <div className="md:col-span-2 group relative overflow-hidden bg-surface-container-high cursor-pointer">
          <img 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
            alt="Symmetrical view of commercial grade power racks" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvaNPmA271fewUMBEyVZbNnpKfBYA7unzceyvOhdwovBKZ7uZpX58rFmtDDj4fmPUgS_ddwAlIRD_jEJn71wBZtlUOcrjuJQU1-Xqk4wXdwA59irTBKO4-FHICKgDcHfux4kh8hG5W0nR8_aJpPO-ibgklMs2zbQ0xLXEsyBEsn2Eto1A9EaO6_ztroyc05bt5HhB4OuAVsvAcdPvTkix3A3z6Va1v8vPpjM1ARyOJYlvCwrJTuDG8ZQ-E_9ryjEky4E-aPFVkGVQs"
          />
          <div className="absolute top-6 right-6">
            <span className="bg-primary-container text-white text-[10px] font-black px-3 py-1 uppercase tracking-tighter">Elite Gear</span>
          </div>
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <h3 className="font-headline font-black text-3xl uppercase tracking-tighter border-b-4 border-primary pb-2">The Cage</h3>
          </div>
        </div>
        
        {/* Details Shots */}
        <div className="md:col-span-1 group relative overflow-hidden bg-surface-container-high cursor-pointer">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            alt="Extreme close up of knurling on a stainless steel barbell" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxqKbe9BPCvUOI5VH9tBZO-OkhYlXKGEbx6PcMTrKlEVpAbFC1yIYVu0P7C54utCFW5Okf5yEM8TCmzqimtQRSI844NqCIsaK_LzcER4I6li3ncriP81bzbwKrYYoApy16NMSohw2Nha411P3mTSmEufkOpf7LE38O92ARLyRwULaU1zmHqZHo8xOhhCK3BSaDvqpGjBncbFuonv0h6p0R57XOvtObqRT8ApssHAgtC2aZdgvaqQh7hJq1Ym5VR88B-NVTJ0DWdTcn"
          />
          <div className="absolute bottom-4 left-4 flex gap-2">
            <div className="w-2 h-2 bg-tertiary"></div>
            <div className="w-2 h-2 bg-primary"></div>
            <div className="w-2 h-2 bg-surface-container-highest"></div>
          </div>
        </div>
        
        {/* Zen Deck */}
        <div className="md:col-span-1 group relative overflow-hidden bg-surface-container-high cursor-pointer">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            alt="Minimalist yoga and mobility studio" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVy0ZXbNrN2OAXXeffXsrIUKUU5gGIaSFqNViqPoO6jOJf2aW5Dfkkww2SZUDQH4yzuLKeN_bIK55oNmjVfn-jgYR8y_Z0_ruVaYE_cWLa9bnEAqhaRoO57nAzT3r5pjoeIOXe0D1zqWy5qahPhLDdolOpabWoOVlE1DU5CQZFPSGbOfcZFvY7Fh7RNMtCYshCRgncOS4jlN5KUjj4mt1eaQy6q5NxGzyWrnGLzECl4vqL7Ku2id5R_g3u6clTJWGRr8KLknrsjMi_"
          />
          <div className="absolute inset-0 bg-surface-container-lowest/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-on-surface text-3xl" data-icon="self_improvement">self_improvement</span>
            <span className="mt-2 font-label text-xs uppercase tracking-widest">Mobility Vault</span>
          </div>
        </div>
      </div>

      {/* Secondary Gallery Strip */}
      <section className="mt-32">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="font-label text-label-md uppercase tracking-[0.3em] text-on-surface-variant mb-2">Facility Details</p>
            <h2 className="font-headline font-black text-5xl uppercase tracking-tighter leading-tight">Hardness <span className="text-tertiary">Defined</span></h2>
          </div>
          <div className="hidden md:block">
            <a href="https://wa.me/917037153711?text=Hello%2C%20I%20would%20like%20to%20request%20a%20private%20tour%20of%20the%20facility." target="_blank" rel="noopener noreferrer" className="kinetic-gradient text-on-primary-container px-8 py-4 font-headline font-black uppercase tracking-tighter text-sm flex items-center gap-4 hover:brightness-110 transition-all inline-flex cursor-pointer">
                Request Private Tour <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-low p-8 border-l-4 border-primary-container">
            <h4 className="font-headline font-black text-xl uppercase mb-4">Precision Engineering</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Our equipment is curated from the world's leading manufacturers, calibrated weekly for absolute resistance accuracy.</p>
            <img 
              className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              alt="Close up of mechanical gears" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN6zgdHwH_UtFJ7sZ8ndotWeT3vbAVqj6TXjKB5P0LkdJ0gWL7uh6gsHhmgDV98-vPSGvVb6n9KGB5jpG3Dgubr9ge9S0VUsD9Pl3WMfv4KA7o-_KquyS9OaSWCqFbcBt_RzIVJsUbvJtSbbOyvSbPm1ebG5lpDm7zs0AfircMiSRAT6251GXUt1qebUsPq4pOD4BkEf22J7caejS_GcbXHQAOCSbknFavgHZu3oTBK20mDIH0k3e0XjaK2U8JXyEnrCJpSfUcE62u"
            />
          </div>
          <div className="bg-surface-container-low p-8 border-l-4 border-tertiary">
            <h4 className="font-headline font-black text-xl uppercase mb-4">The Atmosphere</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Bespoke lighting systems and custom-tuned acoustics designed to trigger focus and elevate hormonal response.</p>
            <img 
              className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              alt="Internal view of industrial gym lighting" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxt1X1FJC7DP7dI2G9UvnkEBn-2fti7KPWzVZH8bRKXVROW6gEXWJ7W_kwg8Fxj34neUOQ9SDm0OtI99olW2RNVxl4SS9KiXolc3LTDQyAErZKWHKGjjUPivuQhhBgc6QXeB0q1R6vRLiHtqQBnig-ryOLmSc8FI2d5fGLM1x-s36LbxY-Ck2dX-7F1vndAQDUB1S-Fu1S8Lk51xfCgw95y1OBjClvcFwrVk7zbr9Kc-zHHGg6lthes6y2aZzwAZ1JMf95o-l_QHBg"
            />
          </div>
          <div className="bg-surface-container-low p-8 border-l-4 border-on-surface">
            <h4 className="font-headline font-black text-xl uppercase mb-4">Monolith Support</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Expert staff presence maintained 24/7 to ensure equipment integrity and elite-level floor assistance.</p>
            <img 
              className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              alt="Personal trainer in black uniform" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVcF7wodyWxtNKWsNNP8ILGpNU_3n9WaaU-WKkC9CxOhYC5fEbzUChEHCkNmxh1TZl0jxABB72_KiiNd_WQmqQ6cbXeSLx9cdD-XEfc9e7hBXrFRznVXjHVRNLFhMdQmP1GIzzFSYsOgxtD3LgyRGqLvELX8bDw5dif5wLZ7BiVqmrWOjfwnn5znNjOCpgrPeTacfUddDP5aPFXnyq6QORpVg0fBlNAL8tGaq4UaD6mh3RGyFJZfV51TXYIU3VZCxY6ftOqQ0zVe5t"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
