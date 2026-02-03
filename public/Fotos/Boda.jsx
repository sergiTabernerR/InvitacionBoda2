import React, { useState, useEffect, useRef } from 'react';

const Boda = () => {
  const [timeLeft, setTimeLeft] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
  const [musicStarted, setMusicStarted] = useState(false);
  const canvasRef = useRef(null);
  const galleryRefs = useRef([]);

  // --- LÓGICA DEL CONTADOR ---
  useEffect(() => {
    const fechaBoda = new Date(2026, 5, 12, 0, 0, 0);
    const timer = setInterval(() => {
      const ahora = new Date();
      const diferencia = fechaBoda - ahora;

      if (diferencia <= 0) {
        clearInterval(timer);
      } else {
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

  // --- LÓGICA DE FUEGOS ARTIFICIALES (Canvas) ---
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let fireworks = [];
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
        this.speed = Math.random() * 3 + 2;
        this.alpha = 1;
      }
      draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      update() {
        this.y -= this.speed;
        this.alpha -= 0.015;
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (Math.random() < 0.1) fireworks.push(new Firework());
      fireworks.forEach((fw, i) => {
        fw.update();
        fw.draw();
        if (fw.alpha <= 0) fireworks.splice(i, 1);
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // --- ANIMACIÓN INTERSECTION OBSERVER ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0', 'scale-100');
          entry.target.classList.remove('opacity-0', 'translate-y-10', 'scale-95');
        }
      });
    }, { threshold: 0.2 });

    galleryRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const startMusic = () => setMusicStarted(true);

  const fotos = [
    { src: "Fotos/Foto1.jpg", txt: "Primer paseo juntos" },
    { src: "Fotos/Foto2.jpg", txt: "Una tarde inolvidable" },
    { src: "Fotos/Foto3.jpg", txt: "Descubriendo nuevos lugares" },
    { src: "Fotos/Foto4.jpg", txt: "Vacaciones soñadas" },
    { src: "Fotos/Foto5.jpg", txt: "Una mirada que lo dice todo" },
    // ... añade todas las que necesites
  ];

  return (
    <div className="bg-[#faf7f5] text-[#333] font-serif overflow-x-hidden">
      
      {/* BOTÓN MÚSICA */}
      {!musicStarted && (
        <button 
          onClick={startMusic}
          className="fixed top-4 right-4 z-[1000] bg-[#a36f6f] text-white px-4 py-2 rounded-lg shadow-lg hover:bg-[#8e5f5f] transition-colors"
        >
          🎵 Reproducir música
        </button>
      )}

      {musicStarted && (
        <iframe
          className="hidden"
          src="https://www.youtube.com/embed/OztF4T5FSnQ?autoplay=1&loop=1&playlist=OztF4T5FSnQ"
          allow="autoplay"
        ></iframe>
      )}

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center items-center bg-black/40">
        <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 opacity-60" />
        <div className="z-10 bg-black/50 p-10 md:p-20 rounded-3xl text-center backdrop-blur-sm border border-white/10 max-w-2xl mx-4">
          <h1 className="text-4xl md:text-6xl text-white mb-4 tracking-widest">🌸 Nos Casamos 🌸</h1>
          <div className="text-2xl md:text-3xl text-[#ffd2d2] font-bold mb-6">12 de junio de 2026</div>
          <p className="text-lg md:text-xl text-white leading-relaxed">
            Y nos gustaría contar con tu presencia en este día tan especial para nosotros.
          </p>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="min-h-[80vh] relative flex items-end p-8 md:p-20 bg-cover bg-center" style={{backgroundImage: "url('Fotos/fondo_boda.png')"}}>
        <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl max-w-md border border-[#e8e2de]">
          <h2 className="text-3xl text-[#a36f6f] mb-4">Nuestra Historia</h2>
          <p className="mb-4 text-lg">
            Desde el primer momento que nos vimos, comenzó nuestra historia. 
            El amor despejó el temor, se convirtió en la mejor experiencia que hemos tenido en nuestras vidas...
          </p>
          <p className="italic text-[#555]">“El amor traspasa la distancia.”</p>
        </div>
      </section>

      {/* GALERÍA */}
      <section className="py-20 px-4 max-w-6xl mx-auto text-center">
        <h2 className="text-5xl text-[#a36f6f] mb-12">Momentos Juntos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {fotos.map((foto, i) => (
            <div 
              key={i}
              ref={el => galleryRefs.current[i] = el}
              className="opacity-0 translate-y-10 scale-95 transition-all duration-1000 ease-out"
            >
              <img src={foto.src} alt={foto.txt} className="w-full h-[400px] object-cover rounded-2xl shadow-2xl mb-4" />
              <p className="text-xl italic text-[#555]">{foto.txt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTADOR */}
      <section className="bg-[#1f1f1f] py-20 text-center text-white">
        <h2 className="text-[#ffc0cb] text-3xl mb-8">Cuenta regresiva</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { label: 'días', value: timeLeft.dias },
            { label: 'horas', value: timeLeft.horas },
            { label: 'minutos', value: timeLeft.minutos },
            { label: 'segundos', value: timeLeft.segundos },
          ].map((item, i) => (
            <div key={i} className="bg-[#2c2c2c] p-6 rounded-xl min-w-[100px] shadow-[0_0_15px_rgba(255,192,203,0.2)]">
              <span className="block text-4xl font-bold text-[#ffc0cb]">{item.value.toString().padStart(2, '0')}</span>
              <small className="text-gray-300 uppercase tracking-tighter">{item.label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* AVISO FINAL */}
      <section className="bg-white py-16 px-4 text-center border-t border-[#e8e2de]">
        <p className="text-3xl md:text-5xl text-[#a36f6f] font-bold leading-tight">
          Muy pronto les diremos la ubicación y el horario de la fiesta.
        </p>
      </section>
    </div>
  );
};

export default Boda;