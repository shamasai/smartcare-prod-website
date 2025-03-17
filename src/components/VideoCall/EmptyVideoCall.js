import EmptyVideo from "../../images/Empty Video.png";
const EmptyVideoCall = () => {
  return (
    <>
      <div className="mt-1">
        <div
          className="container-fluid p-5"
          style={{ backgroundColor: "#E4E4E7" }}
        >
          <div className="container-fluid d-flex justify-content-center align-items-center flex-column">
            <img src={EmptyVideo} alt="" height="40px" />
            <p className="w-100 text-center mt-3">
              You currently don’t have any appointments today
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default EmptyVideoCall;