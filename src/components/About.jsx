export default function About() {
  const trustReasons = [
    {
      title: "Independent Perspective",
      description:
        "Unafraid to question dominant narratives and explore controversial topics openly.",
    },
    {
      title: "Bitcoin & Financial Sovereignty",
      description:
        "Advocating for decentralization, self-custody, and economic independence.",
    },
    {
      title: "Direct & Unfiltered Dialogue",
      description:
        "Long-form interviews that prioritize depth over headlines.",
    },
  ];

  return (
    <section
      className="bg-white px-6 md:px-20 py-24 scroll-mt-28"
      id="about"
    >
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start max-w-7xl mx-auto">
        
        {/* LEFT — ABOUT TEXT */}
        <div>
          <p className="text-emerald-600 font-medium mb-2">
            Who I Am
          </p>

          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            About Me{" "}
            <span className="text-slate-400 text-lg">(she/her)</span>
          </h2>

          <p className="text-slate-600 leading-7 md:leading-relaxed mb-6 text-left md:text-justify">
            Hi, I’m{" "}
            <span className="font-medium text-slate-800">
              Layah Heilpern
            </span>
            a journalist, political commentator, and Bitcoin advocate focused on individual liberty, free speech, and financial sovereignty. My work centers around open dialogue and challenging mainstream narratives. Through interviews, podcasts, and commentary, I explore politics, culture, economics, and digital assets with a strong emphasis on personal responsibility and decentralization
          </p>

          <p className="text-slate-600 leading-7 md:leading-relaxed mb-6 text-left md:text-justify">
            Bitcoin, for me, isn’t just technology it represents autonomy, ownership, and freedom in an increasingly centralized world. Beyond media, I collaborate with brands, speak at global conferences, and create content that reaches millions across platforms.
          </p>

          <p className="text-slate-600 leading-7 md:leading-relaxed text-left md:text-justify">
            Beyond media and Bitcoin, my work is rooted in empowering individuals to think critically, question authority, and take ownership of their future. I’m committed to fostering conversations that challenge centralized systems and encourage self-reliance, innovation, and long-term vision in an ever-evolving world.
          </p>
        </div>

        {/* RIGHT — WHY CLIENTS TRUST ME */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            Why People Follow My Work
          </h3>

          <p className="text-slate-600 mb-8">
            Built on independence, conviction, and fearless conversation.
          </p>

          <div className="grid gap-6">
            {trustReasons.map((item, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100
                shadow-sm hover:shadow-md hover:-translate-y-1
                transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <span className="w-2 h-2 mt-2 rounded-full bg-emerald-500" />

                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
