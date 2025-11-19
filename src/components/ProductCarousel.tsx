import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import AOS from 'aos';
import 'aos/dist/aos.css';

interface Product {
  image: string;
  title: string;
  price: string;
}

interface ProductCarouselProps {
  id: string;
  title: string;
  products: Product[];
  viewAllLink?: string;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ id, title, products, viewAllLink = '/' }) => {
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 150, // Delay before animation triggers
      delay: 0,
    });
  }, []);

  return (
    <section id={id} className="product-carousel relative overflow-hidden" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="container">
        <div className="d-flex flex-wrap justify-between items-center" style={{ marginBottom: '2.5rem', marginLeft: 0, marginRight: 0 }}>
          <h4 className="uppercase" style={{ fontSize: '1.8rem', fontWeight: 400, fontFamily: 'Marcellus, serif', letterSpacing: '0.02em' }}>{title}</h4>
          <a href={viewAllLink} className="btn-link">View All Products</a>
        </div>
        <div style={{ position: 'relative', marginLeft: 0, marginRight: 0 }}>
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination]}
          slidesPerView={4}
          spaceBetween={20}
          navigation={{
            nextEl: `.${id}-arrow-right`,
            prevEl: `.${id}-arrow-left`,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 20 },
            999: { slidesPerView: 3, spaceBetween: 20 },
            1366: { slidesPerView: 4, spaceBetween: 30 },
          }}
          className="product-swiper open-up"
          data-aos="zoom-out"
        >
            {products.map((product, index) => (
              <SwiperSlide key={index}>
              <div className="product-item image-zoom-effect link-effect">
                <div className="image-holder" style={{ position: 'relative' }}>
                  <a href="/">
                    <img src={product.image} alt="categories" className="product-image img-fluid w-full" />
                  </a>
                  <a href="/" className="btn-icon btn-wishlist">
                    <svg width="24" height="24" viewBox="0 0 24 24">
                      <use xlinkHref="#heart"></use>
                    </svg>
                  </a>
                  <div className="product-content" style={{ paddingTop: '1rem' }}>
                    <h5 className="element-title uppercase text-xl mt-3" style={{ fontSize: '1.4rem', fontWeight: 400, fontFamily: 'Marcellus, serif', marginTop: '0.75rem' }}>
                      <a href="/">{product.title}</a>
                    </h5>
                    <a href="#" className="no-underline link-effect" data-after="Add to cart">
                      <span>{product.price}</span>
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-pagination"></div>
        <div className={`icon-arrow icon-arrow-left ${id}-arrow-left`} style={{ position: 'absolute', left: '-80px', top: '50%', transform: 'translateY(-50%)', zIndex: 8 }}>
          <svg width="50" height="50" viewBox="0 0 24 24">
            <use xlinkHref="#arrow-left"></use>
          </svg>
        </div>
        <div className={`icon-arrow icon-arrow-right ${id}-arrow-right`} style={{ position: 'absolute', right: '-80px', top: '50%', transform: 'translateY(-50%)', zIndex: 8 }}>
          <svg width="50" height="50" viewBox="0 0 24 24">
            <use xlinkHref="#arrow-right"></use>
          </svg>
        </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;

