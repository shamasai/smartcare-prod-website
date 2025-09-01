import { Base_url } from "./BaseUrl";
const handleDoctorsResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      error.message || "Something went wrong with the Doctor API"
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
    console.error("Department Fetch Error:", error.message);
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
      }
    );
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.error("Doctor Slot Fetch Error:", error.message);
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
      }
    );
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.error("Doctor Slot Fetch Error:", error.message);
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
    console.error("Doctor Slot Fetch Error:", error.message);
    throw error;
  }
};

export const placeOrder = async (data) => {
  try {
    const response = await fetch(`${Base_url}/v1/order/add`, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.error("Place Order Error:", error.message);
    throw error;
  }
};

export const GetOrderByUserId = async (id) => {
  try {
    const response = await fetch(
      `${Base_url}/v1/order/order/get?customer_id=${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.error("Order Fetch Error:", error.message);
    throw error;
  }
};

export const GetServicePackages = async () => {
  try {
    const response = await fetch(`${Base_url}/v1/service-packages`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDoctorsResponse(response);
  } catch (error) {
    console.error("Department Fetch Error:", error.message);
    throw error;
  }
};
