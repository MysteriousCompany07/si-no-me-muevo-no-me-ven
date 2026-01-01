import { motion } from "motion/react";
import { Heart, Sparkles, Music, Mail } from "lucide-react";
import { useEffect, useState } from "react";

// Typewriter effect component
function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayedText, setDisplayedText] = useState("");
  const words = text.split(" ");

  useEffect(() => {
    let currentIndex = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        if (currentIndex <= words.length) {
          setDisplayedText(words.slice(0, currentIndex).join(" "));
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 100); // Speed of typing (100ms per word)

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, delay]);

  return <>{displayedText}</>;
}

export function AnniversaryLetter() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        x: Math.random() * window.innerWidth,
        y: window.innerHeight,
      };
      setFloatingHearts((prev) => [...prev.slice(-10), newHeart]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-rose-100 via-pink-100 to-fuchsia-100">
      {/* Cursor Glow Effect */}
      <motion.div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%)",
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated Background Hearts */}
      {floatingHearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="fixed pointer-events-none z-0"
          initial={{ x: heart.x, y: heart.y, opacity: 0.7, scale: 0 }}
          animate={{
            y: -100,
            opacity: 0,
            scale: 1,
            rotate: 360,
          }}
          transition={{
            duration: 4,
            ease: "easeOut",
          }}
          onAnimationComplete={() => {
            setFloatingHearts((prev) => prev.filter((h) => h.id !== heart.id));
          }}
        >
          <Heart className="w-8 h-8 text-pink-400 fill-pink-300" />
        </motion.div>
      ))}

      {/* Decorative Elements */}
      <div className="fixed top-10 left-10 z-0 opacity-20">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Sparkles className="w-20 h-20 text-purple-400" />
        </motion.div>
      </div>

      <div className="fixed bottom-10 right-10 z-0 opacity-20">
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Music className="w-24 h-24 text-pink-400" />
        </motion.div>
      </div>

      {/* Envelope Animation */}
      {!isEnvelopeOpen ? (
        <motion.div 
          className="relative z-10 flex items-center justify-center min-h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="relative">
            {/* Envelope */}
            <motion.div
              className="relative w-[400px] h-[280px]"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Envelope Body */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-200 via-pink-200 to-fuchsia-200 rounded-lg shadow-2xl border-4 border-rose-300">
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="grid grid-cols-6 gap-4 p-6">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <Heart key={i} className="w-4 h-4 text-rose-400 fill-rose-300" />
                    ))}
                  </div>
                </div>

                {/* Envelope Flap Shadow */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-black/10 to-transparent" />
              </div>

              {/* Envelope Flap */}
              <motion.div
                className="absolute -top-2 left-0 right-0 h-[140px] bg-gradient-to-br from-rose-300 via-pink-300 to-fuchsia-300 rounded-t-lg shadow-xl border-4 border-rose-400 border-b-0 origin-top"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />

              {/* Heart Stamp - Clickable */}
              <motion.button
                className="absolute top-8 right-8 z-20 cursor-pointer"
                onClick={() => setIsEnvelopeOpen(true)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg rotate-6 shadow-lg flex items-center justify-center border-4 border-red-600">
                    <Heart className="w-10 h-10 text-white fill-white" />
                  </div>
                  <div className="absolute inset-0 bg-white/20 rounded-lg rotate-6" />
                  <div className="absolute -bottom-2 -right-2 w-24 h-8 bg-red-600/30 rounded-full blur-md" />
                </div>
                <motion.div
                  className="absolute -top-1 -right-1"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Sparkles className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                </motion.div>
              </motion.button>

              {/* "Click to open" hint */}
              <motion.div
                className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center"
                animate={{
                  y: [0, -5, 0],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <p className="text-rose-600 font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Toca el corazón para abrir tu carta 💌
                </p>
              </motion.div>

              {/* Address Label */}
              <div className="absolute bottom-12 left-8 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-lg shadow-lg border-2 border-pink-300">
                <p className="text-gray-600" style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.2rem" }}>
                  Para: Mi amor 💕
                </p>
              </div>
            </motion.div>

            {/* Floating Hearts Around Envelope */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${50 + Math.cos((i / 8) * Math.PI * 2) * 250}px`,
                  top: `${140 + Math.sin((i / 8) * Math.PI * 2) * 200}px`,
                }}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 360],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              >
                <Heart className="w-6 h-6 text-rose-400 fill-rose-300" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : (
        // Letter Content (opens when envelope is clicked)
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.5, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="max-w-5xl mx-auto px-6 py-16">
            {/* Header Animation */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            >
              <motion.div
                className="inline-flex items-center gap-4 mb-6"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
                <h1 
                  className="text-7xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Para ti, beib 🤍
                </h1>
                <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
              </motion.div>

              <motion.div
                className="flex items-center justify-center gap-3"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <div className="h-1 w-32 bg-gradient-to-r from-transparent via-rose-400 to-transparent rounded-full" />
                <Sparkles className="w-7 h-7 text-fuchsia-500" />
                <div className="h-1 w-32 bg-gradient-to-r from-transparent via-rose-400 to-transparent rounded-full" />
              </motion.div>
            </motion.div>

            {/* Letter Content */}
            <motion.div
              className="bg-gradient-to-br from-white via-pink-50/80 to-rose-50/80 backdrop-blur-sm rounded-3xl shadow-2xl p-16 border-4 border-rose-300 relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {/* Decorative Corner Hearts */}
              <Heart className="absolute top-4 left-4 w-8 h-8 text-rose-300 fill-rose-200 opacity-50" />
              <Heart className="absolute top-4 right-4 w-8 h-8 text-rose-300 fill-rose-200 opacity-50" />
              <Heart className="absolute bottom-4 left-4 w-8 h-8 text-rose-300 fill-rose-200 opacity-50" />
              <Heart className="absolute bottom-4 right-4 w-8 h-8 text-rose-300 fill-rose-200 opacity-50" />

              <div className="space-y-6 text-gray-700 leading-relaxed" style={{ fontFamily: "'Quicksand', sans-serif", fontSize: "1.1rem" }}>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.3 }}
                >
                  <TypewriterText text="Nuestra historia no empezó con un amor inmediato. Empezó con respeto. Y eso, sin saberlo, lo fue todo." delay={1200} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.5, duration: 0.3 }}
                >
                  <TypewriterText text="Antes de ser amor, fuiste amistad. Antes de ser &quot;beib&quot;, fuiste calma. Antes de ser mi novio, fuiste la persona que me hizo sentir segura solo con su manera de existir. Lo primero que me enamoró de ti fue verte mantenerte siempre con respeto hacia todos, ver tu forma tranquila de tratar a las personas, tu forma correcta de estar en el mundo. Mi corazón empezó admirándote… y cuando me di cuenta, ya te estaba amando." delay={2500} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 7.0, duration: 0.3 }}
                >
                  <TypewriterText text="Eres protector sin imponer, divertido sin exagerar, romántico sin hacer ruido. Eres serio solo cuando algo te molesta de verdad, y aun así sigues siendo noble. Me encanta tu paz, tu forma tan tranquila de amar, tu manera de hacerme sentir prioridad siempre. Me haces sentir elegida, cuidada, importante. Y eso no se explica con palabras… se siente." delay={7000} />
                </motion.p>

                <motion.div
                  className="flex items-center justify-center gap-3 py-6"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 11.0, duration: 0.8 }}
                >
                  <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
                  <Heart className="w-7 h-7 text-pink-500 fill-pink-500" />
                  <Heart className="w-6 h-6 text-fuchsia-500 fill-fuchsia-500" />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 11.5, duration: 0.3 }}
                >
                  <TypewriterText text="Antes de ti yo era la misma, sí, pero contigo aprendí algo completamente nuevo: aprendí a amar. Aprendí lo que es que alguien te haga brillar los ojos sin esfuerzo. Aprendí que amar no es perderse, sino fortalecerse. Yo, que soy sensible, encontré en ti a la persona que me da fuerzas cada vez que las necesito. Siempre estás ahí para mí, animándome, haciéndome reír, sosteniéndome incluso cuando no sabes exactamente qué decir, pero sí cómo quedarte." delay={11500} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 17.0, duration: 0.3 }}
                >
                  <TypewriterText text="Tú eres la primera persona que ha pasado por mi vida de esta forma. Mi primer enamorado. Mi primer novio. Mi primer amor real. Y tal vez por eso, o tal vez porque eres tú, lo nuestro se siente tan puro, tan profundo, tan verdadero." delay={17000} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 20.5, duration: 0.3 }}
                >
                  <TypewriterText text="Luego vino la prueba más difícil: la distancia. Estados Unidos y República Dominicana parecían demasiado lejos cuando apenas llevábamos cinco meses y yo todavía me estaba acostumbrando a tenerte cerca. Hubo momentos duros, inconvenientes, días en los que sentí que casi nos separábamos. Pero yo nunca perdí la fe. Nunca. Porque algo dentro de mí sabía que si este amor era real, iba a resistir." delay={20500} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 26.0, duration: 0.3 }}
                >
                  <TypewriterText text="Y resistió. Porque nos amábamos con la misma intensidad. Porque nos elegimos incluso cuando dolía. Porque cada noche, en nuestras despedidas, nos dábamos todo el amor del mundo. Esas noches fueron nuestro refugio. Nos decíamos todo lo que hacía falta, nos abrazábamos con palabras, nos prometíamos sin prometer." delay={26000} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 30.0, duration: 0.3 }}
                >
                  <TypewriterText text="El día que te fuiste, se me partió el corazón. Y el día que volviste… quedé en shock. Feliz. Completa. Como si la vida me estuviera devolviendo algo que nunca debí soltar." delay={30000} />
                </motion.p>

                <motion.div
                  className="flex items-center justify-center gap-3 py-6"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 33.0, duration: 0.8 }}
                >
                  <Sparkles className="w-6 h-6 text-fuchsia-500" />
                  <Sparkles className="w-7 h-7 text-pink-500" />
                  <Sparkles className="w-6 h-6 text-fuchsia-500" />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 33.5, duration: 0.3 }}
                >
                  <TypewriterText text="Nuestros recuerdos viven en fechas que guardo como tesoros. A mediados de 2024, cuando aún éramos amigos, hablando de nuestras cosas en tu habitación sin saber que ahí estaba naciendo algo eterno. Nuestros primeros besos, el 6 de diciembre. El 26 de diciembre, cuando nuestras mamás se conocieron. El 29 de diciembre, cuando me pediste ser tu novia. Y el 1 de enero, a las 12 de la noche, cuando te acepté como mi pareja para unir dos momentos hermosos en uno solo." delay={33500} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 40.0, duration: 0.3 }}
                >
                  <TypewriterText text="Cada discusión nos hizo crecer. Cada diferencia nos enseñó a entendernos mejor. Y supe que eras tú cuando te declaraste en mi casa. Ahí no tuve dudas. Ahí lo sentí claro." delay={40000} />
                </motion.p>

                <motion.div
                  className="bg-gradient-to-r from-rose-100 via-pink-100 to-fuchsia-100 p-8 rounded-2xl my-8 border-2 border-rose-200 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 42.5, duration: 0.8 }}
                >
                  <p className="text-center italic text-xl" style={{ fontFamily: "'Dancing Script', cursive", color: "#be185d" }}>
                    <TypewriterText text="Tú me llamas princesa. Yo te digo beib. Tú me dices &quot;te amo, mi princesa&quot;. Yo te digo &quot;te amo, mi niño&quot;." delay={42500} />
                  </p>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 45.0, duration: 0.3 }}
                >
                  <Music className="inline-block w-6 h-6 text-fuchsia-500 mr-2" />
                  <strong style={{ color: "#be185d" }}>Die With a Smile</strong>{" "}
                  <TypewriterText text="es mi canción para nosotros. Cuando la escucho, todo me lleva a ti. Guarda nuestras noches, nuestra distancia, nuestras despedidas, nuestro amor que insistió en quedarse. Y aunque todavía no sé cuál sea tu canción para nosotros, me encanta imaginar que algún día me la vas a decir. Y cuando llegue ese día, prometo amarla también, porque será otra forma de encontrarte incluso cuando no estés cerca." delay={45000} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 51.0, duration: 0.3 }}
                >
                  <TypewriterText text="Cuando pienso en el futuro, no dudo. Me imagino casándome contigo, formando una familia, teniendo dos niños, construyendo una vida a tu lado. Me veo contigo para toda la vida. No como un sueño, sino como una certeza tranquila." delay={51000} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 54.0, duration: 0.3 }}
                >
                  <TypewriterText text="Te prometo, desde el corazón, que de mi parte siempre habrá amor para ti. Siempre. Mientras sigamos eligiéndonos. Mientras sigas tocándome el alma como lo haces ahora." delay={54000} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 56.5, duration: 0.3 }}
                >
                  <TypewriterText text="Si este fue solo nuestro primer año, quiero todos los demás contigo. Quiero crecer contigo. Quiero aprender contigo. Quiero amar contigo incluso en los días difíciles." delay={56500} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 59.0, duration: 0.3 }}
                  className="text-xl"
                  style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#be185d" }}
                >
                  <TypewriterText text="Porque si el amor tuviera un nombre, para mí sería el tuyo." delay={59000} />
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 61.0, duration: 0.3 }}
                >
                  <TypewriterText text="Aquí hubo, hay y habrá un amor que te eligió sin condiciones." delay={61000} />
                </motion.p>

                <motion.div
                  className="text-center mt-16 pt-10 border-t-4 border-rose-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 63.0, duration: 0.8 }}
                >
                  <p className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Con todo mi corazón,
                  </p>
                  <p className="text-4xl mt-3 text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600" style={{ fontFamily: "'Dancing Script', cursive" }}>
                    tu mami 🤍
                  </p>
                  <motion.div
                    className="flex items-center justify-center gap-2 mt-6"
                    animate={{
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Couple Animation - Enhanced */}
            <motion.div
              className="mt-16 text-center relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 64.0, duration: 1 }}
            >
              {/* Glowing background circle */}
              <motion.div
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, rgba(219, 39, 119, 0.2) 30%, transparent 70%)",
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Rotating sparkles ring */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    x: Math.cos((i / 12) * Math.PI * 2) * 150,
                    y: Math.sin((i / 12) * Math.PI * 2) * 150,
                  }}
                  animate={{
                    rotate: 360,
                    scale: [1, 1.5, 1],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2,
                  }}
                >
                  <Sparkles className="w-5 h-5 text-pink-400 fill-pink-300" />
                </motion.div>
              ))}

              {/* Main emoji container with enhanced styling */}
              <div className="relative z-10 bg-gradient-to-br from-rose-100/80 via-pink-100/80 to-fuchsia-100/80 backdrop-blur-xl rounded-full p-12 shadow-2xl border-4 border-rose-300 inline-block">
                <div className="flex items-center justify-center gap-8">
                  {/* First couple emoji */}
                  <motion.div
                    className="relative"
                    animate={{
                      y: [0, -20, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <motion.div
                      className="text-8xl relative z-10"
                      style={{
                        filter: "drop-shadow(0 10px 30px rgba(236, 72, 153, 0.5))",
                      }}
                    >
                      👩‍❤️‍👨
                    </motion.div>
                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, transparent 70%)",
                      }}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    {/* Floating mini hearts */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        style={{
                          left: `${20 + i * 30}%`,
                          top: "-20px",
                        }}
                        animate={{
                          y: [-20, -60],
                          opacity: [1, 0],
                          scale: [0.5, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                          delay: i * 0.7,
                        }}
                      >
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-400" />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Center heart with mega animation */}
                  <motion.div
                    className="relative"
                    animate={{
                      scale: [1, 1.5, 1],
                      rotate: [0, 20, 0, -20, 0],
                    }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <motion.div
                      className="text-9xl relative z-10"
                      style={{
                        filter: "drop-shadow(0 15px 40px rgba(219, 39, 119, 0.7))",
                      }}
                    >
                      💕
                    </motion.div>
                    {/* Multiple glow layers */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "radial-gradient(circle, rgba(219, 39, 119, 0.6) 0%, rgba(236, 72, 153, 0.3) 50%, transparent 70%)",
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.7, 1, 0.7],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, transparent 60%)",
                      }}
                      animate={{
                        scale: [1.2, 1.8, 1.2],
                        opacity: [0.4, 0.7, 0.4],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5,
                      }}
                    />
                    {/* Sparkling particles */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        style={{
                          left: `${50 + Math.cos((i / 8) * Math.PI * 2) * 80}px`,
                          top: `${50 + Math.sin((i / 8) * Math.PI * 2) * 80}px`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                          delay: i * 0.25,
                        }}
                      >
                        <div className="w-2 h-2 bg-yellow-300 rounded-full" style={{ boxShadow: "0 0 10px rgba(253, 224, 71, 0.8)" }} />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Second couple emoji */}
                  <motion.div
                    className="relative"
                    animate={{
                      y: [0, -20, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                  >
                    <motion.div
                      className="text-8xl relative z-10"
                      style={{
                        filter: "drop-shadow(0 10px 30px rgba(192, 38, 211, 0.5))",
                      }}
                    >
                      💑
                    </motion.div>
                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "radial-gradient(circle, rgba(192, 38, 211, 0.4) 0%, transparent 70%)",
                      }}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.3,
                      }}
                    />
                    {/* Floating mini hearts */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        style={{
                          left: `${20 + i * 30}%`,
                          top: "-20px",
                        }}
                        animate={{
                          y: [-20, -60],
                          opacity: [1, 0],
                          scale: [0.5, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                          delay: 0.5 + i * 0.7,
                        }}
                      >
                        <Heart className="w-4 h-4 text-fuchsia-500 fill-fuchsia-400" />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>

                {/* Text below emojis */}
                <motion.p
                  className="mt-8 text-2xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 65.0, duration: 1 }}
                >
                  Por siempre juntos 💖
                </motion.p>
              </div>

              {/* Confetti hearts falling */}
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: "0",
                  }}
                  animate={{
                    y: [0, 600],
                    x: [0, (Math.random() - 0.5) * 100],
                    opacity: [0, 1, 1, 0],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 4 + Math.random() * 2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: Math.random() * 5,
                  }}
                >
                  <Heart className="w-6 h-6 text-rose-400 fill-rose-300" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
}