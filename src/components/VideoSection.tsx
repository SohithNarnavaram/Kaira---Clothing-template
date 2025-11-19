import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const VideoSection: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 150, // Delay before animation triggers
      delay: 0,
    });
  }, []);

  return (
    <section className="video py-5 overflow-hidden">
      <div className="container-fluid">
        <div className="row">
          <div className="video-content open-up" data-aos="zoom-out">
            <div className="video-bg">
              <img src="/images/video-image.jpg" alt="video" className="video-image img-fluid w-full" />
            </div>
            <div className="video-player" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <a className="youtube" href="https://www.youtube.com/embed/pjtsGzQjFM4" style={{ position: 'relative' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" style={{ color: '#fff', position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, margin: 'auto', zIndex: 2 }}>
                  <use xlinkHref="#play"></use>
                </svg>
                <img src="/images/text-pattern.png" alt="pattern" className="text-rotate" style={{ width: '200px', height: '200px' }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;

