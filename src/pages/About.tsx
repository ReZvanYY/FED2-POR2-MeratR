import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const About: React.FC = () => {
  // Ensure the page loads at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-black text-white font-montserrat w-full min-h-screen pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Page Header */}
        <div className="mb-16 md:mb-24 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            About <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-red-400">Me</span>
          </h1>
          <div aria-hidden="true" className="w-16 h-1 bg-red-600 mb-8"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Image */}
          <div className="lg:col-span-5 relative group">
            <div className="aspect-4/5 bg-zinc-900 border border-white/10 relative overflow-hidden">
              <img 
                src="/Portrait.png" 
                alt="Merat - Frontend Developer" 
                className="w-full h-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 opacity-100"></div>
            </div>
            
            {/* Decorative offset border */}
            <div aria-hidden="true" className="absolute -inset-4 border border-white/10 z-[-1] hidden md:block translate-x-6 translate-y-6"></div>
          </div>

          {/* Text & Biography */}
          <div className="lg:col-span-7 space-y-12">
            
            <section aria-labelledby="bio-heading">
              <h2 id="bio-heading" className="text-3xl font-black mb-6">
                Engineering with Discipline
              </h2>
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
                <p>
                  I am a Norway-based Frontend Developer dedicated to building clean, modular, and highly performant web applications. My foundation is built on modern JavaScript frameworks, particularly React and TypeScript, alongside utility-first CSS design.
                </p>
                <p>
                  Development, to me, is about more than just writing syntax—it requires a highly analytical, independent approach to problem-solving. I thrive on diving deep into technical roadblocks, spending the hours necessary to meticulously reverse-engineer and resolve complex issues before delivering a final, polished product.
                </p>
                <p>
                  Whether I am translating an intricate Figma wireframe into pixel-perfect code or managing relational data for a secure backend API, my focus remains on bridging the gap between exceptional design and flawless technical execution.
                </p>
              </div>
            </section>

            <section aria-labelledby="personal-heading">
              <h2 id="personal-heading" className="text-2xl font-bold mb-4 flex items-center gap-4">
                <span aria-hidden="true" className="w-8 h-1 bg-red-600"></span>
                Beyond the Screen
              </h2>
              <p className="text-gray-400 text-base leading-relaxed font-light">
                I believe that the way you do one thing is the way you do everything. The same dedication and consistency I apply to debugging code is mirrored in my daily life. Whether I am maintaining a high-intensity fitness regimen, experimenting with nutritional cooking, or spending quality time with my family, I approach every aspect of life with focus, intention and passion.
              </p>
            </section>

            {/* Call to Action Buttons */}
            <div className="pt-8 flex flex-wrap gap-4 border-t border-white/10">
              <Link 
                to="/projects" 
                className="bg-white text-black font-semibold px-8 py-4 rounded-none hover:bg-red-600 hover:text-white transition-all duration-300 tracking-wider text-sm"
              >
                VIEW MY WORK
              </Link>
              
              <Link 
                to="/contact" 
                className="border border-white/20 text-white font-semibold px-8 py-4 rounded-none hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 tracking-wider text-sm"
              >
                GET IN TOUCH
              </Link>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
};

export default About;