const services = [
  {
    title: "Web Development",
    description: "We build fast, responsive, and scalable web applications tailored to your business needs using cutting-edge technologies.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    title: "Search Engine Optimization (SEO)",
    description: "Enhance your online visibility and drive organic traffic to your website with our data-driven SEO strategies.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  {
    title: "Digital Marketing",
    description: "Engage your audience and grow your brand through targeted social media campaigns, content marketing, and paid advertising.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014-8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 00-1.014-5.395m0 0l-.657-.38c-.552-.319-1.26-.117-1.527.461a20.845 20.845 0 00-1.44 4.282m3.102.069a18.03 18.03 0 00-.59 4.59c0 1.586.205 3.124.59 4.59m0-9.18a23.848 23.848 0 008.835-2.535m0 0A23.74 23.74 0 0118.795 21m.38-1.125a23.91 23.91 0 001.014-5.395m-1.014 8.855c-.118-.38-.245-.754-.38-1.125m.38 1.125a23.91 23.91 0 01-1.014-5.395" />
      </svg>
    ),
    color: "text-purple-600",
    bg: "bg-purple-50"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">What We Do</h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600">
            We offer a comprehensive suite of digital services designed to elevate your brand and drive measurable growth.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className={`w-14 h-14 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
