import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Categories: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 150, // Delay before animation triggers
      delay: 0,
    });
  }, []);

  const categories = [
    { image: '/images/cat-item1.jpg', title: 'Shop for men' },
    { image: '/images/cat-item2.jpg', title: 'Shop for women' },
    { image: '/images/cat-item3.jpg', title: 'Shop accessories' },
  ];

  return (
    <section className="categories overflow-hidden">
      <div className="container">
        <div className="open-up" data-aos="zoom-out">
          <div className="row">
            {categories.map((category, index) => (
              <div key={index} className="col-md-4">
                <div className="cat-item image-zoom-effect">
                  <div className="image-holder">
                    <a href="/">
                      <img src={category.image} alt="categories" className="product-image img-fluid w-full" />
                    </a>
                  </div>
                  <div className="category-content">
                    <div className="product-button">
                      <a href="/" className="btn btn-common uppercase">{category.title}</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;

