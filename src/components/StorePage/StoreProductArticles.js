import Food from "../../images/DogFood.png";
import { Link } from "react-router-dom";
const StoreProductArticlce = () => {
  const foodData = [
    {
      price: "AED 25.00",
      title: "Wishbone Durable Dog Chew Toy",
      weight: "1KG",
    },
    {
      price: "AED 25.00",
      title: "Wishbone Durable Dog Chew Toy",
      weight: "1KG",
    },
    {
      price: "AED 25.00",
      title: "Wishbone Durable Dog Chew Toy",
      weight: "1KG",
    },
    {
      price: "AED 25.00",
      title: "Wishbone Durable Dog Chew Toy",
      weight: "1KG",
    },
  ];
  return (
    <>
      <div className="mt-5" style={{ padding: "0 5%" }}>
        <h2>Related Articles</h2>
        <div className="row row-cols-1 row-cols-md-4 g-4 mt-2">
          {foodData.map((item, index) => (
            <div className="col" key={index}>
              <div className="card border-0">
                <img
                  src={Food}
                  alt=""
                  className="card-img-top foodimg"
                  width="100px"
                />

                <button className="border-0 rounded-5 position-absolute top-50 foodbtn ">
                  Add to Cart
                </button>

                <div className="card-body">
                  <h5 className="card-title">{item.price}</h5>
                  <Link to="/Storeproduct" className="text-decoration-none">
                    <h6 className="card-title text-dark">{item.title}</h6>
                  </Link>
                  <small
                    className="card-text small"
                    style={{ color: "#A3A3A3" }}
                  >
                    {item.weight}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default StoreProductArticlce;
