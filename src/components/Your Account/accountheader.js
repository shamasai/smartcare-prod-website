import { Link } from "react-router-dom";
import { useState } from "react";
const Accountheader = () => {
  const [selectedService, setSelectedService] = useState("");
  const handleServiceSelection = (service) => {
    setSelectedService(service);
  };
  return (
    <>
      <div
        className="border-bottom pb-2 pt-1 accountheader"
      >
        <Link
          to={`/Services?service=${
            selectedService === "Grooming" ? "" : "Grooming"
          }`}
          onClick={() => {
            if (selectedService === "Grooming") {
              handleServiceSelection("Grooming");
            }
          }}
        >
          <button className="productbtn0 border-0 rounded-3 px-3">
            Grooming
          </button>
        </Link>
        <Link
          to={`/Services?service=${
            selectedService === "Veterinary" ? "" : "Veterinary"
          }`}
          onClick={() => {
            if (selectedService === "Veterinary") {
              handleServiceSelection("Veterinary");
            }
          }}
        >
          <button className="productbtn1 border-0 rounded-3 px-3 ms-2">
            Veterinary
          </button>
        </Link>
        <Link
        to="/Store"
          // to={`/Services?service=${selectedService === "Shop" ? "" : "Shop"}`}
          // onClick={() => {
          //   if (selectedService === "Shop") {
          //     handleServiceSelection("Shop");
          //   }
          // }}
        >
          <button className="productbtn2 border-0 rounded-3 px-3 ms-2">
            Shop
          </button>
        </Link>
        <Link to="/PetRelocation">
          <button className="productbtn3 border-0 rounded-3 px-3 ms-2">
            Pet Relocation
          </button>
        </Link>
        <button className="productbtn4 border-0 rounded-3 px-3 ms-2">
          Pet Adoption
        </button>
      </div>
    </>
  );
};

export default Accountheader;
