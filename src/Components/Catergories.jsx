import React from "react";
import { categories } from "../assets/assets";
// import { useAppContext } from "../context/AppContext";
import { useAppContext } from "../Context/AppContext";

const Catergories = () => {
  const { navigate } = useAppContext();
  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Catergories</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-6">
        {categories.map((catergory, index) => (
          <div
            key={index}
            className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center"
            style={{ backgroundColor: catergory.bgColor }}
            onClick={() => {
              navigate(`/products/${catergory.path.toLowerCase()}`);
              scrollTo(0, 0);
            }}
          >
            <img
              src={catergory.image}
              alt={catergory.text}
              className="group-hover:scale-108 transition max-w-28"
            />
            <p className="text-sm font-medium">{catergory.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catergories;
