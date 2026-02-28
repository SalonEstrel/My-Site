import { Phone, MapPin, Instagram, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24">
          <div className="w-full lg:w-1/2">
            <span className="text-gray-400 tracking-widest uppercase text-xs mb-4 block">Контакты</span>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight mb-12">Ждем вас в Estrel</h2>
            
            <div className="space-y-12">
              <div className="flex items-start space-x-6">
                <div className="bg-white p-4 shadow-sm text-gray-900">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-900 mb-2">Наш адрес</h4>
                  <p className="text-gray-500">г. Кемерово, пр-т Советский, 60</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-white p-4 shadow-sm text-gray-900">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-900 mb-2">Режим работы</h4>
                  <p className="text-gray-500 text-sm">Ежедневно: 10:00 — 21:00</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-white p-4 shadow-sm text-gray-900">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-900 mb-2">Телефон</h4>
                  <a href="tel:+79990000000" className="text-gray-500 hover:text-gray-900 transition-colors">
                    +7 (999) 000-00-00
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-white p-4 shadow-sm text-gray-900">
                  <Instagram size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-900 mb-2">Соцсети</h4>
                  <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                    @estrel_kemerovo
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-white p-12 shadow-2xl">
              <h3 className="text-2xl font-light text-gray-900 mb-8">Онлайн запись</h3>
              <form className="space-y-6">
                <div>
                  <input 
                    type="text" 
                    placeholder="Ваше имя" 
                    className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-gray-900 transition-colors text-gray-600"
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Ваш номер телефона" 
                    className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-gray-900 transition-colors text-gray-600"
                  />
                </div>
                <div>
                  <select 
                    className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-gray-900 transition-colors text-gray-400 bg-transparent"
                    defaultValue=""
                  >
                    <option value="" disabled>Выберите услугу</option>
                    <option value="hair">Парикмахерские услуги</option>
                    <option value="nail">Маникюр и педикюр</option>
                    <option value="face">Косметология</option>
                  </select>
                </div>
                <button className="w-full bg-gray-900 text-white py-5 text-sm uppercase tracking-widest hover:bg-gray-800 transition-colors">
                  Отправить заявку
                </button>
                <p className="text-xs text-gray-400 text-center leading-relaxed">
                  Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
