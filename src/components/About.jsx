import picture from '../assets/picture.png';
import AnimatedCounter from './AnimatedCounter'
function About() {
  return (
    <section id="À propos" className="bg-[#111111] py-24 relative overflow-hidden">

      {/* Cercles décoratifs */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[#c9a96e] blur-2xl" />
      <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-[#c9a96e] blur-2xl" />

      {/* Lignes ondulées */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,100 C200,0 400,200 800,100" stroke="#c9a96e" strokeWidth="1" fill="none" />
          <path d="M0,250 C200,150 400,350 800,250" stroke="#c9a96e" strokeWidth="1" fill="none" />
          <path d="M0,400 C200,300 400,500 800,400" stroke="#c9a96e" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Photo gauche */}
        <div className="flex justify-center md:justify-start relative">

          {/* Hexagone doré derrière */}
          <div
            className="absolute w-64 h-72 md:w-72 md:h-80 bg-[#c9a96e]/30 -translate-x-3 translate-y-3"
            style={{
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
            }}
          />

          {/* Photo hexagonale */}
          <div
            className="relative w-64 h-72 md:w-72 md:h-80 overflow-hidden grayscale"
            style={{
              clipPath: 'polygon(50% -25%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
            }}
          >
            <img
              src={picture}
                        alt="Rizekiyath — RK Dev"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bordure hexagonale dorée */}
          <div
            className="absolute w-64 h-72 md:w-72 md:h-80 border-2 border-[#c9a96e]"
            style={{
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
            }}
          />

        

        </div>

       

        {/* Texte droite */}
        <div className="flex flex-col gap-6">
          <p className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase">
            Qui suis-je ?
          </p>

          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            À PROPOS<br />
            <span className="text-[#c9a96e]">DE MOI</span>
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Je suis <span className="text-white font-semibold">Rizekiyath GANGBO</span>,
            développeure frontend basée à Cotonou, Bénin.
            Passionnée par la création d'interfaces web modernes et intuitives,
            je transforme des idées en expériences numériques élégantes.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Titulaire d'une Licence Professionnelle en Systèmes Informatiques
            et Logiciels, je combine rigueur technique et sens du design
            pour livrer des projets de qualité.
          </p>
            <p className="text-gray-400 leading-relaxed">Je suis toujours à la recherche de nouveaux 
            défis et d'opportunités  pour collaborer et évoluer à travers des projets.</p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-4 border-t border-[#c9a96e]/20 pt-6">
                {[
                    { valeur: 2, suffixe: '+', label: "Ans d'expérience" },
                    { valeur: 10, suffixe: '+', label: 'Projets réalisés' },
                    { valeur: 100, suffixe: '%', label: 'Clients satisfaits' },
                ].map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1">
                    <AnimatedCounter
                        valeurCible={stat.valeur}
                        suffixe={stat.suffixe}
                    />
                    <span className="text-gray-500 text-xs">{stat.label}</span>
                    </div>
                ))}
            </div>

        </div>
      </div>
    </section>
  )
}
export default About