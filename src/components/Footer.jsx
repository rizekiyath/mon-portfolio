import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
 

function Footer() {
  const annee = new Date().getFullYear()

  const liens = ['Accueil', 'À propos', 'Compétences', 'Projets', 'Contact']
  const reseaux = [
    { icone: <FaGithub size={20} />, lien: 'https://github.com/rizekiyath' },
    { icone: <FaLinkedin size={20} />, lien: 'https://www.linkedin.com/in/rizekiyath-gangbo-688893267' },
    { icone: <FaFacebook size={20} />, lien: 'https://www.facebook.com/rizekiyath.gangbo' },
  ]


 

  return (
    <footer className="bg-[#111111] relative overflow-hidden">

      {/* Ligne dorée en haut */}
      <div className="absolute top-0 left-0 w-full .h-[1px] .bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />

      {/* Partie principale — prend toute la largeur */}
      <div className="container mx-auto px-6 py-12 border-b border-[#c9a96e]/20">
        
        {/* Flex col sur mobile, flex row sur desktop */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">

          {/* Logo — CACHÉ sur mobile */}
          <span className="hidden md:block text-[#c9a96e] text-3xl font-black tracking-widest .flex-shrink-0">
            RK<span className="text-white">Dev</span>
          </span>

          {/* Liens de navigation — au centre sur desktop */}
          <ul className="flex flex-wrap justify-center md:justify-center gap-4 md:gap-6">
            {liens.map((lien) => (
              <li key={lien}>
                <a
                  href={`#${lien}`}
                  className="text-gray-500 hover:text-[#c9a96e] text-sm tracking-wide transition-colors duration-300"
                >
                  {lien}
                </a>
              </li>
            ))}
          </ul>

          {/* Réseaux sociaux — à droite sur desktop */}
          <div className="flex gap-4 flex-wrap justify-center md:justify-end .flex-shrink-0">
            {reseaux.map((reseau) => (
              <a
                key={reseau.label}
                href={reseau.lien}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={reseau.label}
                className="border border-[#c9a96e]/30 text-[#c9a96e] p-3 hover:bg-[#c9a96e]/10 hover:border-[#c9a96e] transition-all duration-300"
              >
                {reseau.icone}
              </a>
            ))}
          </div>

        </div>
      </div>

      {/* Copyright — en bas */}
      <div className="container mx-auto px-6 py-6 flex justify-center">
        <p className="text-gray-600 text-sm text-center">
          © {annee} <span className="text-[#c9a96e]">RK Dev</span> — Tous droits réservés
        </p>
      </div>

    </footer>
  )
}

export default Footer
