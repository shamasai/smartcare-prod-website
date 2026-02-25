import { Base_url } from "./BaseUrl";
const handleDoctorsResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      error.message || "Something went wrong with the Doctor API",
    );
  }
  return await response.json();
};

export const GetDoctors = async () => {
  try {
    const response = await fetch(`${Base_url}/v1/doctor/get-all`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

// Gent Doctor Slots
export const GetDoctorSlots = async (id, date) => {
  try {
    const response = await fetch(
      `${Base_url}/v1/doctor/get-slot-by-date?docId=${id}&date=${date}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("Doctor Slot Fetch Error:", error.message);
    throw error;
  }
};

export const GetClinicSlots = async (date) => {
  try {
    const response = await fetch(
      `${Base_url}/v1/doctor/get-clinic-slot-by-date?date=${date}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("Doctor Slot Fetch Error:", error.message);
    throw error;
  }
};

export const CreateCard = async (data) => {
  try {
    const response = await fetch(`${Base_url}/v1/cart/add`, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("Doctor Slot Fetch Error:", error.message);
    throw error;
  }
};

export const placeOrder = async (data) => {
  try {
    const response = await fetch(
      `https://ucexternalapi-test.uniteemr.org/gateway/createappointment`,
      {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify(data),
      },
    );
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("Place Order Error:", error.message);
    throw error;
  }
};

export const GetOrderByUserId = async (id) => {
  const today = new Date().toISOString().slice(0, 10).split('-').reverse().join('-');
  try {
    const response = await fetch(
      `https://ucexternalapi-test.uniteemr.org/gateway/getallappointments?clinic_id=DHA-F-5803102&from_date=01-01-2026&to_date=${today}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      },
    );
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("Order Fetch Error:", error.message);
    throw error;
  }
};

export const GetServicePackages = async () => {
  try {
    const response = await fetch(`${Base_url}/v1/clinicsoft/packages`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetLabPackages = async () => {
  try {
    const response = await fetch(`${Base_url}/v1/clinicsoft/lab/packages`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.log("lab packages Fetch Error:", error.message);
    throw error;
  }
};
