import React from 'react';

const Collection: React.FC = () => {
  return (
    <section className="collection bg-light relative py-5" style={{ backgroundColor: '#F1F1F0' }}>
      <div className="container">
        <div className="row" style={{ position: 'relative' }}>
          <div className="title-xlarge uppercase txt-fx domino" style={{ fontSize: 'calc(2rem + 10vw)', fontFamily: 'Marcellus, serif', color: '#d1d5db', position: 'absolute', top: '-40px', left: 0, zIndex: 0 }}>Collection</div>
          <div className="collection-item d-flex flex-wrap my-5" style={{ marginTop: '3rem', marginBottom: '3rem' }}>
            <div className="col-md-6 column-container">
              <div className="image-holder">
                <img src="/images/single-image-2.jpg" alt="collection" className="product-image img-fluid w-full" />
              </div>
            </div>
            <div className="col-md-6 column-container bg-white">
              <div className="collection-content p-5 m-0 m-md-5">
                <h3 className="element-title uppercase">Classic winter collection</h3>
                <p>Dignissim lacus, turpis ut suspendisse vel tellus. Turpis purus, gravida orci, fringilla a. Ac sed eu
                  fringilla odio mi. Consequat pharetra at magna imperdiet cursus ac faucibus sit libero. Ultricies quam
                  nunc, lorem sit lorem urna, pretium aliquam ut. In vel, quis donec dolor id in. Pulvinar commodo mollis
                  diam sed facilisis at cursus imperdiet cursus ac faucibus sit faucibus sit libero.</p>
                <a href="#" className="btn btn-dark uppercase mt-3">Shop Collection</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collection;

