import React from 'react';

const LogoBar: React.FC = () => {
  const logos = [
    '/images/logo1.png',
    '/images/logo2.png',
    '/images/logo3.png',
    '/images/logo4.png',
    '/images/logo5.png',
  ];

  return (
    <section className="logo-bar py-5 my-5">
      <div className="container">
        <div className="row">
          <div className="logo-content d-flex flex-wrap justify-between">
            {logos.map((logo, index) => (
              <img key={index} src={logo} alt="logo" className="logo-image img-fluid" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoBar;

