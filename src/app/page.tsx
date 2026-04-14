'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image"; 
import { saveLeadAction } from "./actions";

// Iconos para beneficios
const MapIcon = () => <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m6 13l5.447-2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 13V7m6 13V7" /></svg>;
const BoatIcon = () => <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const StarIcon = () => <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;

// Iconos para sección de contacto
const MailIcon = () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const PhoneIcon = () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
const LinkedinIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>;
const GithubIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>;

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await saveLeadAction(formData);

    if (result.error) {
      alert(result.error);
    } else if (result.success) {
      alert("¡Suscrito con éxito! Pronto recibirás noticias nuestras.");
      (e.target as HTMLFormElement).reset(); 
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. SECCIÓN HERO: Captura de Atención */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <Image 
          src="/images/playa-pc.jpg" 
          alt="Playa paradisíaca en Punta Cana"
          layout="fill"
          objectFit="cover"
          quality={90}
          className="z-0 opacity-80"
          priority 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/20 z-10" />
        
        <div className="relative z-20 max-w-5xl text-center px-6 space-y-8">
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Descubre Punta Cana <span className="text-teal-300">como Nunca Antes</span>
          </h1>
          <p className="text-2xl text-slate-100 max-w-3xl mx-auto">
            Únete a nuestra lista de espera exclusiva y accede a reservas privadas para las excursiones boutique más inmersivas del Caribe, antes que nadie.
          </p>
          
          <form onSubmit={handleSubmit} className="flex w-full max-w-lg mx-auto items-center space-x-3 mt-12 bg-white/10 p-3 rounded-full border border-white/20 backdrop-blur-sm relative">
            <input 
              type="text" 
              name="telefono_secundario" 
              className="hidden" 
              tabIndex={-1}     
              autoComplete="off"
            />
            <Input 
              type="email" 
              name="email"
              placeholder="tu@correo.com" 
              required 
              disabled={loading}
              className="h-14 px-6 text-lg bg-transparent border-none text-white placeholder:text-slate-300 focus:ring-0 rounded-full"
            />
            <Button type="submit" disabled={loading} className="h-14 px-10 text-lg rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold">
              {loading ? "Guardando..." : "Quiero Acceso Exclusivo"}
            </Button>
          </form>
        </div>
      </section>

      {/* 2. BENEFICIOS Y CARACTERÍSTICAS */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-sm font-semibold text-teal-600 uppercase tracking-widest">Lo Que Nos Hace Únicos</h2>
            <p className="text-5xl font-extrabold tracking-tight text-slate-900">Más Que una Excursión, una Inmersión</p>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">Olvídate de los autobuses llenos y las paradas genéricas. Diseñamos experiencias para aquellos que buscan autenticidad y conexión.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-6 flex flex-col items-center text-center">
              <div className="bg-teal-100 p-5 rounded-full text-teal-600">
                <MapIcon />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Rutas Exclusivas y Privadas</h3>
              <p className="text-slate-600">Nuestros guías locales te llevarán a rincones ocultos y playas vírgenes lejos de las multitudes turísticas.</p>
            </div>
            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-6 flex flex-col items-center text-center">
              <div className="bg-teal-100 p-5 rounded-full text-teal-600">
                <BoatIcon />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Flota Boutique de Alta Calidad</h3>
              <p className="text-slate-600">Navega en embarcaciones de diseño, cómodas y sostenibles, equipadas con todo lo necesario para tu disfrute.</p>
            </div>
            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 space-y-6 flex flex-col items-center text-center">
              <div className="bg-teal-100 p-5 rounded-full text-teal-600">
                <StarIcon />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Atención Personalizada</h3>
              <p className="text-slate-600">Grupos reducidos para garantizar un servicio excepcional y adaptarnos a tus ritmos y preferencias.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRUEBA SOCIAL: Testimonios */}
      <section id="testimonials" className="py-24 px-6 bg-slate-100">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-sm font-semibold text-teal-600 uppercase tracking-widest">Lo Que Dicen Nuestros Viajeros</h2>
            <p className="text-5xl font-extrabold tracking-tight text-slate-900 mt-4">Experiencias Inolvidables</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm flex flex-col space-y-6">
              <div className="flex items-center space-x-1 text-yellow-400">
                <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon />
              </div>
              <p className="text-xl text-slate-800 font-medium leading-relaxed flex-grow">"Una experiencia increíble. El guía conocía historias fascinantes y nos llevó a playas que parecían un sueño. ¡Totalmente recomendable!"</p>
              <div className="flex items-center space-x-4 pt-4 border-t border-slate-100">
                <div className="w-14 h-14 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500 text-2xl">M</div> 
                <div>
                  <p className="font-bold text-slate-900 text-lg">María G.</p>
                  <p className="text-slate-600">Viajera en Pareja - Barcelona</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm flex flex-col space-y-6">
              <div className="flex items-center space-x-1 text-yellow-400">
                <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon /> <StarIcon />
              </div>
              <p className="text-xl text-slate-800 font-medium leading-relaxed flex-grow">"El barco era precioso y la atención del personal fue impecable. Nadamos en aguas cristalinas y probamos comida deliciosa. ¡Un día perfecto!"</p>
              <div className="flex items-center space-x-4 pt-4 border-t border-slate-100">
                <div className="w-14 h-14 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500 text-2xl">J</div> 
                <div>
                  <p className="font-bold text-slate-900 text-lg">Juan P.</p>
                  <p className="text-slate-600">Viajero Aventurero - Miami</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LA OFERTA Y EL LLAMADO A LA ACCIÓN (CTA) FINAL */}
      <section id="booking" className="py-24 px-6 bg-teal-900 text-white relative overflow-hidden">
        <Image 
          src="/images/punta-cana.jpg" 
          alt="Excursión en barco boutique"
          layout="fill"
          objectFit="cover"
          quality={90}
          className="z-0 opacity-40"
        />
        
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-teal-300 uppercase tracking-widest">¿Estás Listo para la Aventura?</h2>
            <p className="text-6xl font-extrabold tracking-tight">Sé el Primero en Vivirlo</p>
            <p className="text-2xl text-slate-100">Únete a nuestra lista de espera exclusiva y obtén un 15% de descuento en tu primera reserva boutique en Punta Cana. Plazas limitadas.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="flex w-full max-w-lg mx-auto items-center space-x-3 mt-12 bg-white/10 p-3 rounded-full border border-white/20 backdrop-blur-sm relative">
            <input 
              type="text" 
              name="telefono_secundario" 
              className="hidden" 
              tabIndex={-1}     
              autoComplete="off"
            />
            <Input 
              type="email" 
              name="email"
              placeholder="tu@correo.com" 
              required 
              disabled={loading}
              className="h-14 px-6 text-lg bg-transparent border-none text-white placeholder:text-slate-300 focus:ring-0 rounded-full"
            />
            <Button type="submit" disabled={loading} className="h-14 px-10 text-lg rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold">
              {loading ? "Guardando..." : "Quiero Mi Descuento"}
            </Button>
          </form>
        </div>
      </section>

      {/* 5. SECCIÓN DE CONTACTO */}
      <section id="contacto" className="py-20 px-6 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">¿Tienes dudas o peticiones especiales?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Estamos disponibles para ayudarte a planificar tu experiencia ideal. Escríbenos directamente y nos pondremos en contacto contigo a la mayor brevedad.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-8 mt-8">
            <a href="mailto:pablolgr.dev@gmail.com" className="flex items-center space-x-2 text-slate-600 hover:text-teal-600 transition font-medium">
              <MailIcon /> <span>pablolgr.dev@gmail.com</span>
            </a>
            <a href="https://wa.me/18093830621" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-slate-600 hover:text-teal-600 transition font-medium">
              <PhoneIcon /> <span>+1 809-383-0621</span>
            </a>
            <a href="https://linkedin.com/in/pablogrdev" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-slate-600 hover:text-teal-600 transition font-medium">
              <LinkedinIcon /> <span>LinkedIn</span>
            </a>
            <a href="https://github.com/PabloLGR-Dev" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-slate-600 hover:text-teal-600 transition font-medium">
              <GithubIcon /> <span>GitHub</span>
            </a>
          </div>

          <div className="pt-6">
             <a href="mailto:pablolgr.dev@gmail.com">
               <Button className="h-14 px-10 text-lg rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20">
                 Contáctanos Directamente
               </Button>
             </a>
          </div>
        </div>
      </section>

      {/* 6. PIE DE PÁGINA (FOOTER) */}
      <footer className="py-12 px-6 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <p className="text-xl font-bold text-white tracking-tight">Experiencias Boutique Punta Cana</p>
          <div className="space-x-8 text-sm">
            <span>© {new Date().getFullYear()} Todos los Derechos Reservados</span>
            <a href="#" className="hover:text-white transition">Privacidad</a>
            <a href="#" className="hover:text-white transition">Términos</a>
          </div>
        </div>
      </footer>

    </div>
  );
}