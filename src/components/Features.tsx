import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Features: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
      offset: 150, // Delay before animation triggers
      delay: 0,
    });
  }, []);

  const features = [
    { icon: 'calendar', title: 'Book An Appointment', description: 'At imperdiet dui accumsan sit amet nulla risus est ultricies quis.' },
    { icon: 'shopping-bag', title: 'Pick Up In Store', description: 'At imperdiet dui accumsan sit amet nulla risus est ultricies quis.' },
    { icon: 'gift', title: 'Special Packaging', description: 'At imperdiet dui accumsan sit amet nulla risus est ultricies quis.' },
    { icon: 'arrow-cycle', title: 'Free Global Returns', description: 'At imperdiet dui accumsan sit amet nulla risus est ultricies quis.' },
  ];

  return (
    <section className="features" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="container">
        <div className="row" style={{ display: 'flex', flexWrap: 'wrap', marginLeft: '-1.5rem', marginRight: '-1.5rem' }}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="col-md-3 feature-item" 
              data-aos="fade-in" 
              data-aos-delay={index * 300}
              style={{ 
                flex: '0 0 25%', 
                maxWidth: '25%', 
                paddingLeft: '1.5rem', 
                paddingRight: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              <div style={{ width: '100%', paddingTop: '2rem', paddingBottom: '2rem', textAlign: 'center' }}>
                <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg 
                    width="38" 
                    height="38" 
                    viewBox="0 0 24 24" 
                    style={{ 
                      color: '#666',
                      stroke: 'currentColor',
                      fill: 'none'
                    }}
                  >
                    <use xlinkHref={`#${feature.icon}`}></use>
                  </svg>
                </div>
                <h4 
                  className="element-title" 
                  style={{ 
                    marginBottom: '1rem', 
                    fontWeight: 400, 
                    letterSpacing: '0.05em',
                    color: '#111',
                    textTransform: 'none',
                    fontFamily: 'Marcellus, serif',
                    textAlign: 'center'
                  }}
                >
                  {feature.title}
                </h4>
                <p style={{ 
                  color: '#8f8f8f', 
                  lineHeight: '1.7', 
                  margin: 0,
                  fontFamily: 'inherit',
                  textAlign: 'center'
                }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

