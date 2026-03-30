import Image from "next/image";

const teamMembers = [
  {
    name: "Sujan Bhattarai",
    role: "CEO and Founder",
    image: "/images/sujan_bhattarai.jpeg",
  },
  {
    name: "Pratham Sapkota",
    role: "CTO and Backend Developer",
    image: "/images/pratham_sapkota.jpg",
  },
  {
    name: "Mausham Thapa",
    role: "Frontend Developer",
    image: "/images/mausham_thapa.jpeg",
  },
  {
    name: "Ramesh Acharya",
    role: "Human Resource & Marketing",
    image: "/images/ramesh_acharya.jpeg",
  },
  {
    name: "Purushottam Khakurel",
    role: "DevOps & Cyber Security",
    image: "/images/purushottam_khakurel.jpeg",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            The Minds Behind Code Station
          </h2>
          <p className="text-lg text-slate-600">
            Our diverse team of experts brings together years of experience in
            engineering, design, and strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-6 bg-primary/10">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Fallback pattern if image is missing. Note: This relies on next/image having the alt-text feature visually shown if not loaded, but typically image might throw an error. We assume images exist. */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-dark font-medium text-sm px-3 py-1 bg-primary/10 inline-block rounded-full">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
