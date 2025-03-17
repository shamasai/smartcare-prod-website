import { useLocation } from "react-router-dom";
const Checkoutpayment = () => {
  const location = useLocation();

  const Credit = location.pathname === "/Checkout" && (
    <div className="d-flex border-bottom pb-2">
      <input type="radio" checked disabled className="rounded-5" />
      <h6 className="ms-2 mt-1 small">Credit Card</h6>
    </div>
  );

  const paypal = location.pathname === "/EmergenCall" && (
    <>
      <div className="row border-bottom pb-2">
        <div className="d-flex col-6">
          <input type="radio" checked className="rounded-5" />
          <h6 className="ms-2 mt-1 small">Credit Card</h6>
        </div>
        <div className="d-flex col-6">
          <input type="radio" className="rounded-5" />
          <h6 className="ms-2 mt-1 small">Paypal</h6>
        </div>
      </div>
    </>
  );
  return (
    <>
      <div>
        {Credit}
        {paypal}
        <div className="row pt-3">
          <div className="col-6">
            <h6 className="small">First Name</h6>
            <input
              type="text"
              className="w-100 border rounded-3"
              style={{
                padding: "0.375rem 2.25rem 0.375rem 0.75rem",
                borderWidth: "2px",
                borderColor: "#007bff",
                outline: "none",
              }}
            />
          </div>
          <div className="col-6">
            <h6 className="small">Last Name</h6>
            <input
              type="text"
              className="w-100 border rounded-3"
              style={{
                padding: "0.375rem 2.25rem 0.375rem 0.75rem",
                borderWidth: "2px",
                borderColor: "#007bff",
                outline: "none",
              }}
            />
          </div>
        </div>
        <div className="row pt-3">
          <div className="col-6">
            <h6 className="small">Card Number</h6>
            <input
              type="text"
              className="w-100 border rounded-3"
              style={{
                padding: "0.375rem 2.25rem 0.375rem 0.75rem",
                borderWidth: "2px",
                borderColor: "#007bff",
                outline: "none",
              }}
            />
          </div>
          <div className="col-3">
            <h6 className="small">Expiration Date</h6>
            <input
              type="text"
              className="w-100 border rounded-3"
              style={{
                padding: "0.375rem 2.25rem 0.375rem 0.75rem",
                borderWidth: "2px",
                borderColor: "#007bff",
                outline: "none",
              }}
            />
          </div>
          <div className="col-3">
            <h6 className="small">CVV</h6>
            <input
              type="text"
              className="w-100 border rounded-3"
              style={{
                padding: "0.375rem 2.25rem 0.375rem 0.75rem",
                borderWidth: "2px",
                borderColor: "#007bff",
                outline: "none",
              }}
            />
          </div>
        </div>
        <div className="row pt-3">
          <div className="col-6">
            <h6 className="small">Email Address</h6>
            <input
              type="text"
              className="w-100 border rounded-3"
              style={{
                padding: "0.375rem 2.25rem 0.375rem 0.75rem",
                borderWidth: "2px",
                borderColor: "#007bff",
                outline: "none",
              }}
            />
          </div>
          <div className="col-6">
            <h6 className="small">Postal Code </h6>
            <input
              type="text"
              className="w-100 border rounded-3"
              style={{
                padding: "0.375rem 2.25rem 0.375rem 0.75rem",
                borderWidth: "2px",
                borderColor: "#007bff",
                outline: "none",
              }}
            />
          </div>
        </div>
        <div className="pt-3 d-flex justify-content-end">
          <button
            className="border-0 rounded-5 px-4 p-2 d-"
            style={{
              backgroundColor: "#E0D9FA",
              fontFamily: "black",
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </>
  );
};
export default Checkoutpayment;
