import { Link } from 'react-router-dom';

export default function Reviews() {
  return (
    <>
      {/* Hero Section */}
      <header className="relative w-full h-[614px] flex items-end overflow-hidden bg-surface-container-lowest">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Elite gym member intense training" 
            className="w-full h-full object-cover grayscale opacity-40" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA6ToCgPSWSLl7FVf7gA66lquvJqB_QuJpsovPF-ST2wAbgCyEGFIMaxiR93ZCEidQP2QjuPuYm8oWRmmV3gHbuL6Shd0nCobhYl65xU9ZhIJ-hHXICNWHTj-_6KHKz71nBjQRF9ECpjTpGQ-JQwyiFdlV8KkDx6SWglrzEp-YuwWW7FN8TY4olPKk4cUudZJOk-zYbhHK0A8FjuKjAkW9sGtTzG4GFspvinLACveygo67vIJh4KnXG1eB8MH_FvAW4_IRAEkBzUX7"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 px-8 pb-12 w-full">
          <p className="font-label text-label-md uppercase tracking-[0.2em] text-primary mb-2">VOICES OF THE MONOLITH</p>
          <h1 className="font-headline text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-on-surface">
            REAL<br/>
            <span className="[-webkit-text-stroke:1px_rgba(229,226,225,0.3)] text-transparent">RESULTS.</span>
          </h1>
        </div>
      </header>

      {/* Testimonials Bento Grid */}
      <section className="px-8 py-24 bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto">
          {/* Large Main Feature */}
          <div className="md:col-span-8 bg-surface-container-high relative overflow-hidden group">
            <div className="flex flex-col md:flex-row h-full">
              <div className="w-full md:w-1/2 overflow-hidden h-64 md:h-full">
                <img 
                  alt="Member transformation" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJfOrYqXySrEPSY8efDm7jPuD7VHzW49vDC9OXz5Bxs_C-zzCFV5qdb_AKvX9hbpW2vmQCrOUXg_OzzwMEWNu67gfE2yNR5t9ZO19WtFqARkwMgDSjqBVOFL5PDQuP7Nu74G5LKrc7NM3bOlL4QevXH7uKeMms-huHe7QZq7vV_bjb0I5YdPTNLk2hiiuBZvmLkuKxVc6hqnQ-DQizT_V1MjGx0pOf6R0OZjtSJVaLRXZGJ5IHRLYG-bvfBsmxoIKJJ0ts6bnKeb11"
                />
              </div>
              <div className="p-8 flex flex-col justify-center w-full md:w-1/2">
                <div className="flex gap-1 text-tertiary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  ))}
                </div>
                <h3 className="font-headline text-3xl font-black uppercase mb-4 italic tracking-tighter">"THIS PLACE REWROTE MY DNA."</h3>
                <p className="font-body text-on-surface-variant leading-relaxed mb-6">The atmosphere at Iron Pulse is incomparable. It's not just a gym; it's a crucible where you're forged into something better. The recovery suite alone is worth the membership.</p>
                <div className="mt-auto">
                  <p className="font-headline font-bold text-lg uppercase">MARCUS VANCE</p>
                  <p className="font-label text-xs uppercase tracking-widest text-primary">ELITE MEMBER / 3 YEARS</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Small Square Review 1 */}
          <div className="md:col-span-4 bg-surface-container-low p-8 flex flex-col justify-between border-l-4 border-primary-container">
            <div>
              <div className="flex gap-1 text-tertiary mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                ))}
              </div>
              <p className="font-body text-lg italic leading-relaxed text-on-surface">"The personal training here is hyper-targeted. I’ve hit PRs I didn’t think possible after 40."</p>
            </div>
            <div className="mt-8">
              <p className="font-headline font-bold uppercase">SARAH JENKINS</p>
              <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">HYBRID ATHLETE</p>
            </div>
          </div>
          
          {/* Small Square Review 2 */}
          <div className="md:col-span-4 bg-surface-container-highest p-8 flex flex-col justify-between">
            <div>
              <div className="flex gap-1 text-tertiary mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                ))}
              </div>
              <p className="font-body text-lg italic leading-relaxed text-on-surface">"Unmatched precision equipment. The biomechanics of the machines here are superior to any club in the city."</p>
            </div>
            <div className="mt-8">
              <p className="font-headline font-bold uppercase">DAVID CHEN</p>
              <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">PRO PHYSIQUE</p>
            </div>
          </div>
          
          {/* Asymmetric Wide Review */}
          <div className="md:col-span-8 bg-surface-container-low relative overflow-hidden group">
            <div className="flex flex-col-reverse md:flex-row h-full">
              <div className="p-8 flex flex-col justify-center w-full md:w-3/5">
                <div className="flex gap-1 text-tertiary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  ))}
                </div>
                <h3 className="font-headline text-3xl font-black uppercase mb-4 italic tracking-tighter">"A HAVEN FOR PERFORMANCE."</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">Most gyms are social clubs. Iron Pulse is a laboratory for performance. Every detail, from the lighting to the acoustics, is designed for focus.</p>
                <div className="mt-8">
                  <p className="font-headline font-bold text-lg uppercase">ELENA RODRIGUEZ</p>
                  <p className="font-label text-xs uppercase tracking-widest text-primary">TRIATHLETE</p>
                </div>
              </div>
              <div className="w-full md:w-2/5 overflow-hidden h-64 md:h-full">
                <img 
                  alt="Member portrait" 
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUZJ2VDD6z1P4uxmBhtP83XpRKHj-A8EXeqX20jMCVpQsyrWw0OfCBWihn5_jpfNt7qC6adL7Jbr9SDPmVoL1_i2zCNWCLdHheugiXOe1WXO4avPJa7GPmGQGjDFhBcqrHOTYIEWpLlk_28hFSRqAjsdxp49dyCkc4-7UUChXP9nuBKro-daMDJ7mzFOpkp5UDyBumzroyS1s0wwSuQtid26cG35osKBqOKjGsFTywemzAzad8qM2XduQKHjdRgCsIyYKsdDqOXlsO"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motivational CTA Banner */}
      <section className="relative w-full py-32 px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Weight rack focus" 
            className="w-full h-full object-cover opacity-20 scale-110" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW2NCXNeaj9Ru4SxDlMlKdQ6lzcLBF5UPShroJ06lPsg0T6-QY8SmjdHYvLMH6bYk-0oK8q4WRchQUOu6UIVckW_fz_p5vwcBcvwhionuJ_FLUeK1_6_QCude5JAYm8JkqYMyKqaerjg9F-Y7dI6_3f1yQvAJiJfuJOaxOzNK9FtgLo-nb6tJmWCopDTTtb8hDmo-HOFLS7XxEJh6tus_yN7PWv9a60ekOuC1mynK7JcQ6aCziYv5_qBM6Kkb-Z3fY3QHy-dHYIGhL"
          />
          <div className="absolute inset-0 bg-surface/90"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          <h2 className="font-headline text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-12">
            YOUR FUTURE BODY<br/>IS <span className="text-primary-container">BUILT TODAY</span>
          </h2>
          <Link to="/membership" className="kinetic-gradient text-on-primary-container font-headline font-black py-6 px-12 text-2xl uppercase tracking-tighter hover:scale-105 hover:shadow-[0_0_40px_rgba(0,230,57,0.3)] transition-all duration-300 cursor-pointer">
            START YOUR JOURNEY
          </Link>
        </div>
      </section>

      {/* Stats Tonal Strip */}
      <div className="w-full bg-surface-container-low py-12 px-8 border-y border-outline-variant/15">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between gap-12 text-center md:text-left">
          <div>
            <p className="font-headline text-5xl font-black text-on-surface">5,000+</p>
            <p className="font-label text-label-md uppercase tracking-widest text-primary">MEMBERS FORGED</p>
          </div>
          <div>
            <p className="font-headline text-5xl font-black text-on-surface">4.9/5</p>
            <p className="font-label text-label-md uppercase tracking-widest text-primary">MEMBER RATING</p>
          </div>
          <div>
            <p className="font-headline text-5xl font-black text-on-surface">100%</p>
            <p className="font-label text-label-md uppercase tracking-widest text-primary">COMMITMENT</p>
          </div>
          <div>
            <p className="font-headline text-5xl font-black text-on-surface">24/7</p>
            <p className="font-label text-label-md uppercase tracking-widest text-primary">ELITE ACCESS</p>
          </div>
        </div>
      </div>
    </>
  );
}
