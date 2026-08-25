"use client";
import { useState, useEffect } from "react";
import "react-day-picker/dist/style.css";
import PhoneInput from "react-phone-number-input";
import { parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { Calendar, Clock, CheckCircle2, X, Loader2 } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useSearchParams } from "next/navigation";
import { GetDoctorSlots } from "@/Network/Doctors";
import supabase from "../SupabaseConfig";
import { GetOrderByUserId } from "../Network/Doctors";
import { GetSoftClinicDoctorSlots } from "../Network/Department";
import { unite_Base_url } from "../Network/BaseUrl";
import { toast } from "sonner";

export default function Verify() {
  const searchParams = useSearchParams();

  const timeParam = searchParams.get("time");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [orderId, setOrderId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [SlotLoading, setSlotLoading] = useState(false);
  const [selectedTime, setSelectedTime] = useState(
    timeParam ? decodeURIComponent(timeParam) : undefined,
  );
  const [DoctorsSlots, setDoctorsSlots] = useState();
  const [isOrderDeleted, setIsOrderDeleted] = useState(false);
  const [AppointmentIds, setAppointmentIds] = useState([]);
  const [Orders, setOrders] = useState(null);

  // const handleVerify = async () => {
  //   const parsedPhone = phoneNumber ? parsePhoneNumber(phoneNumber) : null;

  //   const countryCode = parsedPhone
  //     ? `${parsedPhone.countryCallingCode}`
  //     : "Not selected";
  //   const nationalNumber = parsedPhone
  //     ? parsedPhone.nationalNumber
  //     : "Not selected";

  //   const correctNumber = `${countryCode}-${nationalNumber}`;
  //   const { data, error } = await supabase
  //     .from("guest_appointments")
  //     .select("*")
  //     .eq("phone", correctNumber)
  //     .order("created_at", { ascending: false });

  //   if (error) console.error(error);
  //   else setAppointmentIds(data || []);
  // };

  const handleVerify = async () => {
    console.log("verfied click");
    console.log("phoneNumber", phoneNumber);
    if (!phoneNumber) return;

    const parsedPhone = parsePhoneNumber(phoneNumber);

    if (!parsedPhone) {
      setError("Please enter a valid phone number");
      return;
    }

    const countryCode = parsedPhone.countryCallingCode;
    const nationalNumber = parsedPhone.nationalNumber;
    const correctNumber = `${countryCode}-${nationalNumber}`;

    try {
      const { data, error } = await supabase
        .from("guest_appointments")
        .select("*")
        // Bookings made before the writer was aligned with this lookup stored
        // the national number on its own, so both spellings are matched.
        .in("phone", [correctNumber, nationalNumber, `0${nationalNumber}`])
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setError("Failed to check appointments");
        setAppointmentIds([]);
        setIsVerified(false);
        return;
      }

      const appointments = data || [];
      setAppointmentIds(appointments);

      // Set verified state immediately – no need for useEffect
      setIsVerified(appointments.length > 0);

      if (appointments.length === 0) {
        setMessage("No appointments found for this number");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
      setIsVerified(false);
    }
  };

  const fetchUserOrders = async () => {
    const response = await GetOrderByUserId();
    setOrders(response?.Data || []);
  };
  useEffect(() => {
    if (Array.isArray(AppointmentIds) && AppointmentIds.length > 0) {
      setIsVerified(true);
    } else {
      setIsVerified(false); // ← also reset when no appointments
    }
  }, [AppointmentIds]);

  useEffect(() => {
    fetchUserOrders();
  }, []);

  const handleOrderSearch = () => {
    if (!orderId.trim()) {
      setError("Please enter a valid Order ID");
      return;
    }

    setError("");
    setMessage("");
    setOrderResult(null);
    setIsLoading(true);

    // 1. Try to find in the locally fetched Orders array
    const foundOrder = Orders?.find((item) => {
      // Adjust field name depending on your actual data shape
      // Common variations: appointmentid, appointmentId, id, order_id, orderId, appointment_id
      return (
        String(item?.appointmentid ?? item?.id ?? item?.order_id ?? "") ===
        String(orderId).trim()
      );
    });

    if (foundOrder) {
      // Found locally → use it
      setOrderResult(foundOrder);
      setMessage("Order found successfully!");
      setIsOrderDeleted(false);
      setIsLoading(false);
      return; // ← stop here, no need for API call
    }
  };

  // const handleOrderSearch = async () => {
  //   if (!orderId.trim()) {
  //     setError("Please enter a valid Order ID");
  //     return;
  //   }

  //   setError("");
  //   setOrderResult(null);
  //   setIsLoading(true);

  //   try {
  //     const response = await axios.get(
  //       `https://backend-9x8p.smartcareclinic.ae/v1/order/get-single-order?orderID=${orderId}`,
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       },
  //     );

  //     const data = response.data;
  //     console.log(data);

  //     if (response.status !== 200) {
  //       throw new Error(data.message || "Failed to fetch order");
  //     }

  //     if (data.success) {
  //       setOrderResult(data?.data);
  //       setMessage("Order found successfully!");
  //       setIsOrderDeleted(false);
  //     } else {
  //       setError(data.message || "Order not found");
  //     }
  //   } catch (err) {
  //     console.error("Order search error:", err);
  //     setError(
  //       err.response?.data?.message ||
  //         err.message ||
  //         "An error occurred while searching for the order.",
  //     );
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const CancelOrder = async (orderData) => {
    setError("");
    setMessage("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "https://backend-9x8p.smartcareclinic.ae/v1/order/cancel",
        {
          order_id: orderData?.order_id,
          slot_reservation_id:
            orderData?.cart?.slotReservations[0]?.slot_reservation_id,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (response) {
        console.log("Order Deleted");
        setMessage("Order Canceled Successfully");
        setOrderResult(null);
        setIsOrderDeleted(true);
        setIsDeleteModalOpen(false);
      }
    } catch (err) {
      console.error("API error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const openDeleteModal = () => setIsDeleteModalOpen(true);
  const closeDeleteModal = () => setIsDeleteModalOpen(false);

  const fetchDoctorSlots = async () => {
    setSlotLoading(true);
    try {
      const formattedDate = selectedDate.toISOString().split("T")[0];

      const [year, month, day] = formattedDate.split("-");
      const fromDate = `${day}-${month}-${year}`;
      const data = {
        doctor_id: orderResult?.doctor_id,
        clinic_id: orderResult?.clinic_id,
        date: fromDate,
      };

      const response = await GetSoftClinicDoctorSlots(data);

      setDoctorsSlots(response?.Data || []);
    } catch (error) {
      console.error("Error fetching doctor slots:", error);
      setDoctorsSlots([]);
      setSlotLoading(false);
    } finally {
      setSlotLoading(false);
    }
  };

  useEffect(() => {
    if (orderResult) {
      fetchDoctorSlots();
    }
  }, [orderResult, selectedDate]);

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

  const handLeReSechedule = async () => {
    const formattedDateAndTime = formatDateTime(selectedDate, selectedTime);

    try {
      const response = await axios.post(
        `${unite_Base_url}/gateway/updateappointment`,
        {
          // order_id: orderResult?.order_id,
          // delete_slot_id:
          //   orderResult?.cart?.slotReservations[0]?.slot_reservation_id,
          // doctor_id: orderResult?.doctor_id,
          // slotTiming: selectedTime,
          // slotDate: selectedDate,
          // slotDay: "Friday",
          appointmentid: orderResult?.appointmentid,
          startdatetime: formattedDateAndTime,
          gender: "M",
          clinicid: orderResult?.clinic_id,
          doctorid: orderResult?.doctor_id,
          lastname: orderResult?.patientfullname,
          mobileno: orderResult?.patientmobilephone,
          firstname: orderResult?.patientfullname,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        },
      );

      const data = response.data;

      toast.success("Appointment Update Successfully");
      if (response) {
        console.log("Reschedule Done");
        setMessage("Reschedule Done");
        setIsModalOpen(false);
        setOrderResult(null);
        await fetchUserOrders();
      }
    } catch (err) {
      console.error("API error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred. Please try again.",
      );
    }
  };

  // --------------------Slots---------------------
  const selectedDateStr = selectedDate
    ? selectedDate.toISOString().split("T")[0] // "2026-02-24"
    : null;
  const filteredSlots =
    selectedDateStr && DoctorsSlots && typeof DoctorsSlots === "object"
      ? DoctorsSlots[selectedDateStr] || []
      : [];

  console.log(filteredSlots);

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

  return (
    <div className="container mx-auto p-4 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">
        {isVerified ? "Search Order" : "Verify Your Phone Number"}
      </h1>
      <div className="space-y-4">
        {!isVerified ? (
          <div className="space-y-2">
            <Label htmlFor="phone-number">Phone Number</Label>
            <PhoneInput
              id="phone-number"
              placeholder="Enter your phone number"
              value={phoneNumber}
              onChange={setPhoneNumber}
              defaultCountry="AE"
              international
              countryCallingCodeEditable={false}
              className="w-full text-white bg-white border rounded-md p-2 border-brand-blue/30"
            />
            <Button
              onClick={handleVerify}
              disabled={!phoneNumber || isLoading}
              className="bg-brand-blue hover:bg-brand-blue/90 text-white"
            >
              {isLoading ? "Verifying..." : "Verify"}
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="order-id">Order ID</Label>
            <Input
              id="order-id"
              placeholder="Enter your Order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full text-gray-900 border rounded-md p-2 border-brand-blue/30"
            />
            <Button
              onClick={handleOrderSearch}
              disabled={!orderId || isLoading}
              className="bg-brand-blue hover:bg-brand-blue/90 text-white"
            >
              {isLoading ? "Searching..." : "Search Order"}
            </Button>
          </div>
        )}

        {orderResult && (
          <div
            key={orderResult.appointmentid}
            className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:border-brand-blue/30 hover:shadow-sm transition-all"
          >
            <div className="space-y-1">
              <div className="font-medium text-brand-blue">
                {orderResult.Doctor?.name}
              </div>
              <div className="text-sm text-muted-foreground">
                Appointment ID {orderResult.appointmentid}
              </div>
              <div className="text-sm text-muted-foreground">
                {orderResult?.doctorname}
              </div>
              <div className="flex items-center text-sm">
                <Calendar className="mr-1 h-4 w-4 text-brand-blue" />
                {orderResult?.appointmentstarttime}
              </div>
              {/* <div className="flex items-center text-sm">
                <Clock className="mr-1 h-4 w-4 text-brand-blue" />
                {orderResult?.cart?.slotReservations[0]?.slotTiming}
              </div> */}
              <div className="flex items-center text-sm">
                {orderResult.statusdescription === "Confirmed" ? (
                  <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
                ) : (
                  <Clock className="mr-1 h-4 w-4 text-amber-500" />
                )}
                <span
                  className={`${
                    orderResult.statusdescription === "Confirmed"
                      ? "text-green-500"
                      : "text-amber-500"
                  }`}
                >
                  {orderResult.statusdescription}
                </span>
              </div>
            </div>
            <div className="flex space-x-2 mt-4 md:mt-0">
              <Button
                variant="outline"
                size="sm"
                className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                onClick={openModal}
                disabled={isLoading || isOrderDeleted}
              >
                Reschedule
              </Button>
              {/* <Button
                variant="outline"
                size="sm"
                className="text-brand-red border-brand-red hover:bg-brand-red/10"
                onClick={openDeleteModal}
                disabled={isLoading || isOrderDeleted}
              >
                Cancel
              </Button> */}
            </div>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-[800px] w-full relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              disabled={isLoading}
            >
              <X className="h-6 w-6" />
            </button>
            <h2 className="text-xl font-bold mb-4">Reschedule Appointment</h2>
            <div>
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
                      disabled={(date) => date < new Date()}
                    />
                  </div>

                  <p>
                    Selected Date:{" "}
                    {selectedDate
                      ? selectedDate.toLocaleDateString()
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
                        disabled={isLoading}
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
                        disabled={isLoading}
                      >
                        {DoctorsSlots?.slots
                          ?.filter((time) => {
                            const [startTime] = time;
                            const [hours] = startTime.split(":").map(Number);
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
                                disabled={isLoading}
                              />
                              <Label
                                htmlFor={`time-${index}`}
                                className="cursor-pointer"
                              >
                                {new Date(
                                  `1970-01-01T${time[0]}`,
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
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <Button
                variant="outline"
                onClick={closeModal}
                className="border-gray-300 text-gray-700 hover:bg-gray-100"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                className="bg-brand-blue hover:bg-brand-blue/90 text-white"
                onClick={handLeReSechedule}
                disabled={isLoading}
              >
                Confirm Reschedule
              </Button>
            </div>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full relative">
            <button
              onClick={closeDeleteModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              disabled={isLoading}
            >
              <X className="h-6 w-6" />
            </button>
            <h2 className="text-xl font-bold mb-4">Confirm Cancellation</h2>
            <p className="text-gray-600 mb-4">
              Are you sure you want to cancel this order? This action cannot be
              undone.
            </p>
            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={closeDeleteModal}
                className="border-gray-300 text-gray-700 hover:bg-gray-100"
                disabled={isLoading}
              >
                No, Keep Order
              </Button>
              {/* <Button
                className="bg-brand-red hover:bg-brand-red/90 text-white"
                onClick={() => CancelOrder(orderResult)}
                disabled={isLoading}
              >
                {isLoading ? "Cancelling..." : "Yes, Cancel Order"}
              </Button> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
