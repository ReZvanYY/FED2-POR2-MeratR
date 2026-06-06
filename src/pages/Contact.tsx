import React, { useEffect } from "react";

const Contact: React.FC = () => {
  // Ensure the page loads at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-black text-white font-montserrat w-full min-h-[calc(100vh-73px)] flex flex-col justify-center py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Page Header */}
        <div className="mb-20 animate-fade-in text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Get in <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-red-400">Touch</span>
          </h1>
          <div aria-hidden="true" className="w-16 h-1 bg-red-600 mb-8 mx-auto md:mx-0"></div>
          <p className="text-gray-400 text-xl font-light leading-relaxed max-w-2xl mx-auto md:mx-0">
            I am currently open to new opportunities, collaborations, and technical challenges. Whether you have a project in mind, need a frontend architecture consultation, or just want to say hi, feel free to reach out. I'll get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Details Grid */}
        <address className="not-italic grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-white/10 pt-16">
          
          {/* Personal Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-3">Name</h2>
              <p className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                Merat Rezvany Hesary
              </p>
            </div>
            
            <div>
              <h2 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-3">Based In</h2>
              <p className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                Enebakk, Norway
              </p>
            </div>
          </div>

          {/* Clickable Links */}
          <div className="space-y-12">
            <div>
              <h2 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-3">Email</h2>
              <a 
                href="mailto:Merat_agha@hotmail.com" 
                className="text-2xl md:text-3xl font-bold tracking-tight text-white hover:text-red-500 transition-colors duration-300 inline-block break-all"
                aria-label="Send an email to Merat_agha@hotmail.com"
              >
                Merat_agha@hotmail.com
              </a>
            </div>

            <div>
              <h2 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-3">Phone</h2>
              <a 
                href="tel:+4799372114" 
                className="text-2xl md:text-3xl font-bold tracking-tight text-white hover:text-red-500 transition-colors duration-300 inline-block"
                aria-label="Call (+47) 993 72 114"
              >
                (+47) 993 72 114
              </a>
            </div>
          </div>

        </address>

      </div>
    </main>
  );
};

export default Contact;