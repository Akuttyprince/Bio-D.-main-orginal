import { useRef, useState, useEffect } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const VideoSection = () => {
  const [sectionRef, sectionVisible] = useScrollAnimation();
  const videoRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleHover = () => {
      if (isHovering) {
        video.muted = !audioEnabled;
        if (audioEnabled) video.volume = 0.7;
        video.play().catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
      } else {
        video.pause();
      }
    };

    handleHover();
  }, [isHovering, audioEnabled]);

  const enableAudio = () => {
    setAudioEnabled(true);
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2
          className={`text-4xl md:text-5xl font-bold text-center text-primary mb-12 transition-all duration-1000 ${
            sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          A Closer Look!
        </h2>

        <div
          className={`relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-1000 ${
            sectionVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onClick={enableAudio}
        >
          <video
            ref={videoRef}
            className="w-full aspect-video object-cover"
            playsInline
            muted
            controls
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            onContextMenu={(e) => e.preventDefault()}
            poster="/assets/logo/video-thumb.jpg"
          >
            <source src="/assets/logo/BioD Video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
