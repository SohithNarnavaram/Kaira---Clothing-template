import React from 'react';

interface CartItem {
  name: string;
  description: string;
  price: string;
}

interface CartOffcanvasProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartOffcanvas: React.FC<CartOffcanvasProps> = ({ isOpen, onClose }) => {
  const cartItems: CartItem[] = [
    { name: 'Growers cider', description: 'Brief description', price: '$12' },
    { name: 'Fresh grapes', description: 'Brief description', price: '$8' },
    { name: 'Heinz tomato ketchup', description: 'Brief description', price: '$5' },
  ];

  const total = cartItems.reduce((sum, item) => sum + parseInt(item.price.replace('$', '')), 0);

  return (
    <div
      className={`offcanvas offcanvas-end ${isOpen ? 'show' : ''}`}
      style={{ visibility: isOpen ? 'visible' : 'hidden' }}
      tabIndex={-1}
      id="offcanvasCart"
      aria-labelledby="My Cart"
    >
      <div className="offcanvas-header justify-center">
        <button
          type="button"
          className="btn-close"
          onClick={onClose}
          aria-label="Close"
        ></button>
      </div>
      <div className="offcanvas-body">
        <div className="order-md-last">
          <h4 className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-primary">Your cart</span>
            <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
          </h4>
          <ul className="list-group mb-3">
            {cartItems.map((item, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 className="my-0">{item.name}</h6>
                  <small className="text-body-secondary">{item.description}</small>
                </div>
                <span className="text-body-secondary">{item.price}</span>
              </li>
            ))}
            <li className="list-group-item d-flex justify-content-between">
              <span>Total (USD)</span>
              <strong>${total}</strong>
            </li>
          </ul>

          <button className="w-100 btn btn-primary btn-lg" type="submit">
            Continue to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartOffcanvas;

