const Footer = () => {
  return (
    <footer className="py-12 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-light tracking-widest text-gray-900">
            ESTREL
          </div>
          
          <div className="flex space-x-8">
            <a href="#services" className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">Услуги</a>
            <a href="#about" className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">О нас</a>
            <a href="#gallery" className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">Галерея</a>
            <a href="#contact" className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">Контакты</a>
          </div>

          <div className="text-xs text-gray-400 uppercase tracking-widest">
            © {new Date().getFullYear()} Estrel. Все права защищены.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
