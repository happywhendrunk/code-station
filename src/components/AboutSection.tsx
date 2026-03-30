export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            About Code Station
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              Code Station is a forward-thinking IT company based in the heart
              of Kathmandu, Nepal. We are driven by a passion for technology and
              a commitment to delivering exceptional digital solutions that
              empower businesses to thrive in the modern world.
            </p>
            <p>
              From custom software engineering to comprehensive digital
              strategies, our team combines technical expertise with creative
              problem-solving. We pride ourselves on building products that are
              not just functional, but intuitive, scalable, and impactful.
            </p>
          </div>
          <div className="relative aspect-square md:aspect-auto md:h-full min-h-[300px] rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 shadow-sm flex items-center justify-center p-8 group hover:shadow-xl transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30 group-hover:scale-105 transition-transform duration-700"></div>
            <div className="relative z-10 text-center">
              <span className="block text-6xl font-black text-slate-800 mb-2 drop-shadow-sm">
                4+
              </span>
              <span className="text-xl font-medium text-slate-700">
                Years of Collective Experience
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
