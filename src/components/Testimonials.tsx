import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const Testimonials: React.FC = () => {
  const swiperRef = useRef<any>(null);

  const testimonials = [
    { text: '"More than expected crazy soft, flexible and best fitted white simple denim shirt."', author: 'casual way' },
    { text: '"Best fitted white denim shirt more than expected crazy soft, flexible', author: 'uptop' },
    { text: '"Best fitted white denim shirt more white denim than expected flexible crazy soft."', author: 'Denim craze' },
    { text: '"Best fitted white denim shirt more than expected crazy soft, flexible', author: 'uptop' },
  ];

  return (
    <section className="testimonials py-5 bg-light">
      <div className="section-header text-center mt-5">
        <h3 className="section-title" style={{ fontSize: '1em', fontWeight: 700, lineHeight: 1 }}>WE LOVE GOOD COMPLIMENT</h3>
      </div>
      <Swiper
        ref={swiperRef}
        modules={[EffectCoverflow, Pagination]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        slidesPerView="auto"
        coverflowEffect={{
          fade: true,
        }}
        pagination={{
          el: '.testimonial-swiper-pagination',
          clickable: true,
        }}
        className="testimonial-swiper overflow-hidden my-5"
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index} style={{ width: '42%', opacity: 0.2 }}>
            <div className="testimonial-item text-center">
              <blockquote style={{ fontSize: '2.5em', margin: 0 }}>
                <p style={{ margin: 0 }}>{testimonial.text}</p>
                <div className="review-title uppercase" style={{ fontSize: '14px', marginTop: '1rem' }}>{testimonial.author}</div>
              </blockquote>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="testimonial-swiper-pagination d-flex justify-center mb-5"></div>
    </section>
  );
};

export default Testimonials;

