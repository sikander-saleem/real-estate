import { useState } from 'react';

function Properties() {
  const [filter, setFilter] = useState('all');

  const properties = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Modern Luxury Villa',
      location: 'Beverly Hills, CA',
      price: '$4,500,000',
      beds: 5,
      baths: 4,
      sqft: '4,200',
      type: 'luxury'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Downtown Penthouse',
      location: 'New York, NY',
      price: '$3,200,000',
      beds: 3,
      baths: 3,
      sqft: '2,800',
      type: 'residential'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Beachfront Estate',
      location: 'Miami, FL',
      price: '$6,800,000',
      beds: 6,
      baths: 5,
      sqft: '5,500',
      type: 'luxury'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Suburban Family Home',
      location: 'Austin, TX',
      price: '$850,000',
      beds: 4,
      baths: 3,
      sqft: '3,100',
      type: 'residential'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Commercial Plaza',
      location: 'Chicago, IL',
      price: '$12,500,000',
      beds: 0,
      baths: 8,
      sqft: '15,000',
      type: 'commercial'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Mountain Retreat',
      location: 'Aspen, CO',
      price: '$5,200,000',
      beds: 5,
      baths: 4,
      sqft: '4,800',
      type: 'luxury'
    }
  ];

  const filteredProperties = filter === 'all'
    ? properties
    : properties.filter(prop => prop.type === filter);

  return (
    <section id="properties" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Featured <span className="text-secondary">Properties</span>
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto mb-8">
            Explore our handpicked selection of premium properties
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-secondary text-primary'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              }`}
            >
              All Properties
            </button>
            <button
              onClick={() => setFilter('residential')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'residential'
                  ? 'bg-secondary text-primary'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              }`}
            >
              Residential
            </button>
            <button
              onClick={() => setFilter('luxury')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'luxury'
                  ? 'bg-secondary text-primary'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              }`}
            >
              Luxury
            </button>
            <button
              onClick={() => setFilter('commercial')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'commercial'
                  ? 'bg-secondary text-primary'
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              }`}
            >
              Commercial
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-secondary text-primary px-4 py-2 rounded-lg font-bold">
                  {property.price}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary mb-2">{property.title}</h3>
                <p className="text-text-light mb-4 flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {property.location}
                </p>

                <div className="flex justify-between text-text border-t border-gray-200 pt-4">
                  {property.beds > 0 && (
                    <div className="flex items-center gap-1">
                      <svg
                        className="w-5 h-5 text-secondary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                      <span className="font-semibold">{property.beds}</span> Beds
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-5 h-5 text-secondary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="font-semibold">{property.baths}</span> Baths
                  </div>
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-5 h-5 text-secondary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                    <span className="font-semibold">{property.sqft}</span> sqft
                  </div>
                </div>

                <button className="w-full mt-6 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-secondary hover:text-primary transition-all duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Properties;
