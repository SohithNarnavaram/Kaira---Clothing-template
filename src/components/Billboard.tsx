import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Billboard: React.FC = () => {
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 150, // Delay before animation triggers
      delay: 0,
    });
  }, []);

  const banners = [
    { image: '/images/banner-image-6.jpg', title: 'Soft leather jackets', description: 'Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipiscing elit.' },
    { image: '/images/banner-image-1.jpg', title: 'Soft leather jackets', description: 'Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipiscing elit.' },
    { image: '/images/banner-image-2.jpg', title: 'Soft leather jackets', description: 'Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipiscing elit.' },
    { image: '/images/banner-image-3.jpg', title: 'Soft leather jackets', description: 'Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipiscing elit.' },
    { image: '/images/banner-image-4.jpg', title: 'Out crop sweater', description: 'Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipiscing elit.' },
    { image: '/images/banner-image-5.jpg', title: 'Soft leather jackets', description: 'Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipiscing elit.' },
  ];

  return (
    <section id="billboard" className="bg-light" style={{ backgroundColor: '#F1F1F0', paddingTop: '3rem', paddingBottom: '3rem', overflow: 'visible' }}>
      <div className="container" style={{ position: 'relative', overflow: 'visible' }}>
        <div className="row justify-center" style={{ marginBottom: '1.5rem', marginLeft: 0, marginRight: 0, width: '100%' }}>
          <div style={{ width: '100%', textAlign: 'center' }}>
            <h1 className="section-title text-center" data-aos="fade-up" style={{ fontSize: '4.5rem', marginTop: 0, marginBottom: '0.75rem', fontFamily: 'Marcellus, serif', fontWeight: 400, letterSpacing: '0.02em', width: '100%', color: '#111' }}>New Collections</h1>
            <div style={{ margin: '0 auto', maxWidth: '700px', paddingTop: '0', paddingLeft: '1rem', paddingRight: '1rem' }} data-aos="fade-up" data-aos-delay="300">
              <p style={{ color: '#8f8f8f', fontSize: '18px', lineHeight: '1.5', margin: 0, textAlign: 'center' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptas ut dolorum consequuntur, adipisci repellat! Eveniet commodi voluptatem voluptate, eum minima, in suscipit explicabo voluptatibus harum, quibusdam ex repellat eaque!</p>
            </div>
          </div>
        </div>
        <div className="row" style={{ position: 'relative', marginTop: '2rem', marginLeft: 0, marginRight: 0, overflow: 'visible' }}>
          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination]}
            slidesPerView={3}
            spaceBetween={80}
            speed={700}
            loop={true}
            navigation={{
              nextEl: '.billboard-arrow-right',
              prevEl: '.billboard-arrow-left',
            }}
            pagination={{ clickable: true, el: '.billboard-pagination' }}
            breakpoints={{
              300: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 30 },
              1200: { slidesPerView: 3, spaceBetween: 80 },
            }}
            className="main-swiper"
            style={{ paddingTop: '1rem', paddingBottom: '1rem', width: '100%' }}
            data-aos="fade-up"
            data-aos-delay="600"
          >
            {banners.map((banner, index) => (
              <SwiperSlide key={index} style={{ padding: 0 }}>
                <div className="banner-item image-zoom-effect" style={{ width: '100%', padding: 0 }}>
                  <div className="image-holder" style={{ width: '100%', padding: 0, margin: 0 }}>
                    <a href="#" style={{ display: 'block', width: '100%' }}>
                      <img src={banner.image} alt="product" className="img-fluid w-full" style={{ width: '100%', height: 'auto', display: 'block', padding: 0, margin: 0 }} />
                    </a>
                  </div>
                  <div className="banner-content" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
                    <h5 className="element-title text-uppercase" style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 400, letterSpacing: '0.1em' }}>
                      <a href="/" className="item-anchor">{banner.title}</a>
                    </h5>
                    <p style={{ marginBottom: '1.25rem', fontSize: '0.95rem', lineHeight: '1.7', color: '#666' }}>{banner.description}</p>
                    <div className="btn-left" style={{ marginTop: '0.75rem' }}>
                      <a href="#" className="btn-link text-sm uppercase item-anchor no-underline">
                        Discover Now
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination billboard-pagination"></div>
          <div className="icon-arrow icon-arrow-left billboard-arrow-left" style={{ position: 'absolute', left: '-80px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
            <svg width="50" height="50" viewBox="0 0 24 24">
              <use xlinkHref="#arrow-left"></use>
            </svg>
          </div>
          <div className="icon-arrow icon-arrow-right billboard-arrow-right" style={{ position: 'absolute', right: '-80px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
            <svg width="50" height="50" viewBox="0 0 24 24">
              <use xlinkHref="#arrow-right"></use>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Billboard;

