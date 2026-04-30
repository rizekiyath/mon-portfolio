import picture from '../assets/picture.png';

function Hero() {
  return (
    <section
      id="Accueil"
      className="min-h-screen bg-[#0d0d0d] flex items-center pt-20 overflow-hidden relative"
    >

      {/* Cercle décoratif haut gauche */}
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[#c9a96e] blur-3xl" />

      {/* Cercle décoratif bas droite */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#c9a96e] blur-3xl" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Colonne texte */}
          <div className="flex flex-col gap-6 order-2 md:order-1">

            {/* Badge */}
            <span className="text-[#c9a96e] text-sm tracking-[0.3em] uppercase font-medium">
              Développeuse Frontend
            </span>

            {/* Titre principal */}
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
              Hello,<br />
              Je suis <span className="text-[#c9a96e]">Rizekiyath</span>
            </h1>

            {/* Sous-titre */}
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              Développeuse front-end spécialisée en React JS, 
              je crée des interfaces modernes et performantes avec une attention particulière portée à l’expérience utilisateur.
            </p>

            {/* Boutons CTA */}
            <div className="flex flex-wrap gap-4 mt-2">
              <a
                href="#Projets"
                className="bg-[#c9a96e] text-black font-bold px-8 py-3 hover:bg-[#e8c88a] transition-colors duration-300"
              >
                Voir mes projets
              </a>
              <a
                href="#Contact"
                className="border border-[#c9a96e] text-[#c9a96e] font-bold px-8 py-3 hover:bg-[#c9a96e]/10 transition-colors duration-300"
              >
                Me contacter
              </a>
            </div>

          </div>

          {/* Colonne photo */}
          <div className="flex justify-center order-1 md:order-2">
            {/* Hexagone doré derrière — légèrement décalé */}
            <div
              className="absolute w-64 h-72 md:w-80 md:h-96 bg-[#c9a96e]/30 translate-x-3 translate-y-3"
              style={{
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
              }}
            />

            {/* Photo hexagonale */}
            <div
              className="relative w-64 h-72 md:w-80 md:h-96 overflow-hidden grayscale"
              style={{
                clipPath: 'polygon(50% -25%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
              }}
            >
              <img
                src={picture}
                alt="Rizekiyath"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bordure hexagonale dorée */}
          <div
            className="absolute w-64 h-72 md:w-80 md:h-96 border-2 border-[#c9a96e]"
            style={{
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
            }}
          />

            
          </div>

        </div>
      </div>

    </section>
  )
}

export default Hero