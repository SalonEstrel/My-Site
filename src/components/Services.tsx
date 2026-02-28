import { motion } from 'framer-motion';

const services = [
  {
    title: 'Парикмахерские услуги',
    description: 'Стрижки, окрашивания любой сложности, уходы за волосами.',
    price: 'от 1500 ₽',
  },
  {
    title: 'Маникюр и педикюр',
    description: 'Классический, аппаратный, комбинированный, дизайн ногтей.',
    price: 'от 1200 ₽',
  },
  {
    title: 'Косметология',
    description: 'Уходовые процедуры, чистки лица, пилинги, массаж лица.',
    price: 'от 2500 ₽',
  },
  {
    title: 'Оформление бровей',
    description: 'Коррекция, окрашивание краской и хной, ламинирование.',
    price: 'от 800 ₽',
  },
  {
    title: 'Макияж',
    description: 'Дневной, вечерний, свадебный, экспресс-макияж.',
    price: 'от 2000 ₽',
  },
  {
    title: 'Уход за телом',
    description: 'Массаж, обертывания, SPA-программы.',
    price: 'от 3000 ₽',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center lg:text-left flex flex-col lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-gray-400 tracking-widest uppercase text-xs mb-4 block">Наши услуги</span>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">Ваш путь к совершенству</h2>
          </div>
          <p className="mt-8 lg:mt-0 text-gray-500 max-w-sm">
            Мы предлагаем полный спектр бьюти-услуг для вашей красоты и уверенности.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-default"
            >
              <div className="border-b border-gray-100 pb-8 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-light text-gray-900 mb-4 group-hover:text-gray-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                <div className="text-sm font-medium text-gray-400 tracking-wider">
                  {service.price}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
