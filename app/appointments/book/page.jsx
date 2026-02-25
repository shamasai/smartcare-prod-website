"use client";
import "react-day-picker/dist/style.css";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  ArrowRight,
  CheckCircle2,
  Star,
  Loader2,
  Check,
  ChevronsUpDown,
} from "lucide-react";
import { DayPicker } from "react-day-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import {
  GetDepartments,
  GetSoftClinicDepartments,
  GetSoftClinicDoctors,
  GetSoftClinicDoctorSlots,
  GetNationality,
} from "@/Network/Department";
import {
  GetDoctors,
  GetDoctorSlots,
  CreateCard,
  placeOrder,
  GetServicePackages,
  GetClinicSlots,
  GetLabPackages,
} from "@/Network/Doctors";
import bboking_hero from "../../../public/Banners/Book-Appointment.jpg";
import Crose_Icon from "../../../public/close.png";
import Tabby_icon from "../../../public/tabby_logo.png";
import Cash_icon from "../../../public/cash_icon.png";
import Stripe_icon from "../../../public/stripe_img.png";
import { Base_url } from "@/Network/BaseUrl";
import PhoneInput, { PhoneNumber } from "react-phone-number-input";
import { parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import supabase from "@/SupabaseConfig";

export default function BookAppointmentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const doctorId = searchParams.get("doctor");
  const dateParam = searchParams.get("date");
  const timeParam = searchParams.get("time");

  // patient Information
  const [open, setOpen] = useState(false);
  const [EmtNumber, setEmtNumber] = useState("");
  const [PassportNumber, setPassportNumber] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [reason, setReason] = useState("");
  const [address, setaddress] = useState("");
  const [Gender, setGender] = useState("");

  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(
    timeParam ? decodeURIComponent(timeParam) : undefined,
  );
  const [selectedDepartment, setSelectedDepartment] = useState();
  const [selectedPaymentMethod, setselectedPaymentMethod] = useState();
  const [selectedLocation, setSelectedLocation] = useState("In Clinic");
  const [selectedPackageLocation, setSelectedPackageLocation] =
    useState("In Clinic");
  const [selectedDoctor, setSelectedDoctor] = useState(doctorId || undefined);
  const [selectedPackage, setselectedPackage] = useState(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [DepartmentsData, setDepartmentsData] = useState([]);
  const [DoctorssData, setDoctorssData] = useState([]);
  const [ServicePackagesData, setServicePackagesData] = useState([]);
  const [LabPackagesData, setLabPackagesData] = useState([]);
  const [DoctorsSlots, setDoctorsSlots] = useState([]);
  const [CartData, setCartData] = useState();
  const [user, setUser] = useState(null);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [SlotLoading, setSlotLoading] = useState(false);
  const [UserType, setUserType] = useState("user");
  const [IdType, setIdType] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPackageConfirmation, setShowPackageConfirmation] = useState(false);
  const [Nationalities, setNationalities] = useState();
  const [SelectedNationality, setSelectedNationality] = useState();

  useEffect(() => {
    if (phoneNumber) {
      const parsedPhone = phoneNumber ? parsePhoneNumber(phoneNumber) : null;
      const nationalNumber = parsedPhone
        ? parsedPhone.nationalNumber
        : "Not selected";
      setPhone(nationalNumber);
    }
  }, [phoneNumber]);

  useEffect(() => {
    const userString =
      localStorage.getItem("User") || sessionStorage.getItem("User");
    const UserData = userString ? JSON.parse(userString) : null;

    setUser(UserData);
    // setFirstName(UserData?.first_name);
    // setLastName(UserData?.last_name);
    // setEmail(UserData?.email);
    // setPhone(UserData?.phone || phoneNumber);
    // setEmtNumber(UserData?.emirate_id);
    // setPassportNumber(UserData?.passport_id);
    // setaddress(UserData?.address);
    // setGender(UserData?.gender);
    // const DateOfBirth = UserData?.dob;
    // if (DateOfBirth) {
    //   const formattedDate = DateOfBirth?.split("T")[0];
    //   const date = formattedDate ? new Date(formattedDate) : null;
    //   const month = String(date.getMonth() + 1).padStart(2, "0");
    //   const day = String(date.getDate()).padStart(2, "0");
    //   const year = String(date.getFullYear());
    //   const formattedDateNew = `${year}-${month}-${day}`;
    //   setDob(formattedDateNew);
    // }
  }, []);

  const fetchToken = async () => {
    try {
      const rawAppId = "loEc4wvpjIp/2+rnAsmc0w=="; // has / + ==
      const rawAppKey = "vPSs8hsgi6+GcI8mz8WRUnKYzFlkKvFPnx773clXRM8="; // has + =

      const params = new URLSearchParams({
        app_id: rawAppId,
        app_key: rawAppKey,
      });

      const url = `https://ucexternalapi-test.uniteemr.org/gateway/authorize?${params.toString()}`;
      const response = await fetch(url, {
        method: "GET",
      });
      const data = await response.json();
      if (!response.ok) {
        console.error("Token fetch failed:", data);
        Alert.alert("Error", data?.title || "Failed to get access token");
        return null;
      }
      return data; // or just return data.access_token if that's all you need
    } catch (error) {
      console.error("Network / fetch error:", error);
      return null;
    }
  };

  // Example in React Native / frontend / another edge function
  async function getUniteemrToken() {
    const res = await fetch(
      "https://itelvvaretjpaveepvxd.supabase.co/functions/v1/super-endpoint",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZWx2dmFyZXRqcGF2ZWVwdnhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTIxNTQsImV4cCI6MjA4Njg4ODE1NH0.xkxnatXJr6OhH1HeR1tOeXxlLPRu_-GJIq_bRtenVro`,
          "Content-Type": "application/json",
        },
      },
    );

    if (!res.ok) throw new Error("Token fetch failed");

    const data = await res.json();
    if (data.status !== "success") throw new Error(data.message);

    return data.access_token;
  }

  useEffect(() => {
    const getToken = async () => {
      const tokenData = await fetchToken();
      if (tokenData?.access_token) {
        // Store it (e.g. AsyncStorage, context, zustand, etc.)
        localStorage.setItem("access_token", tokenData.access_token);
        // Use it for subsequent API calls with Authorization: Bearer ${token}
      }
    };

    getToken();
    getUniteemrToken();
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (doctorId && dateParam && timeParam && step === 1) {
      toast({
        title: "Information pre-filled",
        description:
          "We've pre-filled your appointment details from the doctor's page",
      });
      setTimeout(() => {
        setStep(2);
      }, 500);
    }
  }, [doctorId, dateParam, timeParam, step, toast]);

  // const fetchDepartments = async () => {
  //   const response = await GetSoftClinicDepartments();
  //   setDepartmentsData(response?.data?.departments);
  // };
  const fetchDoctors = async () => {
    // const response = await GetDoctors();
    const response = await GetSoftClinicDoctors();
    setDoctorssData(response?.Data);
  };

  // const fetchNationality = async () => {
  //   const response = await GetNationality();
  //   setNationalities(response?.data?.countries);
  // };
  const fetchDoctorSlots = async () => {
    setSlotLoading(true);
    try {
      const now = new Date();
      // const fromDate = now.toISOString().split("T")[0]; // Current date in YYYY-MM-DD format
      // const toDate = new Date(now.setDate(now.getDate() + 4))
      //   .toISOString()
      //   .split("T")[0]; // 5 days later
      const yyyymmdd = new Date().toISOString().split("T")[0]; // "2026-02-24"

      const [year, month, day] = yyyymmdd.split("-");
      const fromDate = `${day}-${month}-${year}`;

      const data = {
        doctor_id: selectedDoctor,
        clinic_id: "DHA-F-5803102",
        date: fromDate,
      };
      const response = await GetSoftClinicDoctorSlots(data);
      setDoctorsSlots(response?.Data || []);
    } catch (error) {
      console.error("Error fetching doctor slots:", error);
      setDoctorsSlots([]);
    } finally {
      setSlotLoading(false);
    }
  };

  // const fetchPackages = async () => {
  //   const response = await GetServicePackages();

  //   setServicePackagesData(response?.data?.packages);
  // };
  // const fetchLabPackages = async () => {
  //   const response = await GetLabPackages();
  //   setLabPackagesData(response?.data?.packages);
  // };

  const fetchClinicSlots = async () => {
    setSlotLoading(true);
    try {
      const formattedDate = selectedDate.toISOString().split("T")[0];
      const response = await GetClinicSlots(formattedDate);
      setDoctorsSlots(response?.slots || []);
    } catch (error) {
      console.error("Error fetching clinic slots:", error);
      setDoctorsSlots([]);
    } finally {
      setSlotLoading(false);
    }
  };

  const fetchPackageDoctorSlots = async () => {
    setSlotLoading(true);
    try {
      const now = new Date();
      // const fromDate = now.toISOString().split("T")[0]; // Current date in YYYY-MM-DD format
      // const toDate = new Date(now.setDate(now.getDate() + 4))
      //   .toISOString()
      //   .split("T")[0]; // 5 days later

      const yyyymmdd = new Date().toISOString().split("T")[0]; // "2026-02-24"

      const [year, month, day] = yyyymmdd.split("-");
      const fromDate = `${day}-${month}-${year}`;

      const data = {
        doctor_license: "DHA-P-1234567",
        date: fromDate,
        // to_date: toDate,
      };
      const response = await GetSoftClinicDoctorSlots(data);
      setDoctorsSlots(response?.data?.availability || []);
    } catch (error) {
      console.error("Error fetching doctor slots:", error);
      setDoctorsSlots([]);
    } finally {
      setSlotLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);
  useEffect(() => {
    if (selectedDoctor && selectedDate) {
      fetchDoctorSlots();
    } else if (selectedDate) {
      fetchPackageDoctorSlots();
    }
  }, [selectedDoctor, selectedDate]);

  useEffect(() => {
    // fetchDepartments();
    // fetchPackages();
    // fetchNationality();
    // fetchLabPackages();
  }, []);

  const filteredDoctors = selectedDepartment ? DoctorssData : [];

  const SelectedDepartmentDetail = DepartmentsData?.filter(
    (item) => String(item.id) === String(selectedDepartment),
  );

  // const AddCart = async () => {
  //   const parsedPhone = phoneNumber ? parsePhoneNumber(phoneNumber) : null;
  //   const countryCode = parsedPhone
  //     ? `+${parsedPhone.countryCallingCode}`
  //     : "Not selected";
  //   const nationalNumber = parsedPhone
  //     ? parsedPhone.nationalNumber
  //     : "Not selected";
  //   const Data = {
  //     doctor_id: selectedDoctor,
  //     uid: user?.uid,
  //     location: selectedLocation,
  //     slots: [
  //       {
  //         slotTiming: selectedTime,
  //         slotDate: selectedDate.toISOString().split("T")[0],
  //         slotDay: DoctorsSlots?.day,
  //       },
  //     ],
  //   };
  //   const NewData = {
  //     doctor_id: selectedDoctor,
  //     guestFlow: true,
  //     country_code: countryCode,
  //     phone: nationalNumber,
  //     location: selectedLocation,
  //     slots: [
  //       {
  //         slotTiming: selectedTime,
  //         slotDate: selectedDate.toISOString().split("T")[0],
  //         slotDay: DoctorsSlots?.day,
  //       },
  //     ],
  //   };

  //   const PackageData = {
  //     uid: user?.uid,
  //     location: selectedPackageLocation,
  //     reservations: [
  //       {
  //         serviceId: selectedPackage?.id,
  //         serviceType: selectedPackage?.type,
  //         price: selectedPackage?.clinicPrice || selectedPackage?.homePrice,
  //         slotTiming: selectedTime,
  //         slotDate: selectedDate.toISOString().split("T")[0],
  //         slotDay: DoctorsSlots?.day,
  //       },
  //     ],
  //   };

  //   const GuestPackageData = {
  //     guestFlow: true,
  //     country_code: countryCode,
  //     phone: nationalNumber,
  //     location: selectedPackageLocation,
  //     reservations: [
  //       {
  //         serviceId: selectedPackage?.id,
  //         serviceType: selectedPackage?.type,
  //         price: selectedPackage?.clinicPrice || selectedPackage?.homePrice,
  //         slotTiming: selectedTime,
  //         slotDate: selectedDate.toISOString().split("T")[0],
  //         slotDay: DoctorsSlots?.day,
  //       },
  //     ],
  //   };
  //   let response;
  //   if (UserType === "user" && selectedDoctor) {
  //     response = await CreateCard(Data);
  //   } else if (UserType === "Guest" && selectedDoctor) {
  //     response = await CreateCard(NewData);
  //   } else if (UserType === "user" && selectedPackage) {
  //     response = await CreateCard(PackageData);
  //   } else if (UserType === "Guest" && selectedPackage) {
  //     response = await CreateCard(GuestPackageData);
  //   }
  //   setCartData(response);
  // };

  const handleUpdateEmtId = async () => {
    try {
      const response = await fetch(
        `${Base_url}/v1/customer/update-Emirate-Id`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            uid: user?.uid,
            emirate_id: EmtNumber,
          }),
        },
      );
      if (!response.ok) {
        throw new Error("Failed to update emergency contact");
      }
      const updatedCustomer = await response.json();
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdateCustomer = async () => {
    try {
      const response = await fetch(`${Base_url}/v1/customer/update`, {
        method: "post",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uid: user?.uid,
          first_name: firstName,
          last_name: lastName,
          email: email,
          gender: Gender,
          phone: phone,
          address: address,
          dob: dob,
          // emirate_id: "",
          passport: PassportNumber,
          nationality_id: SelectedNationality,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to update customer");
      }
      const updatedCustomer = await response.json();
      localStorage.setItem("User", JSON.stringify(updatedCustomer.data));
    } catch (err) {
      console.log(err);
    }
  };

  const total_payment =
    selectedDepartment && SelectedDepartmentDetail?.[0]?.Doctors
      ? String(
          SelectedDepartmentDetail[0].Doctors.find(
            (doctor) => String(doctor.id) === String(selectedDoctor),
          )?.fees || "0",
        )
      : selectedPackageLocation === "At Home"
        ? String(selectedPackage?.homePrice ?? "0")
        : selectedPackageLocation === "In Clinic"
          ? String(selectedPackage?.clinicPrice ?? "0")
          : "0";

  const handlePackageConfirmation = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (!user) {
        setShowLoginPopup(true);
        setShowPackageConfirmation(false);
        return;
      }
      setStep(step + 1);
      window.scrollTo(0, 0);
      toast({
        title: "Package selected",
        description: `You've selected ${selectedPackage?.name}`,
      });
    } catch (error) {
      console.error("Error in handlePackageConfirmation:", error);
      toast({
        title: "Error",
        description:
          "Failed to proceed with package selection. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setShowPackageConfirmation(false);
    }
  };

  const nextStep = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (step === 1) {
        if (selectedPackage) {
          setShowPackageConfirmation(true);
          return;
        }
        if (!user) {
          setShowLoginPopup(true);
          return;
        }
      }
      if (step === 2) {
        // await AddCart();
      }
      setStep(step + 1);
      window.scrollTo(0, 0);
      if (step === 1) {
        toast({
          title: "Doctor selected",
          description: `You've selected ${
            DoctorssData.find((d) => d.id === selectedDoctor)?.name
          }`,
        });
      } else if (step === 2) {
        toast({
          title: "Appointment time selected",
          description: `${selectedDate?.toLocaleDateString()} at ${selectedTime
            ?.split("-")
            .map((time) => time.slice(0, 5))
            .join(" - ")}`,
        });
      } else if (step === 3) {
        if (user?.emirate_id !== EmtNumber) {
          handleUpdateEmtId();
        } else if (UserType === "Guest") {
          return null;
        } else if (user?.softclinic_patient_id === null) {
          handleUpdateCustomer();
        }

        toast({
          title: "Patient information saved",
          description: "Your information has been saved successfully",
        });
      }
    } catch (error) {
      console.error("Error in nextStep:", error);
      toast({
        title: "Error",
        description: "Failed to book appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  // doctor_id: selectedDoctor,
  // customer_id: user?.uid || CartData?.user_id,
  // cartCartId: CartData?.cart_id,
  // order_status: "Pending",
  // total_price: total_payment,
  // discount_price: "0.0",
  // discount_type: "",
  // coupons: null,
  // delivery_notes: "no thanks",
  // paymentType: selectedPaymentMethod,
  // patient_info: {
  //   fName: firstName,
  //   lName: lastName,
  //   address: address,
  //   country: "",
  //   state: "",
  //   city: "",
  //   pincode: "",
  //   phone: phone,
  //   dob: dob,
  //   reason: reason,
  //   buildingName: "",
  //   buildingNum: "",
  //   email: email,
  //   lat: "",
  //   lng: "",
  //   emirateId: IdType === "Emirate ID" ? EmtNumber : "",
  //   passportId: IdType === "Passport ID" ? PassportNumber : "",
  // },

  const formatDateTime = (dateObj, timeStr) => {
    if (!dateObj || !(dateObj instanceof Date) || isNaN(dateObj)) {
      return ""; // or throw error / return fallback
    }

    // Clone date to avoid mutating original
    const combined = new Date(dateObj);

    if (timeStr) {
      // Parse "02:15 PM" → hour & minute in 24h format
      const [time, period] = timeStr.split(" ");
      let [hour, minute] = time.split(":").map(Number);

      // Convert 12-hour → 24-hour
      if (period?.toUpperCase() === "PM" && hour !== 12) {
        hour += 12;
      }
      if (period?.toUpperCase() === "AM" && hour === 12) {
        hour = 0;
      }

      combined.setHours(hour, minute, 0, 0);
    }

    // Format DD-MM-YYYY HH:MM
    const day = String(combined.getDate()).padStart(2, "0");
    const month = String(combined.getMonth() + 1).padStart(2, "0");
    const year = combined.getFullYear();
    const hours = String(combined.getHours()).padStart(2, "0");
    const minutes = String(combined.getMinutes()).padStart(2, "0");

    return `${day}-${month}-${year} ${hours}:${minutes}`;
  };

  const Order = async () => {
    const parsedPhone = phoneNumber ? parsePhoneNumber(phoneNumber) : null;
    const countryCode = parsedPhone
      ? `+${parsedPhone.countryCallingCode}`
      : "Not selected";

    const RoomNumber = selectedLocation === "In Clinic" ? 1 : 2;
    const Data = {
      patientId: user?.softclinic_patient_id,
      date: selectedDate.toISOString().split("T")[0],
      fromSlot: selectedTime,
      toSlot: selectedTime + 1,
      license: selectedDoctor,
      guestFlow: false,
      uid: user?.uid,
      notes: reason,
      room: RoomNumber,
      otherDetails: {
        DoctorName: DoctorssData.find((d) => d.license === selectedDoctor)
          ?.doctor,
        ...(selectedLocation === "Telemedicine" && {
          VideoLink: DoctorssData.find((d) => d.license === selectedDoctor)
            ?.consultationURL,
        }),

        DepartmentName: DepartmentsData.find(
          (d) => d.departmentId === selectedDepartment,
        )?.department,
        Time: selectedTime || "",
      },
    };

    const formattedDate = dob?.split("T")[0];
    const date = formattedDate ? new Date(formattedDate) : null;
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const year = String(date.getFullYear());
    const formattedDateNew = `${day}-${month}-${year}`;

    console.log("Selected Date", selectedDate);
    console.log("Selected Time", selectedTime);

    const formattedDateAndTime = formatDateTime(selectedDate, selectedTime);

    const NewFlowData = {
      firstname: firstName,
      middlename: "",
      lastname: lastName,
      gender: Gender === "Male" ? "M" : "F",
      mobileno: phone,
      emailid: email,
      dob: formattedDateNew,
      phototype: "Passport",
      photoid: "",
      clinicid: "DHA-F-5803102",
      doctorid: selectedDoctor,
      doctorname: DoctorssData.find((d) => d.doctor_id === selectedDoctor)
        ?.name,
      startdatetime: formattedDateAndTime,
      duration: "15",
      remarks: reason,
      requestedby: "Self",
    };

    const DataWithPackage = {
      patientId: user?.softclinic_patient_id,
      date: selectedDate.toISOString().split("T")[0],
      fromSlot: selectedTime,
      toSlot: selectedTime + 1,
      license: "DHA-P-1234567",
      guestFlow: false,
      uid: user?.uid,
      notes: reason,
      room: RoomNumber,
      packageName: selectedPackage?.packageName,
      otherDetails: {
        DoctorName: DoctorssData.find((d) => d.license === selectedDoctor)
          ?.doctor,
        DepartmentName: DepartmentsData.find(
          (d) => d.departmentId === selectedDepartment,
        )?.department,
        Time: selectedTime || "",
      },
    };

    const GuestData = {
      date: selectedDate.toISOString().split("T")[0],
      fromSlot: selectedTime,
      toSlot: selectedTime + 1,
      license: selectedDoctor,
      guestFlow: true,
      notes: reason,
      room: RoomNumber,
      guestUser: {
        first_name: firstName,
        last_name: lastName,
        phone: phone,
        dob: dob,
        email: email,
        emirate_id: IdType === "Emirate ID" ? EmtNumber : "",
        passport: IdType === "Passport ID" ? PassportNumber : "",
        gender: Gender,
        nationality_id: SelectedNationality,
        country_code: countryCode,
      },
      otherDetails: {
        DoctorName: DoctorssData.find((d) => d.license === selectedDoctor)
          ?.doctor,
        ...(selectedLocation === "Telemedicine" && {
          VideoLink: DoctorssData.find((d) => d.license === selectedDoctor)
            ?.consultationURL,
        }),
        DepartmentName: DepartmentsData.find(
          (d) => d.departmentId === selectedDepartment,
        )?.department,
        Time: selectedTime || "",
      },
    };

    const GuestDataWithPackage = {
      date: selectedDate.toISOString().split("T")[0],
      fromSlot: selectedTime,
      toSlot: selectedTime + 1,
      license: "DHA-P-1234567",
      guestFlow: true,
      notes: reason,
      room: RoomNumber,
      packageName: selectedPackage?.packageName,
      guestUser: {
        first_name: firstName,
        last_name: lastName,
        phone: phone,
        dob: dob,
        email: email,
        emirate_id: IdType === "Emirate ID" ? EmtNumber : "",
        passport: IdType === "Passport ID" ? PassportNumber : "",
        gender: Gender,
        nationality_id: SelectedNationality,
        country_code: countryCode,
      },
      otherDetails: {
        DoctorName: DoctorssData.find((d) => d.license === selectedDoctor)
          ?.doctor,
        DepartmentName: DepartmentsData.find(
          (d) => d.departmentId === selectedDepartment,
        )?.department,
        Time: selectedTime || "",
      },
    };
    try {
      let response;
      // if (UserType === "Guest" && selectedDoctor) {
      //   response = await placeOrder(GuestData);
      // } else if (UserType === "user" && selectedDoctor) {
      //   response = await placeOrder(NewFlowData);
      // } else if (UserType === "Guest" && selectedPackage) {
      //   response = await placeOrder(GuestDataWithPackage);
      // } else if (UserType === "user" && selectedPackage) {
      //   response = await placeOrder(DataWithPackage);
      // }
      response = await placeOrder(NewFlowData);

      return response;
    } catch (error) {
      console.error("Order Error:", error);
      throw error;
    }
  };

  const completeBooking = async () => {
    setIsLoading(true);
    try {
      const orderResponse = await Order();
      toast({
        title: `Appointment Booked!`,
        description:
          "Your appointment has been confirmed. Check your email for details.",
        variant: "success",
      });
      localStorage.setItem("payment", selectedPaymentMethod);
      if (selectedPackage) {
        localStorage.setItem(
          "SelectedpackagePrice",
          selectedPackage?.packagePrice,
        );
      }
      if (user) {
        const { error } = await supabase.from("user_appointments").insert([
          {
            uid: user?.id,
            appointment_id: orderResponse?.Data?.appointmentid,
          },
        ]);
      } else {
        const { error } = await supabase.from("guest_appointments").insert([
          {
            phone: phone,
            appointment_id: orderResponse?.Data?.appointmentid,
          },
        ]);
      }

      if (orderResponse?.Data?.appointmentid) {
        router.push(
          `/appointments/confirmation/${orderResponse?.Data?.appointmentid}`,
        );
      }
    } catch (error) {
      console.error("Error in completeBooking:", error);
      toast({
        title: "Error",
        description: "Failed to book appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-12 w-12 text-brand-blue animate-spin" />
          <p className="text-lg font-medium text-brand-blue">
            Loading appointment system...
          </p>
        </div>
      </div>
    );
  }

  const upcomingAppointments = [
    {
      id: "1",
      doctor: "Dr. Sarah Johnson",
      department: "Cardiology",
      date: "2024-03-15",
      time: "10:00 AM",
      status: "Confirmed",
    },
    {
      id: "2",
      doctor: "Dr. Michael Chen",
      department: "Neurology",
      date: "2024-03-22",
      time: "2:30 PM",
      status: "Pending",
    },
  ];

  // const filteredSlots =
  //   selectedDate && Array.isArray(DoctorsSlots)
  //     ? DoctorsSlots.find(
  //         (slot) =>
  //           slot.available_date.split("T")[0] ===
  //           selectedDate.toISOString().split("T")[0],
  //       )?.availabilityTimes || []
  //     : [];

  // const isToday =
  //   selectedDate && selectedDate.toDateString() === new Date().toDateString();
  // const now = new Date();
  // const currentHour = now.getHours();
  // const currentMinute = now.getMinutes();
  // const futureSlots = filteredSlots.filter((slot) => {
  //   if (!isToday) return true;
  //   const [slotHour, slotMinute] = slot.available_time.split(":").map(Number);
  //   return !(
  //     slotHour < currentHour ||
  //     (slotHour === currentHour && slotMinute <= currentMinute)
  //   );
  // });

  // Assuming:
  // - selectedDate is a Date object (or null/undefined)
  // - DoctorsSlots is the object shown above (or null/undefined)

  const selectedDateStr = selectedDate
    ? selectedDate.toISOString().split("T")[0] // "2026-02-24"
    : null;

  const filteredSlots =
    selectedDateStr && DoctorsSlots && typeof DoctorsSlots === "object"
      ? DoctorsSlots[selectedDateStr] || [] // directly access by date key
      : [];

  // Check if selected date is today
  const isToday = selectedDate
    ? selectedDate.toDateString() === new Date().toDateString()
    : false;

  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  // Filter out past slots **only on today**
  const futureSlots = filteredSlots.filter((timeStr) => {
    if (!isToday) return true; // all slots are future on other days

    // Parse "10:30 AM" → hour & minute
    const [time, period] = timeStr.split(" ");
    let [hour, minute] = time.split(":").map(Number);

    // Convert 12-hour format to 24-hour
    if (period.toUpperCase() === "PM" && hour !== 12) {
      hour += 12;
    }
    if (period.toUpperCase() === "AM" && hour === 12) {
      hour = 0;
    }

    // Compare
    return !(
      hour < currentHour ||
      (hour === currentHour && minute <= currentMinute)
    );
  });
  console.log(selectedDate);
  console.log(filteredSlots);
  console.log(DoctorsSlots);

  // const displayedDepartment=
  const selectedDepartmentName = DepartmentsData.find(
    (d) => d.departmentId === selectedDepartment,
  )?.department;

  // Filter doctors by the selected department name
  // const filteredDoctorsData = DoctorssData.filter(
  //   (d) => d.doctorDepartment === selectedDepartmentName,
  // );

  // Log the result for debugging

  const todayForDOB = new Date().toISOString().split("T")[0];

  return (
    <div className="flex flex-col min-h-screen">
      {showLoginPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between">
              <h2 className="text-2xl font-bold text-brand-blue mb-4">
                Login Required
              </h2>
              <div
                className="w-[20px] h-[20px] cursor-pointer"
                onClick={() => setShowLoginPopup(false)}
              >
                <Image
                  src={Crose_Icon}
                  alt="Close Icon"
                  width={20}
                  height={20}
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
            <p className="text-muted-foreground mb-6">
              Please sign in or create an account to book an appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => router.push("/login?booking")}
                className="bg-brand-blue hover:bg-brand-blue/90 flex-1"
              >
                Sign In
              </Button>
              <Button
                variant="ghost"
                className="border text-brand-blue hover:bg-brand-blue/10 flex-1"
                onClick={() => {
                  setShowLoginPopup(false);
                  setUserType("Guest");
                  setStep(step + 1);
                }}
              >
                Checkout As Guest
              </Button>
            </div>
          </div>
        </div>
      )}
      {showPackageConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between">
              <h2 className="text-2xl font-bold text-brand-blue mb-4">
                Confirm Package Selection
              </h2>
              <div
                className="w-[20px] h-[20px] cursor-pointer"
                onClick={() => setShowPackageConfirmation(false)}
              >
                <Image
                  src={Crose_Icon}
                  alt="Close Icon"
                  width={20}
                  height={20}
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
            <p className="text-muted-foreground mb-6">
              You have selected the "{selectedPackage?.packageName}" package for{" "}
              {selectedPackageLocation}. Would you like to proceed?
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handlePackageConfirmation}
                className="bg-brand-blue hover:bg-brand-blue/90 flex-1"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                    Processing...
                  </>
                ) : (
                  "Confirm"
                )}
              </Button>
              <Button
                variant="ghost"
                className="border text-brand-blue hover:bg-brand-blue/10 flex-1"
                onClick={() => setShowPackageConfirmation(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* <section className="w-full py-12 md:py-24 lg:py-32 relative min-h-[70vh]">
        <Image
          src={bboking_hero}
          alt="Smartcare Polyclinic Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/25"></div>
      </section> */}

      <section className="w-full py-12 md:py-24 lg:py-32 md:px-12 bg-white">
        <div className="container px-4 md:px-6">
          <div className="bg-[#FDEFEA] md:mx-20 rounded-lg text-[#E3442D] p-[16px] md:p-[32px] font-[600px] text-[16px]">
            <span className="font-bold"> Important Notice </span> <br /> <br />
            {/* Smart Care Polyclinic does not currently process insurance-based
            appointments. We are working on implementation and it will be
            available on our platform soon. Thank you for your patience. */}
            Sorry for the inconvenience. We're upgrading our booking system. For
            quick appointments, book now via WhatsApp chatbot.
          </div>
          <div className="mx-auto max-w-5xl mt-20">
            <div className="mb-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-2">
                <div
                  className={`flex items-center ${
                    step >= 1 ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      step >= 1 ? "bg-brand-blue text-white" : "bg-muted"
                    }`}
                  >
                    1
                  </div>
                  <span className="ml-2 font-medium">
                    Select Department & Doctor
                  </span>
                </div>
                <div className="flex-1 h-px mt-3 md:mt-0 mx-4 bg-border"></div>
                <div
                  className={`flex items-center ${
                    step >= 2 ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      step >= 2 ? "bg-brand-blue text-white" : "bg-muted"
                    }`}
                  >
                    2
                  </div>
                  <span className="ml-2 font-medium">Choose Date & Time</span>
                </div>
                <div className="flex-1 h-px mt-3 md:mt-0 mx-4 bg-border"></div>
                <div
                  className={`flex items-center ${
                    step >= 3 ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      step >= 3 ? "bg-brand-blue text-white" : "bg-muted"
                    }`}
                  >
                    3
                  </div>
                  <span className="ml-2 font-medium">Patient Information</span>
                </div>
                <div className="flex-1 h-px mt-3 md:mt-0 mx-4 bg-border"></div>
                <div
                  className={`flex items-center ${
                    step >= 4 ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      step >= 4 ? "bg-brand-blue text-white" : "bg-muted"
                    }`}
                  >
                    4
                  </div>
                  <span className="ml-2 font-medium">Review & Payment</span>
                </div>
              </div>
            </div>

            {step === 1 && (
              <div className="mb-8">
                {!user ? (
                  <></>
                ) : (
                  <Card className="border-brand-blue/20">
                    <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
                      <CardTitle className="flex items-center">
                        <Calendar className="mr-2 h-5 w-5 text-brand-blue" />
                        Your Upcoming Appointments
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      {upcomingAppointments.length > 100 ? (
                        <div className="space-y-4">
                          {upcomingAppointments.map((appointment) => (
                            <div
                              key={appointment.id}
                              className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg"
                            >
                              <div className="space-y-1">
                                <div className="font-medium text-brand-blue">
                                  {appointment.doctor}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {appointment.department}
                                </div>
                                <div className="flex items-center text-sm">
                                  <Calendar className="mr-1 h-4 w-4 text-brand-blue" />
                                  {appointment.date}
                                </div>
                                <div className="flex items-center text-sm">
                                  <Clock className="mr-1 h-4 w-4 text-brand-blue" />
                                  {appointment.time}
                                </div>
                                <div className="flex items-center text-sm">
                                  {appointment.status === "Confirmed" ? (
                                    <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
                                  ) : (
                                    <Clock className="mr-1 h-4 w-4 text-amber-500" />
                                  )}
                                  <span
                                    className={`${
                                      appointment.status === "Confirmed"
                                        ? "text-green-500"
                                        : "text-amber-500"
                                    }`}
                                  >
                                    {appointment.status}
                                  </span>
                                </div>
                              </div>
                              <div className="flex space-x-2 mt-4 md:mt-0">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                                >
                                  Reschedule
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <p className="text-muted-foreground">
                            You have no upcoming appointments
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {step === 1 && (
              <Tabs defaultValue="Book a Doctor" className="w-full">
                <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
                  <TabsTrigger value="Book a Doctor">Book a Doctor</TabsTrigger>
                  <TabsTrigger value="Book a Health Package">
                    Book a Health Package
                  </TabsTrigger>
                  <TabsTrigger value="Book Lab Services" className="px-24">
                    <span> Book Lab Services/IV infusion</span>
                  </TabsTrigger>
                </TabsList>
                <TabsContent
                  value="Book a Doctor"
                  className="mt-[100px] md:mt-0"
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <h2 className="text-2xl font-bold">
                            Select Department & Doctor
                          </h2>
                          <p className="text-muted-foreground">
                            Choose the department and doctor for your
                            appointment
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Choose Location</Label>
                            <RadioGroup
                              value={selectedLocation}
                              onValueChange={setSelectedLocation}
                              className="flex"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem
                                  value="In Clinic"
                                  id="location-clinic"
                                  className="text-brand-blue"
                                />
                                <Label
                                  htmlFor="location-clinic"
                                  className="cursor-pointer"
                                >
                                  In Clinic
                                </Label>
                              </div>

                              <div className="flex items-center space-x-2 ms-6">
                                <RadioGroupItem
                                  value="Telemedicine"
                                  id="location-telemedicine"
                                  className="text-brand-blue"
                                />
                                <Label
                                  htmlFor="location-telemedicine"
                                  className="cursor-pointer"
                                >
                                  Telemedicine
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2  ms-6">
                                <RadioGroupItem
                                  value="At Home"
                                  id="location-home"
                                  className="text-brand-blue"
                                  disabled
                                />
                                <Label
                                  htmlFor="location-home"
                                  className="cursor-pointer text-gray-400"
                                >
                                  At Home
                                </Label>
                              </div>
                            </RadioGroup>
                          </div>
                          {/* <div className="space-y-2 pt-3">
                            <Label htmlFor="department">Department</Label>

                            <br />
                            <Popover open={open} onOpenChange={setOpen}>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  role="combobox"
                                  aria-expanded={open}
                                  className="w-full justify-between border-brand-blue/30 focus:ring-brand-blue"
                                >
                                  {selectedDepartment
                                    ? DepartmentsData.find(
                                        (dept) =>
                                          dept.departmentId ===
                                          selectedDepartment,
                                      )?.department
                                    : "Select a department"}
                                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent
                                className="w-[var(--radix-popover-trigger-width)] p-0"
                                align="start"
                              >
                                <Command>
                                  <CommandInput placeholder="Search department..." />
                                  <CommandList>
                                    <CommandEmpty>
                                      No department found.
                                    </CommandEmpty>
                                    <CommandGroup>
                                      {DepartmentsData.map((dept) => (
                                        <CommandItem
                                          key={dept.departmentId}
                                          value={dept.department}
                                          onSelect={() => {
                                            setSelectedDepartment(
                                              selectedDepartment ===
                                                dept.departmentId
                                                ? ""
                                                : dept.departmentId,
                                            );
                                            setOpen(false);
                                          }}
                                        >
                                          <Check
                                            className={`mr-2 h-4 w-4 ${
                                              selectedDepartment ===
                                              dept.departmentId
                                                ? "opacity-100"
                                                : "opacity-0"
                                            }`}
                                          />
                                          {dept.department}
                                          {dept.price > 0 &&
                                            ` (AED ${dept.price})`}
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                          </div> */}
                          <div className="space-y-2 pt-3">
                            {DoctorssData.length > 0 && (
                              <>
                                <Label>Select Doctor</Label>
                              </>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                              {DoctorssData?.map((items, index) => (
                                <div
                                  key={index}
                                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all hover:border-brand-blue hover:shadow-sm ${
                                    selectedDoctor === items.doctor_id
                                      ? "border-brand-blue bg-brand-blue/5 ring-2 ring-brand-blue/30"
                                      : ""
                                  }`}
                                  onClick={() =>
                                    setSelectedDoctor(items.doctor_id)
                                  }
                                >
                                  {/* <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-sm mr-4">
                                    <Image
                                      src="/placeholder.svg?height=64&width=64"
                                      alt={items.name}
                                      fill
                                      className="object-cover"
                                    />
                                  </div> */}
                                  <div>
                                    <h3 className="font-medium">
                                      {items?.name}
                                    </h3>
                                    {/* <p className="text-sm text-muted-foreground">
                                      FCPS:{" "}
                                      {doctor?.educationCertifications?.FCPS},
                                      MRCP:{" "}
                                      {doctor?.educationCertifications?.MRCP}
                                    </p> */}
                                    {/* <p className="text-sm text-muted-foreground">
                                      {items?.doctorDepartment}
                                    </p> */}
                                    {/* <div className="flex items-center mt-1">
                                      <div className="flex">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                          <Star
                                            key={star}
                                            className={`h-3 w-3 ${
                                              star <= 4
                                                ? "text-yellow-400 fill-yellow-400"
                                                : "text-gray-300"
                                            }`}
                                          />
                                        ))}
                                      </div>
                                      <span className="text-xs text-muted-foreground ml-1">
                                        {doctor.id === "sarah-johnson"
                                          ? "(127 reviews)"
                                          : doctor.id === "michael-chen"
                                          ? "(93 reviews)"
                                          : "(45 reviews)"}
                                      </span>
                                    </div> */}
                                    {/* <div className="text-xs text-brand-blue mt-1">
                                      Next available:{" "}
                                      {doctor.id === "sarah-johnson"
                                        ? "Today"
                                        : doctor.id === "michael-chen"
                                        ? "Tomorrow"
                                        : "In 2 days"}
                                    </div> */}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        {/* <div className="flex justify-end">
                          <Button
                            onClick={nextStep}
                            disabled={
                              !selectedDoctor || !selectedLocation || isLoading
                            }
                            className="bg-brand-blue hover:bg-brand-blue/90"
                          >
                            {isLoading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                                Processing...
                              </>
                            ) : (
                              <>
                                Continue <ArrowRight className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div> */}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent
                  value="Book a Health Package"
                  className="mt-[100px] md:mt-0"
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <h2 className="text-2xl font-bold">Select Package</h2>
                          <p className="text-muted-foreground">
                            Choose the Service Package for your appointment
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div className="space-y-2 pt-3">
                            <Label>Choose Location</Label>
                            <RadioGroup
                              value={selectedPackageLocation}
                              onValueChange={setSelectedPackageLocation}
                              className="flex"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem
                                  value="In Clinic"
                                  id="location-clinic"
                                  className="text-brand-blue"
                                />
                                <Label
                                  htmlFor="location-clinic"
                                  className="cursor-pointer"
                                >
                                  In Clinic
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2 ms-6">
                                <RadioGroupItem
                                  value="At Home"
                                  id="location-home"
                                  className="text-brand-blue"
                                  disabled
                                />
                                <Label
                                  htmlFor="location-home"
                                  className="cursor-pointer text-gray-400"
                                >
                                  At Home
                                </Label>
                              </div>
                            </RadioGroup>
                          </div>
                          <div className="space-y-2 pt-3">
                            <Label>Select Package</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                              {ServicePackagesData
                                // .filter(
                                //   (item) =>
                                //     item.type === "Health" &&
                                //     item.serviceLocationOptions.includes(
                                //       selectedPackageLocation
                                //     )
                                // )
                                ?.map((items) => (
                                  <div
                                    key={items.packageId}
                                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all hover:border-brand-blue hover:shadow-sm ${
                                      selectedPackage?.packageId ===
                                      items.packageId
                                        ? "border-brand-blue bg-brand-blue/5 ring-2 ring-brand-blue/30"
                                        : ""
                                    }`}
                                    onClick={() => setselectedPackage(items)}
                                  >
                                    <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-sm mr-4">
                                      <Image
                                        src="/placeholder.svg?height=64&width=64"
                                        alt={items.packageName}
                                        fill
                                        className="object-cover"
                                      />
                                    </div>
                                    <div>
                                      <h3 className="font-medium">
                                        {items?.packageName}
                                      </h3>
                                      <p className="text-sm text-muted-foreground">
                                        {items?.packageCode}
                                      </p>
                                      {/* {items?.clinicPrice !== null && (
                                        <div className="text-xs text-brand-blue mt-1">
                                          Clinic Price: {items?.clinicPrice} AED
                                        </div>
                                      )}
                                      {items?.homePrice !== null && (
                                        <div className="text-xs text-brand-blue mt-1">
                                          Home Price: {items?.homePrice} AED
                                        </div>
                                      )} */}

                                      <div className="text-xs text-brand-blue mt-1">
                                        Price: {items?.packagePrice} AED
                                      </div>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            onClick={nextStep}
                            disabled={
                              !selectedPackage ||
                              !selectedPackageLocation ||
                              isLoading
                            }
                            className="bg-brand-blue hover:bg-brand-blue/90"
                          >
                            {isLoading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                                Processing...
                              </>
                            ) : (
                              <>
                                Continue <ArrowRight className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent
                  value="Book Lab Services"
                  className="mt-[100px] md:mt-0"
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <h2 className="text-2xl font-bold">
                            Select Lab/IV package
                          </h2>
                          <p className="text-muted-foreground">
                            Choose the Lab/IV Package for your appointment
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div className="space-y-2 pt-3">
                            <Label>Choose Location</Label>
                            <RadioGroup
                              value={selectedPackageLocation}
                              onValueChange={setSelectedPackageLocation}
                              className="flex"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem
                                  value="In Clinic"
                                  id="location-clinic"
                                  className="text-brand-blue"
                                />
                                <Label
                                  htmlFor="location-clinic"
                                  className="cursor-pointer"
                                >
                                  In Clinic
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2 ms-6">
                                <RadioGroupItem
                                  value="At Home"
                                  id="location-home"
                                  className="text-brand-blue"
                                  disabled
                                />
                                <Label
                                  htmlFor="location-home"
                                  className="cursor-pointer text-gray-400"
                                >
                                  At Home
                                </Label>
                              </div>
                            </RadioGroup>
                          </div>
                          <div className="space-y-2 pt-3">
                            <Label>Select Package</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                              {LabPackagesData?.map((items) => (
                                <div
                                  key={items.packageId}
                                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all hover:border-brand-blue hover:shadow-sm ${
                                    selectedPackage?.packageId ===
                                    items.packageId
                                      ? "border-brand-blue bg-brand-blue/5 ring-2 ring-brand-blue/30"
                                      : ""
                                  }`}
                                  onClick={() => setselectedPackage(items)}
                                >
                                  <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-sm mr-4">
                                    <Image
                                      src="/placeholder.svg?height=64&width=64"
                                      alt={items.packageName}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <div>
                                    <h3 className="font-medium">
                                      {items?.packageName}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                      {items?.packageCode}
                                    </p>
                                    {/* {items?.clinicPrice !== null && (
                                        <div className="text-xs text-brand-blue mt-1">
                                          Clinic Price: {items?.clinicPrice} AED
                                        </div>
                                      )}
                                      {items?.homePrice !== null && (
                                        <div className="text-xs text-brand-blue mt-1">
                                          Home Price: {items?.homePrice} AED
                                        </div>
                                      )} */}

                                    <div className="text-xs text-brand-blue mt-1">
                                      Price: {items?.packagePrice} AED
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            onClick={nextStep}
                            disabled={
                              !selectedPackage ||
                              !selectedPackageLocation ||
                              isLoading
                            }
                            className="bg-brand-blue hover:bg-brand-blue/90"
                          >
                            {isLoading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                                Processing...
                              </>
                            ) : (
                              <>
                                Continue <ArrowRight className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            )}

            {step === 2 && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold">Choose Date & Time</h2>
                      <p className="text-muted-foreground">
                        Select your preferred appointment date and time
                      </p>
                    </div>
                    {UserType === "Guest" ? (
                      <div className="space-y-2">
                        <Label htmlFor="phone-number">Phone Number</Label>
                        <div className="border rounded-md p-2 border-brand-blue/30">
                          <PhoneInput
                            id="phone-number"
                            placeholder="Enter your phone number"
                            value={phoneNumber}
                            onChange={setPhoneNumber}
                            defaultCountry="AE"
                            international
                            limitMaxLength={true}
                            countryCallingCodeEditable={false}
                            className="w-full text-gray-900 focus:outline-none"
                          />
                        </div>
                      </div>
                    ) : (
                      ""
                    )}
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Select Date</Label>
                        <div className="border rounded-md p-2 border-brand-blue/30">
                          <Calendar className="mr-1 h-4 w-4 text-brand-blue" />
                          <DayPicker
                            mode="single"
                            selected={selectedDate}
                            onSelect={(date) => {
                              if (date) {
                                const adjustedDate = new Date(
                                  date.getTime() -
                                    date.getTimezoneOffset() * 60 * 1000,
                                );
                                setSelectedDate(adjustedDate);
                              } else {
                                setSelectedDate(null);
                              }
                            }}
                            disabled={(date) => {
                              const today = new Date().setHours(0, 0, 0, 0); // Start of today
                              const fiveDaysLater = new Date(today);
                              fiveDaysLater.setDate(
                                fiveDaysLater.getDate() + 4,
                              ); // 5 days from today
                              return (
                                date < new Date(today) ||
                                date > new Date(fiveDaysLater)
                              );
                            }}
                          />
                        </div>
                        <p>
                          Selected Date:{" "}
                          {selectedDate
                            ? selectedDate.toLocaleDateString()
                            : "Not selected"}
                        </p>
                        <p>
                          Selected Time:{" "}
                          {filteredSlots.find((d) => d === selectedTime)
                            ? selectedTime
                            : "Not selected"}
                        </p>
                      </div>
                      {SlotLoading ? (
                        <div className="flex flex-col items-center justify-center">
                          <div className="flex flex-col items-center space-y-4">
                            <Loader2 className="h-12 w-12 text-brand-blue animate-spin" />
                            <p className="text-lg font-medium text-brand-blue">
                              Loading Slots...
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Label>Select Time</Label>
                          <div className="h-[350px] overflow-y-auto border rounded-md p-4 border-brand-blue/30">
                            {/* <div className="mb-2 pb-2 border-b">
                              <h3 className="text-sm font-medium text-brand-blue">
                                Morning
                              </h3>
                            </div> */}
                            <RadioGroup
                              value={selectedTime}
                              onValueChange={setSelectedTime}
                              className="grid grid-cols-2 gap-2 mb-4"
                            >
                              {futureSlots?.map((time, index) => (
                                <div
                                  key={index}
                                  className="flex items-center space-x-2"
                                >
                                  <RadioGroupItem
                                    value={time}
                                    id={`time-${index}`}
                                    className="text-brand-blue"
                                  />
                                  <Label
                                    htmlFor={`time-${index}`}
                                    className="cursor-pointer"
                                  >
                                    {/* Convert 24-hour time to AM/PM format */}
                                    {/* {format(
                                      new Date(
                                        `1970-01-01T${time}`,
                                      ),
                                      "h:mm a",
                                    )} */}
                                    {time}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            {/* <div className="mb-2 pb-2 border-b">
                              <h3 className="text-sm font-medium text-brand-blue">
                                Afternoon
                              </h3>
                            </div>
                            <RadioGroup
                              value={selectedTime}
                              onValueChange={setSelectedTime}
                              className="grid grid-cols-2 gap-2"
                            >
                              {DoctorsSlots?.slots
                                ?.filter((time) => {
                                  const [startTime] = time;
                                  const [hours] = startTime
                                    .split(":")
                                    .map(Number);
                                  return hours >= 12;
                                })
                                .map((time, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center space-x-2"
                                  >
                                    <RadioGroupItem
                                      value={`${time[0]}`}
                                      id={`time-${index}`}
                                      className="text-brand-blue"
                                    />
                                    <Label
                                      htmlFor={`time-${index}`}
                                      className="cursor-pointer"
                                    >
                                      {new Date(
                                        `1970-01-01T${time[0]}`
                                      ).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        hour12: true,
                                      })}
                                    </Label>
                                  </div>
                                ))}
                            </RadioGroup> */}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={nextStep}
                        disabled={
                          !selectedDate ||
                          !selectedTime ||
                          isLoading ||
                          (UserType === "Guest" ? !phoneNumber : false)
                        }
                        className="bg-brand-blue hover:bg-brand-blue/90"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                            Processing...
                          </>
                        ) : (
                          <>
                            Continue <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 3 && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold">
                        Patient Information
                      </h2>
                      <p className="text-muted-foreground">
                        Please provide your personal and medical information
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-1">
                        <div className="space-y-2 pt-3">
                          <Label htmlFor="id">Select ID Type</Label>
                          <Select value={IdType} onValueChange={setIdType}>
                            <SelectTrigger
                              id="id"
                              className="border-brand-blue/30 focus:ring-brand-blue"
                            >
                              <SelectValue placeholder="Select ID Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Emirate ID">
                                Emirate ID
                              </SelectItem>
                              <SelectItem value="Passport ID">
                                Passport ID
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {IdType === "Emirate ID" && (
                          <div className="space-y-2">
                            <Label htmlFor="EMTnumber">Emirate Id*</Label>
                            <Input
                              id="EMTnumber"
                              placeholder="Emirate Number"
                              className="border-brand-blue/30 focus:ring-brand-blue"
                              value={EmtNumber}
                              type="text"
                              onChange={(e) => setEmtNumber(e.target.value)}
                              maxLength={15}
                              // readOnly={UserType !== "Guest"}
                            />
                          </div>
                        )}
                        {IdType === "Passport ID" && (
                          <div className="space-y-2">
                            <Label htmlFor="Passportnumber">Passport ID*</Label>
                            <Input
                              id="Passportnumber"
                              placeholder="Passport Number"
                              className="border-brand-blue/30 focus:ring-brand-blue"
                              value={PassportNumber}
                              type="text"
                              onChange={(e) =>
                                setPassportNumber(e.target.value)
                              }
                              // readOnly={UserType !== "Guest"}
                            />
                          </div>
                        )}
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name*</Label>
                          <Input
                            id="firstName"
                            placeholder="Enter your first name"
                            className="border-brand-blue/30 focus:ring-brand-blue"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            // readOnly={UserType !== "Guest"}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name*</Label>
                          <Input
                            id="lastName"
                            placeholder="Enter your last name"
                            className="border-brand-blue/30 focus:ring-brand-blue"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            // readOnly={UserType !== "Guest"}
                          />
                        </div>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email*</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            className="border-brand-blue/30 focus:ring-brand-blue"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            // readOnly={UserType !== "Guest"}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number*</Label>
                          <Input
                            id="phone"
                            placeholder="Enter your phone number"
                            className="border-brand-blue/30 focus:ring-brand-blue"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            // readOnly
                          />
                        </div>
                      </div>
                      <div className="space-y-2 pt-3">
                        <Label htmlFor="id">Select Nationality</Label>
                        <Select
                          value={SelectedNationality}
                          onValueChange={setSelectedNationality}
                        >
                          <SelectTrigger
                            id="id"
                            className="border-brand-blue/30 focus:ring-brand-blue"
                          >
                            <SelectValue placeholder="Select Nationality" />
                          </SelectTrigger>
                          <SelectContent>
                            {/* <SelectItem value="Emirate ID">
                                Emirate ID
                              </SelectItem>
                              <SelectItem value="Passport ID">
                                Passport ID
                              </SelectItem> */}
                            {/* {Nationalities.map((items, index) => (
                              <SelectItem value={items?.countryId} key={index}>
                                {items?.country}
                              </SelectItem>
                            ))} */}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="dob">Date of Birth*</Label>
                          <Input
                            id="dob"
                            type="date"
                            className="border-brand-blue/30 focus:ring-brand-blue"
                            value={dob}
                            onChange={(e) => setDob(e.target.value)}
                            max={todayForDOB}
                          />
                        </div>
                        {/* <div className="space-y-2">
                          <Label htmlFor="email">Gender*</Label>
                          <Input
                            id="gender"
                            type="text"
                            placeholder="Select Gender"
                            className="border-brand-blue/30 focus:ring-brand-blue"
                            value={Gender}
                            onChange={(e) => setGender(e.target.value)}
                            readOnly={UserType !== "Guest"}
                          />
                        </div> */}
                        <div className="space-y-2 ">
                          <Label htmlFor="id">Gender</Label>
                          <Select
                            value={Gender}
                            onValueChange={setGender}
                            // disabled={UserType !== "Guest"}
                          >
                            <SelectTrigger
                              id="id"
                              className="border-brand-blue/30 focus:ring-brand-blue"
                            >
                              <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {(selectedLocation === "At Home" ||
                        selectedPackageLocation === "At Home") && (
                        <div className="space-y-2">
                          <Label htmlFor="address">Address*</Label>
                          <Textarea
                            id="address"
                            placeholder="Please describe your symptoms or reason for the appointment"
                            className="border-brand-blue/30 focus:ring-brand-blue min-h-[100px]"
                            value={address}
                            onChange={(e) => setaddress(e.target.value)}
                          />
                        </div>
                      )}
                      <div className="space-y-2">
                        <Label htmlFor="reason">Reason for Visit*</Label>
                        <Textarea
                          id="reason"
                          placeholder="Please describe your symptoms or reason for the appointment"
                          className="border-brand-blue/30 focus:ring-brand-blue min-h-[100px]"
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={nextStep}
                        disabled={
                          isLoading ||
                          (!EmtNumber && !PassportNumber) ||
                          !firstName ||
                          !lastName ||
                          !email ||
                          !phone ||
                          !dob
                        }
                        className="bg-brand-blue hover:bg-brand-blue/90"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                            Processing...
                          </>
                        ) : (
                          <>
                            Continue <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 4 && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold">Review & Payment</h2>
                      <p className="text-muted-foreground">
                        Review your appointment details and complete the booking
                      </p>
                    </div>
                    <div className="space-y-2 pt-3">
                      <Label htmlFor="payment">Select Payment Method</Label>
                      {/* <Select
                        value={selectedPaymentMethod}
                        onValueChange={setselectedPaymentMethod}
                      >
                        <SelectTrigger
                          id="payment"
                          className="border-brand-blue/30 focus:ring-brand-blue"
                        >
                          <SelectValue placeholder="Select Payment Method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="self">Cash</SelectItem>
                          <SelectItem value="bycard">Card</SelectItem>
                        </SelectContent>
                      </Select> */}
                      <div className=" flex justify-center text-center items-center">
                        <Button
                          onClick={() => setselectedPaymentMethod("self")}
                          className={`w-[200px] h-[60px] flex items-center justify-center space-x-2 p-3 border rounded-lg transition-colors ${
                            selectedPaymentMethod === "self"
                              ? "bg-brand-blue text-white border-brand-blue shadow-sm"
                              : "bg-white text-brand-blue hover:text-white"
                          }`}
                        >
                          <Image
                            src={Cash_icon}
                            alt="Cash"
                            width={20}
                            height={20}
                            style={{
                              objectFit: "contain",
                            }}
                          />
                          Cash
                        </Button>
                        {/* <Button
                          onClick={() => setselectedPaymentMethod("bycard")}
                          className={`w-[200px] h-[60px] ms-6 flex items-center justify-center space-x-2 p-3 border rounded-lg transition-colors ${
                            selectedPaymentMethod === "bycard"
                              ? "bg-brand-blue text-white border-brand-blue shadow-sm"
                              : "bg-white text-brand-blue hover:text-white"
                          }`}
                        >
                          <Image
                            src={Tabby_icon}
                            alt="Tabby"
                            width={20}
                            height={20}
                            style={{
                              objectFit: "contain",
                            }}
                          />
                          Tabby
                        </Button>

                        <Button
                          onClick={() => setselectedPaymentMethod("strapi")}
                          className={`w-[200px] h-[60px] ms-6 flex items-center justify-center space-x-2 p-3 border rounded-lg transition-colors ${
                            selectedPaymentMethod === "strapi"
                              ? "bg-brand-blue text-white border-brand-blue shadow-sm"
                              : "bg-white text-brand-blue hover:text-white"
                          }`}
                        >
                          <Image
                            src={Stripe_icon}
                            alt="Tabby"
                            width={20}
                            height={20}
                            style={{
                              objectFit: "contain",
                            }}
                          />
                          Stripe
                        </Button> */}
                      </div>
                      {/* <div className="space-y-2 pt-3">
                        <RadioGroup
                          value={selectedPaymentMethod}
                          onValueChange={setselectedPaymentMethod}
                          className="flex flex-col space-y-2"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              value="self"
                              id="payment-cash"
                              className="text-brand-blue"
                            />
                            <Label
                              htmlFor="payment-cash"
                              className="cursor-pointer flex items-center"
                            >
                              <Image
                                src={Cash_icon}
                                alt="Close Icon"
                                width={20}
                                height={20}
                                style={{
                                  objectFit: "contain",
                                  marginRight: "10px",
                                }}
                              />{" "}
                              Cash
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              value="bycard"
                              id="payment-card"
                              className="text-brand-blue"
                            />
                            <Label
                              htmlFor="payment-card"
                              className="cursor-pointer flex items-center"
                            >
                              <Image
                                src={Tabby_icon}
                                alt="Close Icon"
                                width={20}
                                height={20}
                                style={{
                                  objectFit: "contain",
                                  marginRight: "10px",
                                }}
                              />{" "}
                              Tabby
                            </Label>
                          </div>
                        </RadioGroup>
                      </div> */}
                    </div>
                    <div className="border rounded-md p-4 bg-muted/50">
                      <h3 className="font-medium mb-4 text-brand-blue">
                        Appointment Summary
                      </h3>
                      <div className="space-y-3">
                        {selectedPackage ? (
                          <div className="flex justify-between border-b pb-2">
                            <span className="text-muted-foreground">
                              Package Name:
                            </span>
                            <span className="font-medium">
                              {selectedPackage?.packageName}
                            </span>
                          </div>
                        ) : (
                          <>
                            {/* <div className="flex justify-between border-b pb-2">
                              <span className="text-muted-foreground">
                                Department:
                              </span>
                              <span className="font-medium">
                                {DepartmentsData.find(
                                  (d) => d.departmentId === selectedDepartment,
                                )?.department || "Not selected"}
                              </span>
                            </div> */}
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-muted-foreground">
                                Doctor:
                              </span>
                              <span className="font-medium">
                                {DoctorssData.find(
                                  (d) => d.doctor_id === selectedDoctor,
                                )?.name || "Not selected"}
                              </span>
                            </div>

                            {/* <div className="flex justify-between border-b pb-2">
                              <span className="text-muted-foreground">
                                Price:
                              </span>
                              <span className="font-medium">
                                AED{" "}
                                {DepartmentsData.find(
                                  (d) => d.departmentId === selectedDepartment,
                                )?.price || ""}
                              </span>
                            </div> */}
                          </>
                        )}

                        <div className="flex justify-between border-b pb-2">
                          <span className="text-muted-foreground">Date:</span>
                          <span className="font-medium">
                            {selectedDate
                              ? selectedDate.toLocaleDateString()
                              : "Not selected"}
                          </span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                          <span className="text-muted-foreground">Time:</span>
                          <span className="font-medium">
                            {filteredSlots.find((d) => d === selectedTime)
                              ? selectedTime
                              : "Not selected"}
                          </span>
                        </div>
                        {selectedPackage && (
                          <div className="flex justify-between border-b pb-2">
                            <span className="text-muted-foreground">
                              Price:
                            </span>
                            <span className="font-medium">
                              AED {selectedPackage?.packagePrice}
                            </span>
                          </div>
                        )}

                        {/* <div className="flex justify-between font-bold text-lg pt-2">
                          <span>Total:</span>
                          <span className="text-brand-blue">
                            {total_payment} AED
                          </span>
                        </div> */}
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={completeBooking}
                        disabled={isLoading || !selectedPaymentMethod}
                        className="bg-brand-blue hover:bg-brand-blue/90"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                            Processing...
                          </>
                        ) : (
                          <>
                            Complete Booking{" "}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
