import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { FaGithub } from 'react-icons/fa';
import { FaFacebook } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa';
import { FaMapMarkedAlt } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa';



const SERVICE_ID = 'service_hf1ybq8'
const TEMPLATE_ID = 'template_1toggt8'
const PUBLIC_KEY = 'hDzG_1beNvbupNMwm'

function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: '',
  })
  const [statut, setStatut] = useState(null) // null | 'envoi' | 'succes' | 'erreur'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatut('envoi')

    emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        nom: formData.nom,
        email: formData.email,
        message: formData.message,
      },
      PUBLIC_KEY
    )
    .then(() => {
      setStatut('succes')
      setFormData({ nom: '', email: '', message: '' })
    })
    .catch(() => {
      setStatut('erreur')
    })
  }

  return (
    <section id="Contact" className="bg-[#0d0d0d] py-24 relative overflow-hidden">

      {/* Cercles décoratifs */}
      <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-[#c9a96e]/10 blur-2xl" />
      <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-[#c9a96e]/10 blur-2xl" />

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
                            Travaillons ensemble
                </p>
                <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                    ME<br />
                    <span className="text-[#c9a96e]">CONTACTER</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

                        {/* Infos gauche */}
                        <div className="flex flex-col gap-8">
                            <p className="text-gray-400 leading-relaxed">
                            Tu as un projet en tête ? Tu cherches une développeuse frontend
                            pour ton équipe ? N'hésite pas à me contacter.
                            </p>

                            {/* Coordonnées */}
                            <div className="flex flex-col gap-6">
                            {[
                                { icone:<FaMapMarkedAlt size={24} /> , label: 'Localisation', valeur: 'Cotonou, Bénin' },
                                { icone: <FaEnvelope size={24} />, label: 'Email', valeur: 'abebigangbo@gmail.com' },
                            ].map((info) => (
                                <div key={info.label} className="flex items-center gap-4">
                                <span className="text-[#c9a96e]">{info.icone}</span>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase tracking-widest">
                                    {info.label}
                                    </p>
                                    <p className="text-white font-medium">{info.valeur}</p>
                                </div>
                                </div>
                            ))}
                            </div>

                            {/* Réseaux sociaux */}
                            <div className='flex gap-4 pt-4 border-t border-[#c9a96e]'> 
                                {[
                                { icone: <FaGithub size={20} />, lien: 'https://github.com/rizekiyath' },
                                { icone: <FaFacebook size={20} />, lien: 'https://www.facebook.com/rizekiyath.gangbo' },
                                { icone: <FaLinkedin size={20} />, lien: 'https://bj.linkedin.com/in/rizekiyath-gangbo-688893267' },
                                ].map((reseau, index) => (
                                <a
                                    key={index}
                                    href={reseau.lien}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="border border-[#c9a96e]/30 text-[#c9a96e] p-3 hover:bg-[#c9a96e]/10 transition-colors duration-300"
                                >
                                    {reseau.icone}
                                </a>
                                ))}
                            </div>
                        </div>
                        
                        {/* formulaire*/}
                        <div className="bg-[#1a1a1a] border border-[#c9a96e]/10 p-8 flex flex-col gap-6">

                            {/* Messages de statut */}
                            {statut === 'succes' && (
                            <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-sm px-4 py-3">
                                ✅ Message envoyé ! Je te répondrai bientôt.
                            </div>
                            )}
                            {statut === 'erreur' && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3">
                                ❌ Une erreur est survenue. Réessaie plus tard.
                            </div>
                            )}

                            {/* Champ nom */}
                            <div className="flex flex-col gap-2">
                            <label className="text-gray-400 text-sm tracking-wide">Nom complet</label>
                            <input
                                type="text"
                                name="nom"
                                value={formData.nom}
                                onChange={handleChange}
                                placeholder="Ton nom"
                                className="bg-[#0d0d0d] border border-[#c9a96e]/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors duration-300 placeholder:text-gray-600"
                            />
                            </div>

                            {/* Champ email */}
                            <div className="flex flex-col gap-2">
                            <label className="text-gray-400 text-sm tracking-wide">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="ton@email.com"
                                className="bg-[#0d0d0d] border border-[#c9a96e]/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors duration-300 placeholder:text-gray-600"
                            />
                            </div>

                            {/* Champ message */}
                            <div className="flex flex-col gap-2">
                            <label className="text-gray-400 text-sm tracking-wide">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Décris ton projet ou ta demande..."
                                rows={5}
                                className="bg-[#0d0d0d] border border-[#c9a96e]/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors duration-300 placeholder:text-gray-600 resize-none"
                            />
                            </div>

                            {/* Bouton envoyer */}
                            <button
                            onClick={handleSubmit}
                            disabled={statut === 'envoi'}
                            className="bg-[#c9a96e] text-[#0d0d0d] font-bold py-4 tracking-wide hover:bg-[#e8c88a] transition-colors duration-300 w-full disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                            {statut === 'envoi' ? 'Envoi en cours...' : 'Envoyer le message →'}
                            </button>

                        </div>
                        
            </div>

    </div>
        

           
    </section>
  )
}

export default Contact