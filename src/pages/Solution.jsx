import { useNavigate } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useRef, useEffect } from 'react';

const Solution = () => {
  const navigate = useNavigate();
  const [heroRef, heroVisible] = useScrollAnimation(0.1);
  const [imageRef, imageVisible] = useScrollAnimation();
  const videoRef = useRef(null);

  useEffect(() => {
    // Autoplay video when component mounts
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay was prevented
      });
    }
  }, []);

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="min-h-[70vh] flex items-center px-4 py-20 bg-gradient-to-br from-red-50 via-white to-orange-50"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Headline and Metrics */}
            <div
              className={`space-y-8 transition-all duration-1000 ${
                heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                <span className="text-red-600">Plastic coatings</span> look{' '}
                <span className="text-red-600">harmless</span>,<br />
                but they stay <span className="text-red-600">forever!</span>
              </h2>

              <div className="space-y-6 pt-4">
                {/* Metric 1 */}
                <div className="flex items-start gap-4">
                  <div>
                    <div className="text-5xl font-bold text-primary">2.5</div>
                    <div className="text-xl font-bold text-gray-700">BILLION</div>
                    <div className="text-gray-600 mt-2">
                      Plastic‑coated paper cups discarded in India annually.
                    </div>
                  </div>
                </div>

                <div className="h-px bg-gray-300 w-full" />

                {/* Metric 2 */}
                <div>
                  <div className="text-5xl font-bold text-primary">1%</div>
                  <div className="text-gray-600 mt-2">Cups are recycled annually.</div>
                </div>
              </div>
            </div>

            {/* Right: CTA */}
            <div
              className={`flex justify-center lg:justify-end transition-all duration-1000 ${
                heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <button
                onClick={() => navigate('/impact')}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full text-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <span>Learn More</span>
                <span className="text-2xl group-hover:translate-x-1 transition-transform">›</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Image Section */}
      <section ref={imageRef} className="py-20 px-4 bg-white">
        <div
          className={`max-w-7xl mx-auto overflow-hidden rounded-2xl shadow-2xl transition-all duration-1000 ${
            imageVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <img
            src="/assets/logo/solution image part1.png"
            alt="Solution"
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Additional Solution Content */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Solution Image Part 2 */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="/assets/logo/solution image part 2.png"
              alt="Solution Part 2"
              className="w-full h-auto"
            />
          </div>

          {/* Video Section */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <video
              ref={videoRef}
              className="w-full h-auto"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/assets/logo/solution part3 video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Solution Image Part 4 */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="/assets/logo/solution image part 4.png"
              alt="Solution Part 4"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solution;
