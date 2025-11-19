import React, { useState } from 'react';
import SVGSprites from './components/SVGSprites';
import Preloader from './components/Preloader';
import SearchPopup from './components/SearchPopup';
import CartOffcanvas from './components/CartOffcanvas';
import Header from './components/Header';
import Billboard from './components/Billboard';
import Features from './components/Features';
import Categories from './components/Categories';
import ProductCarousel from './components/ProductCarousel';
import Collection from './components/Collection';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import LogoBar from './components/LogoBar';
import Newsletter from './components/Newsletter';
import Instagram from './components/Instagram';
import Footer from './components/Footer';

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const newArrivals = [
    { image: '/images/product-item-1.jpg', title: 'Dark florish onepiece', price: '$95.00' },
    { image: '/images/product-item-2.jpg', title: 'Baggy Shirt', price: '$55.00' },
    { image: '/images/product-item-3.jpg', title: 'Cotton off-white shirt', price: '$65.00' },
    { image: '/images/product-item-4.jpg', title: 'Crop sweater', price: '$50.00' },
    { image: '/images/product-item-10.jpg', title: 'Crop sweater', price: '$70.00' },
  ];

  const bestSellers = [
    { image: '/images/product-item-4.jpg', title: 'Dark florish onepiece', price: '$95.00' },
    { image: '/images/product-item-3.jpg', title: 'Baggy Shirt', price: '$55.00' },
    { image: '/images/product-item-5.jpg', title: 'Cotton off-white shirt', price: '$65.00' },
    { image: '/images/product-item-6.jpg', title: 'Handmade crop sweater', price: '$50.00' },
    { image: '/images/product-item-9.jpg', title: 'Dark florish onepiece', price: '$70.00' },
    { image: '/images/product-item-10.jpg', title: 'Cotton off-white shirt', price: '$70.00' },
  ];

  const relatedProducts = [
    { image: '/images/product-item-5.jpg', title: 'Dark florish onepiece', price: '$95.00' },
    { image: '/images/product-item-6.jpg', title: 'Baggy Shirt', price: '$55.00' },
    { image: '/images/product-item-7.jpg', title: 'Cotton off-white shirt', price: '$65.00' },
    { image: '/images/product-item-8.jpg', title: 'Handmade crop sweater', price: '$50.00' },
    { image: '/images/product-item-1.jpg', title: 'Handmade crop sweater', price: '$70.00' },
  ];

  return (
    <div className="homepage">
      <SVGSprites />
      <Preloader />
      <SearchPopup isVisible={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartOffcanvas isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Header
        onSearchClick={() => setIsSearchOpen(true)}
        onCartClick={() => setIsCartOpen(true)}
      />
      <Billboard />
      <Features />
      <Categories />
      <ProductCarousel
        id="new-arrival"
        title="Our New Arrivals"
        products={newArrivals}
      />
      <Collection />
      <ProductCarousel
        id="best-sellers"
        title="Best Selling Items"
        products={bestSellers}
      />
      <VideoSection />
      <Testimonials />
      <ProductCarousel
        id="related-products"
        title="You May Also Like"
        products={relatedProducts}
      />
      <Blog />
      <LogoBar />
      <Newsletter />
      <Instagram />
      <Footer />
    </div>
  );
}

export default App;

