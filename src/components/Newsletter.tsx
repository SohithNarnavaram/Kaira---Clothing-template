import React, { useState } from 'react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section
      className="newsletter bg-light"
      style={{ background: 'url(/images/pattern-bg.png) no-repeat' }}
    >
      <div className="container">
        <div className="row justify-center">
          <div className="col-md-8 py-5 my-5">
            <div className="subscribe-header text-center pb-3">
              <h3 className="section-title uppercase">Sign Up for our newsletter</h3>
            </div>
            <form id="form" className="d-flex flex-wrap gap-2" onSubmit={handleSubmit}>
              <input
                type="text"
                name="email"
                placeholder="Your Email Addresss"
                className="form-control form-control-lg flex-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn-dark btn-lg uppercase w-full" type="submit">
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

