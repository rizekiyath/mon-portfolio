import projet1 from '../assets/projet1.png';
import projet2 from '../assets/projet2.png';
import projet3 from '../assets/projet3.png';
import projet4 from '../assets/projet4.png';

const projets = [
  {
    image:projet1,
    titre: 'Portfolio Personnel',
    description: 'Mon portfolio développé avec React.js et Tailwind CSS. Design moderne dark mode.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    demo: 'https://rkportfolio-eta.vercel.app/',
  },
  { image:projet2,
    titre: 'NFT-Landing Page ',
    description: 'Présentaton des services de la structure NFT.',
    tags: ['Tailwindcss', 'JavaScript', ],
    demo: 'https://nftlandingpage-flax.vercel.app ',
  },
  {
    image:projet3,
    titre: 'MonitoPets-E-commerce de chiots',
    description: 'Un site e-commerce élegant dédiée à adopter de chiots.',
    tags: ['Tailwindcss', 'JavaScript', ],
    demo: 'https://monitosite.vercel.app/',
  },
  {
    image:projet4,
    titre: 'Ballamas-E-commerce de vetements',
    description: 'Un site e-commerce élegant dédiée à la vente des vetements.',
    tags: ['Tailwindcss', 'JavaScript', ],
    demo: ' https://ballama-site.vercel.app/',
   
  },
]

function Projects() {
  return (
    <section id="Projets" className="bg-[#111111] py-24 relative overflow-hidden">

      {/* Cercles décoratifs */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-[#c9a96e] blur-2xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-[#c9a96e] blur-2xl" />

      {/* Lignes ondulées */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,100 C200,0 400,200 800,100" stroke="#c9a96e" strokeWidth="1" fill="none" />
          <path d="M0,300 C200,200 400,400 800,300" stroke="#c9a96e" strokeWidth="1" fill="none" />
          <path d="M0,500 C200,400 400,600 800,500" stroke="#c9a96e" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* Titre */}
        <div className="mb-16">
          <p className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase mb-3">
            Ce que j'ai réalisé
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            MES<br />
            <span className="text-[#c9a96e]">PROJETS</span>
          </h2>
        </div>

        {/* Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projets.map((projet) => (
            <div
              key={projet.id}
              className="bg-[#1a1a1a] border border-[#c9a96e]/10 hover:border-[#c9a96e]/40 transition-all duration-300 p-8 flex flex-col gap-5 group"
            >
               {/* Image du projet */}
              <div className="w-full h-48 overflow-hidden relative">
                <img
                  src={projet.image}
                  alt={projet.titre}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay au hover */}
                <div className="absolute inset-0 bg-[#c9a96e]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div> 
                          

              {/* Titre */}
              <h3 className="text-white text-xl font-bold group-hover:text-[#c9a96e] transition-colors duration-300">
                {projet.titre}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {projet.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {projet.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#c9a96e]/70 border border-[#c9a96e]/20 px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Liens */}
              <div className="flex gap-4 mt-auto pt-4 border-t border-[#c9a96e]/10">
                <a href={projet.demo} className="text-gray-500 hover:text-[#c9a96e] text-sm transition-colors duration-300 flex items-center gap-2"
                > ↗ Voir le projet
                </a>
                    
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects