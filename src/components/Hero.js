function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-primary opacity-70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center text-white">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Find Your <span className="text-secondary">Dream Home</span>
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
            Discover luxury properties across the USA with America's most trusted real estate experts
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#properties"
              className="bg-secondary text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Browse Properties
            </a>
            <a
              href="#contact"
              className="bg-transparent border-2 border-secondary text-secondary px-8 py-4 rounded-lg font-bold text-lg hover:bg-secondary hover:text-primary transition-all duration-300 transform hover:scale-105"
            >
              Schedule Consultation
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
            <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-lg border border-secondary">
              <div className="text-4xl font-bold text-secondary mb-2">500+</div>
              <div className="text-white">Properties Sold</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-lg border border-secondary">
              <div className="text-4xl font-bold text-secondary mb-2">$2B+</div>
              <div className="text-white">Total Sales Volume</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-lg border border-secondary">
              <div className="text-4xl font-bold text-secondary mb-2">98%</div>
              <div className="text-white">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
