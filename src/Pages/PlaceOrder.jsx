import React, { useContext, useState } from "react";
import { StoreContext } from "../Context/StoreContext";

const PlaceOrder = () => {
  const { cartItems, food_list } = useContext(StoreContext);

  // calculate subtotal
  const subtotal = food_list.reduce((acc, item) => {
    if (cartItems[item._id] > 0) {
      return acc + item.price * cartItems[item._id];
    }
    return acc;
  }, 0);

  const deliveryFee = subtotal > 0 ? 2 : 0;
  const total = subtotal + deliveryFee;

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order Placed:", { formData, subtotal, deliveryFee, total });
    // Here you can integrate payment or backend API call
  };

  return (
    <div className="px-4 sm:px-6 md:px-[8%] py-8 flex flex-col lg:flex-row gap-10">
      {/* Delivery Information */}
      <form
        onSubmit={handleSubmit}
        className="w-full lg:w-2/3 bg-white shadow rounded p-6"
      >
        <h2 className="text-lg sm:text-xl font-bold mb-6">Delivery Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="First name"
            value={formData.firstName}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last name"
            value={formData.lastName}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Email address"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-4"
          required
        />

        <input
          type="text"
          name="street"
          placeholder="Street"
          value={formData.street}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-4"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <input
            type="text"
            name="zip"
            placeholder="Zip code"
            value={formData.zip}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
        </div>

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-4"
          required
        />

        <button
          type="submit"
          className="mt-6 bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
        >
          PLACE ORDER
        </button>
      </form>

      {/* Cart Totals */}
      <div className="w-full lg:w-1/3 bg-white shadow rounded p-6">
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
        <button
          onClick={handleSubmit}
          className="mt-6 bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 w-full"
        >
          PROCEED TO PAYMENT
        </button>
      </div>
    </div>
  );
};

export default PlaceOrder;
