import Checkoutpayment from "../Checkout/Checkoutpayment";
import { Accordion } from "react-bootstrap";

const EmergencyCallPayment = () => {
  return (
    <>
      <Accordion defaultActiveKey="1" flush className="border">
        <Accordion.Item eventKey="1">
          <Accordion.Header>Payment Method</Accordion.Header>
          <Accordion.Body style={{ Height: "auto" }}>
            <Checkoutpayment />
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </>
  );
};
export default EmergencyCallPayment;
