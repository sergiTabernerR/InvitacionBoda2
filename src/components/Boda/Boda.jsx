import React, { useState, useEffect, useRef } from 'react';

const Boda = () => {
  const [timeLeft, setTimeLeft] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
  const [started, setStarted] = useState(false);
  
  // --- ESTADO PARA EL FORMULARIO (NUEVO) ---
  const [formData, setFormData] = useState({ nombre: '', acompanantes: '0', mensaje: '' });
  
  const canvasRef = useRef(null);
  const galleryRefs = useRef([]);

  // --- LÓGICA DEL CONTADOR ---
  useEffect(() => {
    const fechaBoda = new Date(2026, 5, 12, 0, 0, 0);
    const timer = setInterval(() => {
      const ahora = new Date();
      const diferencia = fechaBoda - ahora;
      if (diferencia > 0) {
        setTimeLeft({
          dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
          horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
          minutos: Math.floor((diferencia / (1000 * 60)) % 60),
          segundos: Math.floor((diferencia / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- ANIMACIÓN DE SCROLL ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.1 });
    
    const validRefs = galleryRefs.current.filter(el => el !== null);
    validRefs.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, [started, galleryRefs.current]);

  // --- EFECTO MÁGICO (Pétalos) ---
  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();

    class Petal {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 5 + 2;
        this.speed = Math.random() * 1 + 0.5;
        this.angle = Math.random() * 360;
        this.spin = Math.random() * 2 - 1;
      }
      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle * Math.PI / 180);
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 1.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#a31d1d'; 
        ctx.fill();
        ctx.restore();
      }
      update() {
        this.y += this.speed;
        this.x += Math.sin(this.y / 50);
        this.angle += this.spin;
        if (this.y > canvas.height) this.y = -20;
      }
    }

    const petals = Array.from({ length: 40 }, () => new Petal());

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      petals.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    };
    animate();
  }, [started]);

  // --- LÓGICA DEL FORMULARIO (NUEVO) ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEnviarCorreo = (e) => {
    e.preventDefault();
    if (!formData.nombre) return alert("Por favor, escribe tu nombre.");

    // Aquí defines tu correo real
    const emailDestino = "sergitabernerrsalle@GMAIL.COM"; 
    
    const asunto = `Confirmación Boda: ${formData.nombre}`;
    const cuerpo = `Hola Sergi y Aylen,%0D%0A%0D%0A¡Qué ilusión! Confirmo mi asistencia a vuestra boda.%0D%0A%0D%0A👤 Invitado: ${formData.nombre}%0D%0A👥 Acompañantes extra: ${formData.acompanantes}%0D%0A💌 Mensaje: ${formData.mensaje}%0D%0A%0D%0A¡Nos vemos en el castillo!`;

    window.location.href = `mailto:${emailDestino}?subject=${asunto}&body=${cuerpo}`;
  };

  const fotos = [
    { src: "Fotos/Foto1.jpg", txt: "Nuestra Rosa Eterna" },
    { src: "Fotos/Foto2.jpg", txt: "Un Cuento de Amor" },
    { src: "Fotos/Foto3.jpg", txt: "Caminando al Castillo" },
    { src: "Fotos/Foto4.jpg", txt: "Momentos Mágicos" },
    { src: "Fotos/Foto5.jpg", txt: "Bajo la Luz de las Velas" },
    { src: "Fotos/Foto6.jpg", txt: "Yendo a Disney!!!" },
    { src: "Fotos/Foto7.jpg", txt: "Bibidi-Babidi-Bu" },
    { src: "Fotos/Foto8.jpg", txt: "Sonrisas Compartidas" },
    { src: "Fotos/Foto9.jpg", txt: "Disfrutando Juntos" },
    { src: "Fotos/Foto10.jpg", txt: "Promesas" },
    { src: "Fotos/Foto11.jpg", txt: "Hacia el Futuro" },
  ];

  return (
    <div className="relative w-full bg-[#faf7f5] font-serif transition-all duration-1000 overflow-x-hidden selection:bg-[#d4af37] selection:text-white">
      
      {!started && (
        <div className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[#1a1a1a] text-[#d4af37]">
          <div className="text-center p-12 border-2 border-[#d4af37]/30 rounded-full animate-pulse shadow-[0_0_50px_rgba(212,175,55,0.1)]">
            <h2 className="mb-8 text-3xl italic tracking-[0.4em] uppercase">Sergi & Aylen</h2>
            <button 
              onClick={() => setStarted(true)}
              className="px-12 py-4 border border-[#d4af37] text-[#d4af37] tracking-widest hover:bg-[#d4af37] hover:text-black transition-all duration-700 rounded-full bg-transparent uppercase text-sm"
            >
              Entrar a la Historia
            </button>
          </div>
        </div>
      )}

      {started && (
        <>
          <iframe className="hidden" src="https://www.youtube.com/embed/OztF4T5FSnQ?autoplay=1&loop=1&playlist=OztF4T5FSnQ" allow="autoplay"></iframe>

          {/* HERO */}
          <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-60" />
            <div className="relative z-10 text-center text-white px-4">
              <p className="text-[#d4af37] text-xl italic mb-6 tracking-[0.5em] uppercase">La Invitación Real</p>
              <h1 className="text-6xl md:text-9xl mb-8 font-light tracking-tighter italic">Sergi <span className="text-[#d4af37]">&</span> Aylen</h1>
              <div className="w-24 h-[1px] bg-[#d4af37] mx-auto mb-8"></div>
              <p className="text-2xl md:text-4xl font-light tracking-[0.3em] text-gray-300">12 . JUNIO . 2026</p>
            </div>
          </section>

          {/* HISTORIA - CASTILLO */}
          <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('Fotos/fondo_boda.png')" }}>
               <div className="absolute inset-0 bg-black/40"></div>
             </div>
             <div className="relative z-10 max-w-2xl mx-6 bg-white/10 backdrop-blur-xl p-10 md:p-16 rounded-3xl shadow-2xl border border-white/20 text-center text-white my-20">
              <h2 className="text-4xl text-[#d4af37] mb-8 italic">Érase una vez...</h2>
              <p className="text-xl leading-relaxed font-light italic mb-8">
                "Nuestra historia no es un cuento cualquiera. Es un camino de fe y amor, donde cada paso ha sido guiado por Cristo hacia este gran día."
              </p>
              <div className="text-[#d4af37] tracking-[0.3em] text-xs uppercase border-b border-[#d4af37]/40 pb-4 inline-block">
                La belleza está en el corazón
              </div>
            </div>
          </section>

          {/* VERSÍCULO BÍBLICO */}
          <section className="py-24 bg-[#faf7f5] text-center px-6">
            <div className="max-w-3xl mx-auto border-y border-[#d4af37]/30 py-10 relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#a31d1d] text-2xl bg-[#faf7f5] px-4">🌹</span>
              <p className="text-[#a36f6f] text-sm tracking-[0.4em] uppercase mb-6">Eclesiastés 4:9–10</p>
              <h3 className="text-3xl md:text-5xl text-gray-800 font-serif italic leading-snug">
                “Mejores son dos que uno… <br/>
                Porque si uno cae, el otro lo levanta.”
              </h3>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[#a31d1d] text-2xl bg-[#faf7f5] px-4">🌹</span>
            </div>
          </section>

          {/* GALERÍA MÁGICA - REPARADA Y CENTRADA */}
          <section className="py-24 bg-[#0a0a0a] relative">
            <h3 className="text-center text-[#d4af37] text-3xl mb-20 italic tracking-[0.2em] uppercase">Galería del Tiempo</h3>
            
            {/* Usamos Flexbox con justify-center para que la última fila quede centrada */}
            <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-10">
              {fotos.map((foto, i) => (
                <div 
                  key={i} 
                  ref={el => galleryRefs.current[i] = el}
                  className="w-full md:w-[45%] lg:w-[30%] group relative opacity-0 translate-y-10 transition-all duration-1000 ease-out"
                >
                  <div className="relative p-2 border-2 border-[#d4af37]/30 rounded-t-[100px] rounded-b-lg transition-all duration-500 group-hover:border-[#d4af37] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                    <div className="overflow-hidden rounded-t-[100px] rounded-b-lg bg-gray-900 aspect-[3/4]">
                      <img 
                        src={foto.src} 
                        alt={foto.txt} 
                        className="w-full h-full object-cover transition-all duration-700 grayscale-[40%] sepia-[20%] group-hover:grayscale-0 group-hover:sepia-0 group-hover:scale-110" 
                      />
                    </div>
                  </div>
                  <p className="mt-6 text-center text-[#d4af37] italic font-light tracking-widest text-sm opacity-70 group-hover:opacity-100 transition-opacity">
                    {foto.txt}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* DETALLES IMPORTANTES Y DRESS CODE */}
          <section className="py-28 bg-[#151515] text-white px-6 border-t border-[#d4af37]/20">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
              
              {/* Ubicación */}
              <div className="text-center md:text-right border-b md:border-b-0 md:border-r border-[#d4af37]/20 pb-10 md:pb-0 md:pr-16">
                <span className="text-4xl block mb-4">🏰</span>
                <h4 className="text-[#d4af37] text-xl uppercase tracking-widest mb-6">Ubicación del Baile</h4>
                <p className="text-gray-400 font-light text-lg italic leading-relaxed">
                  Para mantener la sorpresa, la ubicación exacta del evento real será revelada...
                </p>
                <div className="mt-6 inline-block bg-[#d4af37]/10 border border-[#d4af37] px-6 py-2 rounded-full text-[#d4af37] text-sm tracking-wider">
                  1 semana antes de la boda
                </div>
              </div>

              {/* Dress Code */}
              <div className="text-center md:text-left md:pl-6">
                <span className="text-4xl block mb-4">🤵🏻👰🏻</span>
                <h4 className="text-[#d4af37] text-xl uppercase tracking-widest mb-6">Código de Vestimenta</h4>
                <p className="text-2xl font-serif italic mb-4">Elegante Formal</p>
                <p className="text-gray-400 font-light text-sm mb-6">Les pedimos a los invitados respetar la paleta de colores del Evento.</p>
                
                <div className="bg-[#a31d1d]/10 border border-[#a31d1d]/40 p-4 rounded-lg inline-block">
                  <p className="text-[#a31d1d] uppercase text-xs tracking-widest font-bold mb-2">Colores Reservados</p>
                  <div className="flex justify-center gap-4 text-sm text-gray-300">
                    <span className="line-through decoration-[#a31d1d]/50 decoration-2">Blanco</span>
                    <span className="line-through decoration-[#a31d1d]/50 decoration-2">Rojo</span>
                    <span className="line-through decoration-[#a31d1d]/50 decoration-2">Dorado</span>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* --- NUEVA SECCIÓN: CONFIRMACIÓN DE ASISTENCIA (RSVP) --- */}
          <section className="py-24 bg-[#0a0a0a] relative border-t border-[#d4af37]/20">
            <div className="max-w-3xl mx-auto px-6 text-center">
              <span className="text-4xl block mb-4">💌</span>
              <h3 className="text-[#d4af37] text-3xl mb-8 italic tracking-[0.1em] uppercase">Confirmacion de Asistencia</h3>
              <p className="text-gray-400 mb-10 font-light">
                Rogamos confirmar asistencia antes del 2 de Mayo.
              </p>

              <form onSubmit={handleEnviarCorreo} className="space-y-6 bg-white/5 p-8 md:p-12 rounded-xl border border-[#d4af37]/30 backdrop-blur-sm">
                
                {/* Nombre */}
                <div className="text-left">
                  <label className="block text-[#d4af37] text-xs uppercase tracking-widest mb-2">Nombre Completo</label>
                  <input 
                    type="text" 
                    name="nombre"
                    placeholder="Ej: Tía María y Tío Juan"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    className="w-full bg-black/40 border border-[#d4af37]/30 text-white p-4 rounded focus:outline-none focus:border-[#d4af37] transition-colors"
                    required
                  />
                </div>

                {/* Acompañantes */}
                <div className="text-left">
                  <label className="block text-[#d4af37] text-xs uppercase tracking-widest mb-2">¿Número de acompañantes extra?</label>
                  <select 
                    name="acompanantes"
                    value={formData.acompanantes}
                    onChange={handleInputChange}
                    className="w-full bg-black/40 border border-[#d4af37]/30 text-white p-4 rounded focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="0">Solo yo</option>
                    <option value="1">1 Acompañante (+1)</option>
                    <option value="2">2 Acompañantes</option>
                    <option value="3">3 Acompañantes</option>
                    <option value="4">4 Familia Completa</option>
                  </select>
                </div>

                {/* Mensaje */}
                <div className="text-left">
                  <label className="block text-[#d4af37] text-xs uppercase tracking-widest mb-2">Mensaje / ¿Quién eres?</label>
                  <textarea 
                    name="mensaje"
                    placeholder="¡Soy la prima de Aylen! Tengo una alergia..."
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full bg-black/40 border border-[#d4af37]/30 text-white p-4 rounded focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 mt-4 bg-[#d4af37] text-black uppercase tracking-widest font-bold text-sm hover:bg-white transition-all duration-500 rounded"
                >
                  Enviar Confirmación
                </button>
                <p className="text-xs text-gray-500 mt-4">*Al pulsar, se abrirá tu aplicación de correo.</p>
              </form>
            </div>
          </section>

          {/* REGALOS Y CUENTA BANCARIA */}
          <section className="py-24 bg-[#faf7f5] px-6 text-center border-t border-[#d4af37]/20">
             <div className="max-w-2xl mx-auto">
               <h3 className="text-[#a36f6f] text-2xl italic mb-6 font-serif">Nuestra Luna de Miel</h3>
               <p className="text-gray-600 mb-10 font-light leading-relaxed">
                 Como saben, después de la boda nos iremos a vivir lejos y nuestro equipaje es limitado. 
                 Por eso, <span className="font-semibold text-gray-800">no podemos aceptar regalos físicos</span>.
                 <br/><br/>
                 El mejor regalo es su presencia, pero si desean colaborar con nuestra nueva aventura, 
                 les agradeceremos infinitamente su aporte a nuestra luna de miel.
               </p>

               {/* Tarjeta Bancaria */}
               <div className="bg-white p-8 rounded-xl shadow-xl border border-[#d4af37]/30 relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
                 <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-6">Datos Bancarios</p>
                 
                 <div className="space-y-4">
                   <div>
                     <p className="text-[#a36f6f] text-sm">Alias</p>
                     <p className="text-2xl text-gray-800 font-serif selection:bg-[#a36f6f] selection:text-white">Linda.31.Reina</p>
                   </div>
                   <div className="w-16 h-[1px] bg-gray-200 mx-auto"></div>
                   <div>
                     <p className="text-[#a36f6f] text-sm">CBU</p>
                     <p className="text-lg md:text-xl text-gray-800 font-mono tracking-wider selection:bg-[#a36f6f] selection:text-white">0110535330053517354433</p>
                   </div>
                 </div>

                 <div className="mt-8 text-xs text-[#d4af37]">Gracias por ser parte de nuestro sueño</div>
               </div>
             </div>
          </section>

          {/* CONTADOR */}
          <section className="py-24 bg-[#1a1a1a] border-t border-[#d4af37]/20">
            <div className="flex justify-center gap-8 md:gap-16">
              {Object.entries(timeLeft).map(([unit, val]) => (
                <div key={unit} className="flex flex-col items-center">
                  <span className="text-5xl md:text-7xl font-extralight text-[#d4af37]">{val.toString().padStart(2, '0')}</span>
                  <span className="text-[10px] uppercase tracking-[0.4em] mt-2 text-white/30">{unit}</span>
                </div>
              ))}
            </div>
          </section>

          {/* PIE DE PÁGINA */}
          <section className="py-16 bg-white text-center px-6">
            <p className="text-[#a36f6f] tracking-[0.3em] text-xs uppercase">Con amor, Sergi & Aylen</p>
          </section>
        </>
      )}
    </div>
  );
};

export default Boda;