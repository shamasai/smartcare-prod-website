import { Base_url } from "./BaseUrl";
import { unite_Base_url } from "./BaseUrl";
const handleDepartmentsResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Something went wrong with the Order API");
  }
  return await response.json();
};

export const GetDepartments = async () => {
  try {
    const response = await fetch(`${Base_url}/v1/department/get/all`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};
export const GetHomePageCarousel = async () => {
  try {
    const response = await fetch(`${Base_url}/v1/app/carasoule/get`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetDepartmentsByName = async (name) => {
  try {
    const response = await fetch(
      `${Base_url}/v1/department/get-by-name?name=${name}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetDepartmentsNews = async (id) => {
  try {
    const response = await fetch(`${Base_url}/v1/department/news/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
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
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetServicePackagesById = async (Id) => {
  try {
    const response = await fetch(`${Base_url}/v1/clinicsoft/packages/${Id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetServices = async (Id) => {
  try {
    const response = await fetch(`${Base_url}/v1/service/package`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetNationality = async () => {
  try {
    const response = await fetch(`${Base_url}/v1/customer/nationality`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};
export const GetSoftClinicDepartments = async () => {
  try {
    const response = await fetch(
      `${Base_url}/v1/department/clinical-departments`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetSoftClinicDoctors = async () => {
  try {
    const response = await fetch(
      `${unite_Base_url}/gateway/getdoctors`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      },
    );
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};
export const GetSoftClinicDoctorSlots = async (data) => {
  
  try {
    // const queryParams = new URLSearchParams(data).toString();
    const response = await fetch(
      `${unite_Base_url}/gateway/available-slots?doctor_id=${data.doctor_id}&clinic_id=${data.clinic_id}&date=${data.date}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        // body: JSON.stringify(data),
      },
    );
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Department Fetch Error:", error.message);
    throw error;
  }
};

export const GetMedicalRecords = async (id) => {
  try {
    const response = await fetch(
      `${Base_url}/v1/customer/medical-record?patient_id=${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await handleDepartmentsResponse(response);
  } catch (error) {
    console.log("Medical Records Fetch Error:", error.message);
    throw error;
  }
};
