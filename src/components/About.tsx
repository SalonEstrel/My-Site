import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] bg-gray-200 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1595475241949-0d021200d5c4?auto=format&fit=crop&q=80&w=1200" 
                alt="Our Salon Interior" 
                className="w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gray-900/10 mix-blend-multiply" />
            </div>
            {/* Minimal floating card */}
            <div className="absolute -bottom-10 -right-10 bg-white p-12 shadow-2xl hidden md:block">
              <div className="text-4xl font-light text-gray-900 mb-2">10+</div>
              <div className="text-xs uppercase tracking-widest text-gray-500">Лет опыта в индустрии</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <span className="text-gray-400 tracking-widest uppercase text-xs mb-4 block">О нас</span>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight mb-8">
              Эстетика Estrel: <br />
              ваша красота в надежных руках
            </h2>
            <div className="space-y-6 text-gray-500 text-lg leading-relaxed">
              <p>
                Мы открыли двери Estrel в Кемерово, чтобы создать место, где каждый гость сможет отдохнуть от городской суеты и преобразиться. Наша философия строится на трех столпах: профессионализм, качество материалов и индивидуальный подход.
              </p>
              <p>
                Наши мастера — это эксперты, которые постоянно совершенствуют свои навыки, следят за мировыми трендами и используют только премиальную косметику. Мы верим, что истинная красота начинается с гармонии внутреннего и внешнего.
              </p>
              <ul className="space-y-4 pt-4 border-t border-gray-200">
                <li className="flex items-center text-sm uppercase tracking-widest text-gray-900">
                  <span className="w-2 h-2 bg-gray-900 mr-4" />
                  Премиальные бренды косметики
                </li>
                <li className="flex items-center text-sm uppercase tracking-widest text-gray-900">
                  <span className="w-2 h-2 bg-gray-900 mr-4" />
                  Уютная и спокойная атмосфера
                </li>
                <li className="flex items-center text-sm uppercase tracking-widest text-gray-900">
                  <span className="w-2 h-2 bg-gray-900 mr-4" />
                  Индивидуальный подбор процедур
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
