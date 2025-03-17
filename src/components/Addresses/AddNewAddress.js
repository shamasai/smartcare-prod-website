const AddNewAddress = () => {
  return (
    <>
      <div
        style={{ margin: "0 5%", width: "45%", backgroundColor: "#F4F4F5" }}
        className="mt-5"
      >
        <div className="p-5">
          <label style={{ fontFamily: "black" }} className="small">
            First Name
          </label>{" "}
          <br />
          <input
            type="text"
            className="w-100 border rounded-3 mt-2"
            placeholder="Enter your first name"
            style={{
              padding: "0.375rem 2.25rem 0.375rem 0.75rem",
              borderWidth: "2px",
              borderColor: "#007bff",
              outline: "none",
            }}
          />
          <br />
          <label style={{ fontFamily: "black" }} className="mt-2 small">
            Last Name
          </label>
          <br />
          <input
            type="text"
            className="w-100 border rounded-3 mt-2"
            placeholder="Enter your last name"
            style={{
              padding: "0.375rem 2.25rem 0.375rem 0.75rem",
              borderWidth: "2px",
              borderColor: "#007bff",
              outline: "none",
            }}
          />
          <br />
          <label style={{ fontFamily: "black" }} className="mt-2 small">
            Phone Number
          </label>
          <br />
          <input
            type="number"
            className="w-100 border rounded-3 mt-2"
            placeholder="Enter your phone number"
            style={{
              padding: "0.375rem 2.25rem 0.375rem 0.75rem",
              borderWidth: "2px",
              borderColor: "#007bff",
              outline: "none",
            }}
          />
          <br />
          <label style={{ fontFamily: "black" }} className="mt-2 small">
            Apartment / Villa Number
          </label>
          <br />
          <input
            type="text"
            className="w-100 border rounded-3 mt-2"
            style={{
              padding: "0.375rem 2.25rem 0.375rem 0.75rem",
              borderWidth: "2px",
              borderColor: "#007bff",
              outline: "none",
            }}
          />
          <br />
          <label style={{ fontFamily: "black" }} className="mt-2 small">
            Address
          </label>
          <br />
          <input
            type="text"
            className="w-100 border rounded-3 mt-2"
            style={{
              padding: "0.375rem 2.25rem 0.375rem 0.75rem",
              borderWidth: "2px",
              borderColor: "#007bff",
              outline: "none",
            }}
          />
          <br />
          <label style={{ fontFamily: "black" }} className="mt-2 small">
            City
          </label>
          <br />
          <input
            type="text"
            className="w-100 border rounded-3 mt-2"
            style={{
              padding: "0.375rem 2.25rem 0.375rem 0.75rem",
              borderWidth: "2px",
              borderColor: "#007bff",
              outline: "none",
            }}
          />
          <br />
          <button
            className="border-0 rounded-5 px-4 py-2 mt-3 small"
            style={{ fontFamily: "black", backgroundColor: "#E0D9FA" }}
          >
            Save Address
          </button>
        </div>
      </div>
    </>
  );
};

export default AddNewAddress;
