import React, { useContext } from 'react'
import { StoreContext } from '../Context/StoreContext'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, food_list, removeFromCart } = useContext(StoreContext);
  const navigate = useNavigate();

  // Calculate subtotal
  const subtotal = food_list.reduce((acc, item) => {
    if (cartItems[item._id] > 0) {
      return acc + item.price * cartItems[item._id];
    }
    return acc;
  }, 0);

  const deliveryFee = subtotal > 0 ? 2 : 0; 
  const total = subtotal + deliveryFee;

  return (
    <div className="px-4 sm:px-6 md:px-[8%] py-8">
      {/* Cart Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="text-left p-2 text-sm sm:text-base">Image</th>
              <th className="text-left p-2 text-sm sm:text-base">Title</th>
              <th className="text-left p-2 text-sm sm:text-base">Price</th>
              <th className="text-left p-2 text-sm sm:text-base">Quantity</th>
              <th className="text-left p-2 text-sm sm:text-base">Total</th>
              <th className="text-left p-2 text-sm sm:text-base">Remove</th>
            </tr>
          </thead>
          <tbody>
            {food_list.map((item) => {
              if (cartItems[item._id] > 0) {
                return (
                  <tr key={item._id} className="border-b hover:bg-gray-50">
                    <td className="p-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded"
                      />
                    </td>
                    <td className="p-2 text-sm sm:text-base">{item.name}</td>
                    <td className="p-2 text-sm sm:text-base">₹{item.price}</td>
                    <td className="p-2 text-sm sm:text-base">{cartItems[item._id]}</td>
                    <td className="p-2 text-sm sm:text-base">₹{item.price * cartItems[item._id]}</td>
                    <td className="p-2">
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-red-500 font-bold"
                      >
                        X
                      </button>
                    </td>
                  </tr>
                );
              }
              return null;
            })}
          </tbody>
        </table>
      </div>

      {/* Cart Totals + Promo Code */}
      <div className="flex flex-col lg:flex-row justify-between mt-10 gap-10">
        {/* Cart Totals */}
        <div className="w-full lg:w-1/2 bg-white shadow rounded p-4">
          <h2 className="text-lg sm:text-xl font-bold mb-4">Cart Totals</h2>
          <div className="flex justify-between py-2 border-b text-sm sm:text-base">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between py-2 border-b text-sm sm:text-base">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          <div className="flex justify-between py-2 font-bold text-sm sm:text-base">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <button onClick={() => navigate("/order")} className="mt-4 bg-orange-500 text-white px-4 sm:px-6 py-2 rounded hover:bg-orange-600 w-full sm:w-auto">
            PROCEED TO CHECKOUT
          </button>
        </div>

        {/* Promo Code */}
        <div className="w-full lg:w-1/2 bg-white shadow rounded p-4">
          <p className="mb-2 font-semibold text-sm sm:text-base">
            If you have a promo code, enter it here
          </p>
          <div className="flex flex-col sm:flex-row">
            <input
              type="text"
              placeholder="Promo code"
              className="border p-2 flex-1 rounded-t sm:rounded-l sm:rounded-tr-none bg-gray-100"
            />
            <button className="bg-black text-white px-4 py-2 sm:px-6 rounded-b sm:rounded-r sm:rounded-bl-none">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
