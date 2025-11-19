import React, { useEffect, useState } from 'react';

const Preloader: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${loaded ? 'loaded' : ''}`}></div>
  );
};

export default Preloader;

