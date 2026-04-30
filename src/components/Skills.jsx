function Skills() {
  const stack = [
    { nom: 'React.js', categorie: 'Frontend' },
    { nom: 'JavaScript', categorie: 'Frontend' },
    { nom: 'Tailwind CSS', categorie: 'Frontend' },
    { nom: 'HTML & CSS', categorie: 'Frontend' },
   
   
  ]

  const outils = [
    'VS Code', 'Vite', 'Vercel', 'Git & GitHub','Claude Ai','Figma'
  ]

  const enCours = [
    { nom: 'TypeScript' },
    { nom: 'Vibecoding' },
    { nom: 'Design UI' },
   
  ]

  return (
    <section id="Compétences" className="bg-[#0d0d0d] py-24 relative overflow-hidden">

      {/* Cercles décoratifs */}
      <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-[#c9a96e] blur-2xl" />
      <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-[#c9a96e] blur-2xl" />

      {/* Lignes ondulées */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,150 C200,50 400,250 800,150" stroke="#c9a96e" strokeWidth="1" fill="none" />
          <path d="M0,300 C200,200 400,400 800,300" stroke="#c9a96e" strokeWidth="1" fill="none" />
          <path d="M0,450 C200,350 400,550 800,450" stroke="#c9a96e" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* Titre */}
        <div className="mb-16">
          
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            MES<br />
            <span className="text-[#c9a96e]">COMPÉTENCES</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* Stack technique — tags simples */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-bold text-lg tracking-wide uppercase border-b border-[#c9a96e]/20 pb-3">
              Stack Technique
            </h3>
            <div className="flex flex-wrap gap-3">
              {stack.map((item) => (
                <span
                  key={item.nom}
                  className="bg-[#1a1a1a] border border-[#c9a96e]/40 text-gray-300 text-sm px-5 py-2.5 hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors duration-300"
                >
                  {item.nom}
                </span>
              ))}
            </div>

            {/* Outils */}
            <h3 className="text-white font-bold text-lg tracking-wide uppercase border-b border-[#c9a96e]/20 pb-3 mt-4">
              Outils & Autres
            </h3>
            <div className="flex flex-wrap gap-3">
              {outils.map((outil) => (
                <span
                  key={outil}
                  className="bg-[#1a1a1a] border border-[#c9a96e]/20 text-gray-500 text-sm px-5 py-2.5 hover:border-[#c9a96e]/40 hover:text-gray-300 transition-colors duration-300"
                >
                  {outil}
                </span>
              ))}
            </div>
          </div>

          {/* En cours d'apprentissage */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-bold text-lg tracking-wide uppercase border-b border-[#c9a96e]/20 pb-3">
              En cours d'apprentissage
            </h3>

            <div className="flex flex-col gap-4">
              {enCours.map((item) => (
                <div
                  key={item.nom}
                  className="bg-[#1a1a1a] border border-[#c9a96e]/10 px-6 py-4 flex items-center justify-between hover:border-[#c9a96e]/40 transition-colors duration-300"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xl">{item.icone}</span>
                    <span className="text-gray-300 font-medium">{item.nom}</span>
                  </div>
                  <span className="text-[#c9a96e] text-xs tracking-widest uppercase">
                    En cours...
                  </span>
                </div>
              ))}
            </div>

            {/* Formation */}
            <div className="mt-4 bg-[#1a1a1a] p-6 border-l-2 border-[#c9a96e]">
              <p className="text-[#c9a96e] text-xs tracking-widest uppercase mb-2">
                Formation
              </p>
              <p className="text-white font-bold">Licence Professionnelle 2021-2024</p>
              <p className="text-gray-400 text-sm mt-1">
                Systèmes Informatiques et Logiciels
              </p>
              <p className="text-gray-500 text-xs mt-1">UATM GASA-Formation · Benin . Cotonou</p>
              <p className="text-white font-bold"> Apprentissage autodictate </p>
              <p className="text-gray-400 text-sm mt-1">
                Youtubeurs.PIERRE GUIREAU.GRAPHICART.OPEN CLASSROOM
              </p>
               
              
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Skills