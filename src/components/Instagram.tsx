import React from 'react';

const Instagram: React.FC = () => {
  const instaImages = [
    '/images/insta-item1.jpg',
    '/images/insta-item2.jpg',
    '/images/insta-item3.jpg',
    '/images/insta-item4.jpg',
    '/images/insta-item5.jpg',
    '/images/insta-item6.jpg',
  ];

  return (
    <section className="instagram relative">
      <div className="d-flex justify-center w-full absolute bottom-0 z-[1]">
        <a href="https://www.instagram.com/templatesjungle/" className="btn btn-dark px-5">
          Follow us on Instagram
        </a>
      </div>
      <div className="row g-0">
        {instaImages.map((image, index) => (
          <div key={index} className="col-6 col-sm-4 col-md-2">
            <div className="insta-item relative mb-5">
              <a href="https://www.instagram.com/templatesjungle/" target="_blank" rel="noopener noreferrer">
                <img src={image} alt="instagram" className="insta-image img-fluid w-full" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Instagram;

