import React, { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import FoodItem from "./FoodItem";

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  return (
    <div className= "my-10">
      {/* Title */}
      <div className="pb-6">
        <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-center md:text-left">
          Top dishes near you
        </p>
      </div>

      {/* Food Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
        {food_list.map((item) => {

          if(category === "All" || category === item.category  ){
            return (
            <FoodItem
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            description={item.description}
            image={item.image}
          />)
          }
          
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
