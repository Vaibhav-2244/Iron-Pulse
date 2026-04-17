import { Link } from 'react-router-dom';

export default function Programs() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1600px] mx-auto">
      {/* Section Header */}
      <header className="mb-16 md:mb-24 flex flex-col items-start gap-2">
        <span className="font-label font-bold text-primary tracking-[0.2em] uppercase text-xs">The Kinetic Monolith</span>
        <h1 className="font-headline font-black text-6xl md:text-9xl tracking-tighter leading-none uppercase">
            ELITE<br/><span className="text-primary-container">PROGRAMS</span>
        </h1>
      </header>
      
      {/* Programs Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[900px]">
        {/* Strength Training (Featured Large) */}
        <div className="md:col-span-8 md:row-span-2 group relative overflow-hidden bg-surface-container-low min-h-[400px]">
          <img 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.2,0,0,1)] scale-105 group-hover:scale-100" 
            alt="Intense close-up of a muscular athlete lifting heavy iron plates in a moody industrial gym with high contrast shadows and red rim lighting" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSjl5L-hoFr3BUN8iS48OIRkx2AQvrLMjcSuoUaejZZ2ZIG7tWJLCC1OsSc3afhrAf5W1_CeBLlajEHs644CF87cj2eWyVXwXMm2bTQWRUJ2Xt_t6tvTbuwVQMj0vN-2z61ybG1dFWCoRFELdUkVjPO_7_s8m6U49jBa92brI-DatycNozjwmG4wsryAAWCOwURibnEfn5Yi3A-PiIEh5p5xandXjgF0CVSDzeJ-uQmrgn62Pz_U0B5LB_77_XOFISqxFogSxee4gT"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
            <p className="font-label text-tertiary-fixed-dim font-bold tracking-widest text-xs uppercase mb-2">Power & Mass</p>
            <h3 className="font-headline font-black text-4xl md:text-6xl text-white uppercase tracking-tighter">Strength Training</h3>
          </div>
        </div>
        
        {/* Fat Loss */}
        <div className="md:col-span-4 group relative overflow-hidden bg-surface-container-low min-h-[300px]">
          <img 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
            alt="Athlete sprinting" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrKIIh3w546OQmrgudCwBEtEtV8ZkOR2EGZmmWHi8CzSZ4Kc8eeZUBnWHnRbJ66NJhKuk7eValhZA-b_XqwJTBELdJ-8ddWdvSjAQ1yYUjLy3ebcV7nbeVOmGO5_FpiJ9oqZRormin5M-aW0k5shQrhjST76okL2nmCV5NSSlyJzFZ4vUPYIVDXkjuShpHLugKxI3DNLq_UutIEDuTh88XK7mGfuKMBc3a1vQQ5g3hcofLb4dHbMwrIbbiF_p4w1U14Z5wMh3MkazI"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <p className="font-label text-primary font-bold tracking-widest text-xs uppercase mb-2">Metabolic Fire</p>
            <h3 className="font-headline font-black text-3xl text-white uppercase tracking-tighter">Fat Loss</h3>
          </div>
        </div>
        
        {/* CrossFit */}
        <div className="md:col-span-4 group relative overflow-hidden bg-surface-container-low min-h-[300px]">
          <img 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
            alt="Crossfit rope slam" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFuRbhHVsiZGNQ-64h82aJha9G9blBkQNUHOVKToJwe-ICHYPyvGTHgrM26ccWQqSTRZRirfxRB-SNVhLdibURWQW5tdaKz5ZNj5kYc3NAlM9XOn6rhjPtU5CdkDXzCMgAiX4dQaipObAWuIEn24Zx_zqbDm5C97LeTbBw-ub2e_tCBxuhA5DanTBAozI-UTYLDD4nUxIT4ritizlOsT33BkvrS9OzLxkCxIJ4FKpGDnd6BUvlP4E8lIji5aMEkTWvVdOjFdqicDCc"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <p className="font-label text-primary-container font-bold tracking-widest text-xs uppercase mb-2">High Intensity</p>
            <h3 className="font-headline font-black text-3xl text-white uppercase tracking-tighter">CrossFit</h3>
          </div>
        </div>
        
        {/* Functional Training */}
        <div className="md:col-span-6 group relative overflow-hidden bg-surface-container-low min-h-[350px]">
          <img 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
            alt="Kettlebell functional training" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq6NZzHGCRwhbhCzarYffKecv7h_VBAcILfO45qaKZsAuGNAgY6LhclPoZJXeWeVhTAJl279KqhZnDD4o22fJlcWOB3J62gQD_Jnv0TM2AlK_pLD7Q5yWuMSo7EoKYJHsAgyzdmGPDTfnR74_Xdeyp1SFWp45rGlqhO3Yq46Ctc7ABa94DtJ3twGN0z3aryOxif5g3HAMoBnwCUWcnxuhR82vw7hsC6zcchblNc_kWxBbxSkE0oJ2BubBc19unUFb1B5eCAqx5jz0S"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <p className="font-label text-secondary font-bold tracking-widest text-xs uppercase mb-2">Bio-Mechanics</p>
            <h3 className="font-headline font-black text-3xl md:text-4xl text-white uppercase tracking-tighter">Functional Training</h3>
          </div>
        </div>
        
        {/* Yoga & Recovery */}
        <div className="md:col-span-6 group relative overflow-hidden bg-surface-container-low min-h-[350px]">
          <img 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
            alt="Yoga and recovery" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuGFgzc2V7JFuqw901ksOWi-5mTKkiKwc4L-P9giLBZveHdWheC8S8jipgMXVZuIe-BGRWlCoOXo53q6TjmfBwsYLEJ_UaPxfvnQMKcCK3PauEsZA1ZLMp3ZjsauDtppiPDWMcge_RDTxJYy8tdHKfxIiuiYYLMkfjG_wVodmCNaGbF4aBWD0j3k9OFJq3WMNozTCR-lBjoY7kIW_MLYIlLPkHIlzZ7tuMzdvItSMO6zVObpzVw1gMIr5kfJnCmvwJxFRtCYLMTs1x"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <p className="font-label text-tertiary-fixed-dim font-bold tracking-widest text-xs uppercase mb-2">Elasticity & Flow</p>
            <h3 className="font-headline font-black text-3xl md:text-4xl text-white uppercase tracking-tighter">Yoga & Recovery</h3>
          </div>
        </div>
      </div>
      
      {/* Bottom CTA */}
      <div className="mt-24 flex flex-col items-center justify-center text-center gap-8">
        <p className="font-body text-secondary-fixed max-w-xl text-lg opacity-80">
            Experience the raw power of the kinetic monolith. Our elite coaching staff is ready to architect your evolution.
        </p>
        <a href="https://wa.me/917037153711?text=Hello%2C%20I%20would%20like%20to%20consult%20a%20coach." target="_blank" rel="noopener noreferrer" className="kinetic-gradient text-on-primary-container font-headline font-black text-xl md:text-2xl py-6 px-16 uppercase tracking-tighter ease-[cubic-bezier(0.2,0,0,1)] transition-all active:scale-95 hover:shadow-[0_0_40px_rgba(230,0,0,0.4)]">
            CONSULT A COACH
        </a>
      </div>
    </div>
  );
}
