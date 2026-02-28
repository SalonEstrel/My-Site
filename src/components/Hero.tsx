import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gray-50 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white hidden lg:block" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center lg:items-start">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gray-400 tracking-[0.5em] uppercase text-sm mb-6"
        >
          Кемерово
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif font-light text-gray-900 leading-tight mb-8 text-center lg:text-left"
        >
          Эстетика <br />
          <span className="italic">твоей</span> красоты
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-500 max-w-lg mb-12 text-center lg:text-left text-lg leading-relaxed"
        >
          Салон красоты Estrel — это пространство стиля, где каждый гость находит свою индивидуальность. Мы создаем образы, которые вдохновляют.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a 
            href="#contact" 
            className="inline-block border border-gray-900 px-12 py-4 text-sm uppercase tracking-widest text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
          >
            Записаться
          </a>
        </motion.div>
      </div>

      {/* Hero Image / Decor */}
      <div className="absolute right-0 bottom-0 w-full lg:w-1/2 h-[40%] lg:h-[70%] bg-gray-100 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" 
          alt="Beauty Salon" 
          className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
        />
      </div>
    </section>
  );
};

export default Hero;
