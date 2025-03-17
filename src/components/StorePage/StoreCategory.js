import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { commonHeaders,petSetUrl } from "../utils";
const StoreCategory = () => {
  const { id } = useParams();
  const [Categories, setCategories] = useState([]);
  useEffect(() => {
    const Api = `${petSetUrl}/v1/store/tag/store/subtag?sid=${id}&cid=05f8383d-33d5-4c62-9ba6-c054f9ebb6ae`;
    const requestOptions = {
      method: "GET",
      headers: commonHeaders,
    };
    fetch(Api, requestOptions)
      .then((response) => {
        return response.json();
      })
      .then((responseData) => {
        setCategories(responseData.data);
      })
      .catch((error) => {
        console.error("Error fetching store data from the API:", error);
      });
  }, [id]);
  return (
    <>
      <div className="card ps-3 pt-3">
        <h4 className="mb-3">Category</h4>
        {Categories ? (
          Categories.length > 0 ? (
            Categories.map((item, index) => <p key={index}>{item.des}</p>)
          ) : (
            <p>No categories</p>
          )
        ) : (
          <p>No categories</p>
        )}
      </div>
    </>
  );
};

export default StoreCategory;
