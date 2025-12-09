function Services() {
  const services = [
    {
      icon: '🏠',
      title: 'Residential Sales',
      description: 'Find your perfect home from our extensive portfolio of residential properties across prime locations.'
    },
    {
      icon: '🏢',
      title: 'Commercial Properties',
      description: 'Invest in premium commercial real estate opportunities with high returns and strategic locations.'
    },
    {
      icon: '💎',
      title: 'Luxury Estates',
      description: 'Exclusive access to luxury properties and estates that define sophisticated living.'
    },
    {
      icon: '💼',
      title: 'Investment Consulting',
      description: 'Expert guidance on property investments with market analysis and ROI projections.'
    },
    {
      icon: '📊',
      title: 'Property Management',
      description: 'Comprehensive property management services to maximize your real estate investments.'
    },
    {
      icon: '🔑',
      title: 'Relocation Services',
      description: 'Seamless relocation assistance for individuals and families moving across the country.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our <span className="text-secondary">Services</span>
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto">
            Comprehensive real estate solutions tailored to your unique needs and goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-b-4 border-secondary"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-text-light">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
