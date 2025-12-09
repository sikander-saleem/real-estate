function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About <span className="text-secondary">PrimeEstate</span>
            </h2>
            <p className="text-lg text-text-light mb-4">
              With over 15 years of experience in the luxury real estate market, PrimeEstate has become
              the most trusted name in property sales and acquisitions across the United States.
            </p>
            <p className="text-lg text-text-light mb-6">
              Our team of expert agents specializes in residential, commercial, and luxury properties,
              ensuring every client finds their perfect match. We pride ourselves on personalized service,
              market expertise, and delivering results that exceed expectations.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span className="text-text">Licensed & Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span className="text-text">Award-Winning Team</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span className="text-text">24/7 Support</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Luxury Real Estate"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-secondary text-primary p-6 rounded-lg shadow-xl">
              <div className="text-3xl font-bold">15+</div>
              <div className="font-semibold">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
