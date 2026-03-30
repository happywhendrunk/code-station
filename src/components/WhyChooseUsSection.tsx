const reasons = [
  {
    title: "4+ Years of Experience",
    description: "Proven track record in delivering high-quality tech solutions."
  },
  {
    title: "50+ Happy Clients",
    description: "Serving both local and international businesses with excellence."
  },
  {
    title: "Dedicated Expert Team",
    description: "Our diverse team of specialists brings unparalleled technical expertise."
  },
  {
    title: "Affordable & Scalable Solutions",
    description: "Flexible, cost-effective architectures that grow alongside your business."
  },
  {
    title: "On-time Delivery",
    description: "We value your time, ensuring project milestones are met consistently."
  }
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-16 items-center max-w-6xl mx-auto">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Why Choose Us?</h2>
            <div className="w-24 h-1 bg-primary mb-8 rounded-full"></div>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We partner with you to achieve your business goals. Here is why Code Station is the right choice for your next project.
            </p>
            
            <div className="space-y-6">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-lg">{reason.title}</h4>
                    <p className="text-slate-600 mt-1">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:w-1/2 w-full relative">
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 shadow-lg p-8 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/20"></div>
              
              <div className="relative z-10 grid grid-cols-2 gap-4 w-full h-full">
                <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col justify-center items-center text-center">
                  <span className="text-4xl font-black text-slate-800 mb-2">4+</span>
                  <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Years Exp</span>
                </div>
                <div className="bg-primary/20 rounded-2xl shadow-sm p-6 flex flex-col justify-center items-center text-center transform translate-y-8">
                  <span className="text-4xl font-black text-slate-800 mb-2">50+</span>
                  <span className="text-sm font-medium text-primary-dark uppercase tracking-wide">Clients</span>
                </div>
                <div className="bg-secondary/20 rounded-2xl shadow-sm p-6 flex flex-col justify-center items-center text-center transform -translate-y-8">
                  <span className="text-4xl font-black text-slate-800 mb-2">100%</span>
                  <span className="text-sm font-medium text-blue-800 uppercase tracking-wide">Dedicated</span>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col justify-center items-center text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-slate-800 mb-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                  <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Top Rated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
