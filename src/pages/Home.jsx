import { useNavigate } from 'react-router-dom';
import { useScrollAnimation, useCountUp } from '../hooks/useScrollAnimation';
import VideoSection from '../components/home/VideoSection';
import StatsSection from '../components/home/StatsSection';

const Home = () => {
  const navigate = useNavigate();
  const [heroRef, heroVisible] = useScrollAnimation(0.1);
  const [aboutRef, aboutVisible] = useScrollAnimation();
  const [recognizedRef, recognizedVisible] = useScrollAnimation();

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-br from-green-50 via-white to-green-50"
      >
        <div
          className={`max-w-6xl mx-auto text-center space-y-8 transition-all duration-1000 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Logo and Title */}
          <div className="flex flex-col items-center gap-4">
            <img
              src="/assets/logo/biodlogo.png"
              alt="Bio D logo"
              className="h-24 md:h-32 lg:h-40 w-auto"
            />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary">
              Bio D
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl lg:text-4xl font-light italic text-gray-700">
            From <span className="font-semibold text-primary">Agriculture</span> to{' '}
            <span className="font-semibold text-primary">sustainable</span>
            <br />
            <span className="font-semibold text-primary">packaging</span>
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <button
              onClick={() => navigate('/impact')}
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>Learn More</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Feature Tags */}
          <div className="flex flex-wrap justify-center gap-4 pt-8">
            {['Sustainability', 'Innovation', 'Impact'].map((tag) => (
              <span
                key={tag}
                className="px-6 py-2 bg-white border-2 border-primary text-primary rounded-full font-medium text-sm md:text-base shadow-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={aboutRef}
        className="py-20 md:py-32 px-4 bg-white"
      >
        <div
          className={`max-w-5xl mx-auto space-y-8 transition-all duration-1000 ${
            aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-center gap-2 text-xl md:text-2xl text-gray-700">
            <span className="text-primary text-3xl">•</span>
            <span>
              We at <span className="font-bold text-primary">BioD</span>
            </span>
          </div>

          <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 leading-relaxed">
            With a passion for{' '}
            <span className="font-bold text-primary">science and sustainability</span>, We're
            committed to creating innovative materials that reduce waste and protect our planet.
            Together, we're shaping the{' '}
            <span className="font-bold text-primary">future of materials</span> for a more
            sustainable tomorrow.
          </p>

          <p className="text-lg md:text-xl text-gray-600 italic pt-4">
            By combining creativity with eco-innovation, we transform everyday problems into
            planet-friendly solutions and contribute to a greener world.
          </p>

          <div className="pt-6">
            <button
              onClick={() => navigate('/solution')}
              className="px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Recognized By Section */}
      <section
        ref={recognizedRef}
        className="py-20 md:py-32 px-4 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="max-w-6xl mx-auto">
          <div
            className={`flex items-center gap-2 text-xl md:text-2xl text-gray-700 mb-12 justify-center transition-all duration-1000 ${
              recognizedVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-primary text-3xl">•</span>
            <span className="font-medium">Recognized by</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 items-center">
            {[
              { src: '/assets/logo/THUB LOGO.png', alt: 'T-Hub', delay: 0 },
              { src: '/assets/logo/mercedes logo.png', alt: 'Mercedes', delay: 100 },
              { src: '/assets/logo/FFC logo.png', alt: 'The Future Founders Co.', delay: 200 },
              { src: '/assets/logo/samsung logo.png', alt: 'Samsung', delay: 300 },
              { src: '/assets/logo/osg logo.png', alt: 'OSG', delay: 400 },
            ].map((logo, index) => (
              <div
                key={index}
                className={`flex items-center justify-center transition-all duration-1000 ${
                  recognizedVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${logo.delay}ms` }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-16 md:max-h-20 w-auto grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <VideoSection />

      {/* Stats Section */}
      <StatsSection />
    </div>
  );
};

export default Home;
