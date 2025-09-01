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
    timeParam ? decodeURIComponent(timeParam) : undefined
  );
  const [DoctorsSlots, setDoctorsSlots] = useState();
  const [isOrderDeleted, setIsOrderDeleted] = useState(false);

  const handleVerify = async () => {
    const parsedPhone = phoneNumber ? parsePhoneNumber(phoneNumber) : null;
    const countryCode = parsedPhone
      ? `+${parsedPhone.countryCallingCode}`
      : "Not selected";
    const nationalNumber = parsedPhone
      ? parsedPhone.nationalNumber
      : "Not selected";

    if (countryCode === "Not selected" || nationalNumber === "Not selected") {
      setError("Please enter a valid phone number");
      return;
    }

    setError("");
    setMessage("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "https://backend-9x8p.smartcareclinic.ae/v1/customer/check-user-by-phone",
        {
          country_code: countryCode,
          phone: nationalNumber,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;

      if (response.status !== 200) {
        throw new Error(data.message || "Failed to verify phone number");
      }

      if (data.success) {
        setMessage(data.message || "Phone number verified successfully!");
        setIsVerified(true);
      } else {
        setError(data.message || "Phone number verification failed");
      }
    } catch (err) {
      console.error("API error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrderSearch = async () => {
    if (!orderId.trim()) {
      setError("Please enter a valid Order ID");
      return;
    }

    setError("");
    setOrderResult(null);
    setIsLoading(true);

    try {
      const response = await axios.get(
        `https://backend-9x8p.smartcareclinic.ae/v1/order/get-single-order?orderID=${orderId}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;
      console.log(data);

      if (response.status !== 200) {
        throw new Error(data.message || "Failed to fetch order");
      }

      if (data.success) {
        setOrderResult(data?.data);
        setMessage("Order found successfully!");
        setIsOrderDeleted(false);
      } else {
        setError(data.message || "Order not found");
      }
    } catch (err) {
      console.error("Order search error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred while searching for the order."
      );
    } finally {
      setIsLoading(false);
    }
  };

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
        }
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
          "An error occurred. Please try again."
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
      const response = await GetDoctorSlots(
        orderResult?.doctor_id,
        formattedDate
      );

      setDoctorsSlots(response?.slots || []);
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

  const handLeReSechedule = async () => {
    try {
      const response = await axios.post(
        "https://backend-9x8p.smartcareclinic.ae/v1/order/reschedule-slot",
        {
          order_id: orderResult?.order_id,
          delete_slot_id:
            orderResult?.cart?.slotReservations[0]?.slot_reservation_id,
          doctor_id: orderResult?.doctor_id,
          slotTiming: selectedTime,
          slotDate: selectedDate,
          slotDay: "Friday",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;
      if(response){
        console.log("Reschedule Done");
        setMessage("Reschedule Done");
        setIsModalOpen(false);
      }
    } catch (err) {
      console.error("API error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred. Please try again."
      );
    }
  };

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
              className="w-full text-gray-900 border rounded-md p-2 border-brand-blue/30"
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
            key={orderResult.order_id}
            className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:border-brand-blue/30 hover:shadow-sm transition-all"
          >
            <div className="space-y-1">
              <div className="font-medium text-brand-blue">
                {orderResult.Doctor?.name}
              </div>
              <div className="text-sm text-muted-foreground">
                {orderResult.Doctor?.professionalTitle}
              </div>
              <div className="flex items-center text-sm">
                <Calendar className="mr-1 h-4 w-4 text-brand-blue" />
                {orderResult?.cart?.slotReservations[0]?.slotDate}
              </div>
              <div className="flex items-center text-sm">
                <Clock className="mr-1 h-4 w-4 text-brand-blue" />
                {orderResult?.cart?.slotReservations[0]?.slotTiming}
              </div>
              <div className="flex items-center text-sm">
                {orderResult.status === "Confirmed" ? (
                  <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
                ) : (
                  <Clock className="mr-1 h-4 w-4 text-amber-500" />
                )}
                <span
                  className={`${
                    orderResult.status === "Confirmed"
                      ? "text-green-500"
                      : "text-amber-500"
                  }`}
                >
                  {orderResult.order_status}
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
              <Button
                variant="outline"
                size="sm"
                className="text-brand-red border-brand-red hover:bg-brand-red/10"
                onClick={openDeleteModal}
                disabled={isLoading || isOrderDeleted}
              >
                Cancel
              </Button>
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
                              date.getTimezoneOffset() * 60 * 1000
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
                      <div className="mb-2 pb-2 border-b">
                        <h3 className="text-sm font-medium text-brand-blue">
                          Morning
                        </h3>
                      </div>
                      <RadioGroup
                        value={selectedTime}
                        onValueChange={setSelectedTime}
                        className="grid grid-cols-2 gap-2 mb-4"
                        disabled={isLoading}
                      >
                        {DoctorsSlots?.slots
                          ?.filter((time) => {
                            const [startTime] = time;
                            const [hours] = startTime.split(":").map(Number);
                            return hours < 12;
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
                                  `1970-01-01T${time[0]}`
                                ).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true,
                                })}
                              </Label>
                            </div>
                          ))}
                      </RadioGroup>

                      <div className="mb-2 pb-2 border-b">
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
                                  `1970-01-01T${time[0]}`
                                ).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true,
                                })}
                              </Label>
                            </div>
                          ))}
                      </RadioGroup>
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
              Are you sure you want to cancel this order? This action cannot be undone.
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
              <Button
                className="bg-brand-red hover:bg-brand-red/90 text-white"
                onClick={() => CancelOrder(orderResult)}
                disabled={isLoading}
              >
                {isLoading ? "Cancelling..." : "Yes, Cancel Order"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}