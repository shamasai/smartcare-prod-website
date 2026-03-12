"use client";
import { useState, useEffect } from "react";
import "react-day-picker/dist/style.css";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { DayPicker } from "react-day-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  Calendar,
  FileText,
  Settings,
  CreditCard,
  Clock,
  CheckCircle2,
  Edit,
  Download,
  Bell,
  AlertCircle,
  CreditCardIcon,
  Receipt,
  FileCheck,
  Shield,
  UserCog,
  X,
  Loader2,
} from "lucide-react";
// import UserProfile from "../../components/UserProfile";
import UserProfile from "./UserProfile";
import { GetOrderByUserId } from "@/Network/Doctors";
import { useSearchParams } from "next/navigation";
import { GetDoctorSlots } from "@/Network/Doctors";
import { GetSoftClinicDoctorSlots } from "@/Network/Department";
import axios from "axios";
import { GetMedicalRecords } from "@/Network/Department";
import supabase from "@/SupabaseConfig";
import { unite_Base_url } from "@/Network/BaseUrl";
import { toast } from "sonner";
export default function AccountPage() {
  const searchParams = useSearchParams();

  const timeParam = searchParams.get("time");
  const [user, setUser] = useState(null);
  const [Orders, setOrders] = useState(null);
  const [DefaultActiveTab, setDefaultActiveTab] = useState("appointments");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [SlotLoading, setSlotLoading] = useState(false);
  const [selectedTime, setSelectedTime] = useState(
    timeParam ? decodeURIComponent(timeParam) : undefined,
  );
  const [DoctorsSlots, setDoctorsSlots] = useState();
  const [selectedOrderDetail, setselectedOrderDetail] = useState();
  const [message, setMessage] = useState("");
  const [ReScheduleDone, setReScheduleDone] = useState(false);
  const [MedicalRecordsData, setMedicalRecordsData] = useState([]);
  const [AppointmentIds, setAppointmentIds] = useState();

  console.log(selectedOrderDetail);

  const openModal = (appointment) => {
    setIsModalOpen(true);
    setselectedOrderDetail(appointment);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setselectedOrderDetail();
  };

  console.log(DefaultActiveTab);

  const fetchUserOrders = async () => {
    const response = await GetOrderByUserId();
    setOrders(response?.Data || []);
  };

  const fetchMedicalRecords = async (id) => {
    const response = await GetMedicalRecords(id);
    setMedicalRecordsData(response);
  };

  const fetchUserDetail = async (id) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("uid", id)
      .order("created_at", { ascending: false })
      .single();

    if (error) console.error(error);
    else setUser(data || null);
  };

  const fetchUserAppointmentIds = async (id) => {
    const { data, error } = await supabase
      .from("user_appointments")
      .select("*")
      .eq("uid", id)
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setAppointmentIds(data || null);
  };

  console.log(AppointmentIds);

  useEffect(() => {
    const userString =
      localStorage.getItem("User") || sessionStorage.getItem("User");
    const UserData = userString ? JSON.parse(userString) : null;
    fetchMedicalRecords(UserData?.softclinic_patient_id);
    // Only call fetchUserOrders if UserData exists
    if (UserData?.id) {
      // setUser(UserData);
      fetchUserDetail(UserData.id);
      fetchUserOrders();
      fetchUserAppointmentIds(UserData.id);
    }
  }, [ReScheduleDone]);

  // Mock data for upcoming appointments
  // const upcomingAppointments = [
  //   {
  //     id: 1,
  //     doctor: "Dr. Sarah Johnson",
  //     department: "Cardiology",
  //     date: "April 15, 2024",
  //     time: "10:30 AM",
  //     status: "Confirmed",
  //   },
  //   {
  //     id: 2,
  //     doctor: "Dr. Michael Chen",
  //     department: "Neurology",
  //     date: "May 3, 2024",
  //     time: "2:00 PM",
  //     status: "Pending",
  //   },
  // ];

  // Mock data for past appointments
  // const pastAppointments = [
  //   {
  //     id: 3,
  //     doctor: "Dr. Emily Rodriguez",
  //     department: "Pediatrics",
  //     date: "March 10, 2024",
  //     time: "9:00 AM",
  //     status: "Completed",
  //   },
  //   {
  //     id: 4,
  //     doctor: "Dr. Sarah Johnson",
  //     department: "Cardiology",
  //     date: "January 22, 2024",
  //     time: "11:30 AM",
  //     status: "Completed",
  //   },
  // ];

  // Mock data for medical records
  const medicalRecords = [
    {
      id: 1,
      title: "Annual Physical Examination",
      doctor: "Dr. John Smith",
      date: "January 15, 2024",
      type: "Examination",
    },
    {
      id: 2,
      title: "Blood Test Results",
      doctor: "Dr. Sarah Johnson",
      date: "January 22, 2024",
      type: "Laboratory",
    },
    {
      id: 3,
      title: "Cardiology Consultation",
      doctor: "Dr. Sarah Johnson",
      date: "January 22, 2024",
      type: "Consultation",
    },
  ];

  // Mock data for notifications
  const notifications = [
    {
      id: 1,
      title: "Appointment Reminder",
      message:
        "Your appointment with Dr. Sarah Johnson is tomorrow at 10:30 AM",
      date: "1 day ago",
      isRead: false,
      type: "appointment",
    },
    {
      id: 2,
      title: "Medical Records Updated",
      message: "Your blood test results have been uploaded to your records",
      date: "2 days ago",
      isRead: true,
      type: "records",
    },
    {
      id: 3,
      title: "Payment Confirmation",
      message:
        "Your payment of $150 for the last appointment has been processed",
      date: "3 days ago",
      isRead: true,
      type: "billing",
    },
    {
      id: 4,
      title: "Prescription Refill",
      message: "Your prescription refill request has been approved",
      date: "5 days ago",
      isRead: true,
      type: "prescription",
    },
  ];

  // Mock data for billing
  const billingHistory = [
    // {
    //   id: 1,
    //   service: "Cardiology Consultation",
    //   date: "January 22, 2024",
    //   amount: "$150.00",
    //   status: "Paid",
    // },
    // {
    //   id: 2,
    //   service: "Blood Test",
    //   date: "January 22, 2024",
    //   amount: "$75.00",
    //   status: "Paid",
    // },
    // {
    //   id: 3,
    //   service: "Pediatric Checkup",
    //   date: "March 10, 2024",
    //   amount: "$120.00",
    //   status: "Pending",
    // },
  ];

  const fetchDoctorSlots = async () => {
    setSlotLoading(true);
    try {
      const formattedDate = selectedDate.toISOString().split("T")[0];

      const [year, month, day] = formattedDate.split("-");
      const fromDate = `${day}-${month}-${year}`;
      const data = {
        doctor_id: selectedOrderDetail?.doctor_id,
        clinic_id: selectedOrderDetail?.clinic_id,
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

  useEffect(() => {
    if (selectedOrderDetail) {
      fetchDoctorSlots();
    }
  }, [selectedOrderDetail, selectedDate]);

  const handLeReSechedule = async () => {
    const formattedDateAndTime = formatDateTime(selectedDate, selectedTime);
    try {
      setIsLoading(true);
      const response = await axios.post(
        `${unite_Base_url}/gateway/updateappointment`,
        {
          appointmentid: selectedOrderDetail?.appointmentid,
          // delete_slot_id:
          //   selectedOrderDetail?.cart?.slotReservations[0]?.slot_reservation_id,
          // doctor_id: selectedOrderDetail?.doctor_id,
          // slotTiming: selectedTime,
          // slotDate: selectedDate,
          // slotDay: "Friday",
          startdatetime: formattedDateAndTime,
          gender: "M",
          clinicid: selectedOrderDetail?.clinic_id,
          doctorid: selectedOrderDetail?.doctor_id,
          lastname: selectedOrderDetail?.patientfullname,
          mobileno: selectedOrderDetail?.patientmobilephone,
          firstname: selectedOrderDetail?.patientfullname,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        },
      );
      setReScheduleDone(!ReScheduleDone);
      // const data = response?.Data;
      toast.success("Appointment Update Successfully");

      console.log(response);
      if (response) {
        setIsLoading(true);
        console.log("Reschedule Done");
        setMessage("Reschedule Done");
        setIsLoading(false);
        closeModal();
      }
    } catch (err) {
      setIsLoading(false);
      console.error("API error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred. Please try again.",
      );
    }
  };

  console.log(AppointmentIds);
  console.log(Orders);

  const matchingOrders = Orders?.filter((order) =>
    AppointmentIds?.some(
      (appt) => appt.appointment_id === order?.appointmentid,
    ),
  );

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

  console.log(matchingOrders);
  console.log(futureSlots);

  // Upcoming Appointments
  const upcomingAppointments = matchingOrders?.filter((appointment) => {
    if (!appointment?.appointmentendtime) return false;

    const [datePart, timePart] = appointment.appointmentendtime.split(" ");
    const [day, month, year] = datePart.split("-");

    const appointmentDate = new Date(`${year}-${month}-${day}T${timePart}:00`);

    return appointmentDate > new Date(); // future appointments
  });

  // Passed Appointments
  const pastAppointments = matchingOrders?.filter((appointment) => {
    if (!appointment?.appointmentendtime) return false;

    const [datePart, timePart] = appointment.appointmentendtime.split(" ");
    const [day, month, year] = datePart.split("-");

    const appointmentDate = new Date(`${year}-${month}-${day}T${timePart}:00`);

    return appointmentDate <= new Date(); // already passed
  });
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                My Account
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Manage your appointments, medical records, and personal
                information
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[250px_1fr] lg:gap-12">
            <aside className="flex flex-col space-y-4">
              <div className="flex flex-col items-center space-y-2 border rounded-lg p-4 bg-gradient-to-b from-brand-blue/10 to-white">
                {/* <div className="relative h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-md">
                  <Image
                    src="/placeholder.svg?height=80&width=80"
                    alt="Profile"
                    fill
                    className="object-cover"
                  />
                </div> */}
                <div className="text-center">
                  <h2 className="text-xl font-bold">{user?.first_name}</h2>
                  <p className="text-sm text-muted-foreground">
                    Patient ID: {user?.patient_id}
                  </p>
                </div>
              </div>

              {/* Notifications Panel */}
              {/* <Card className="border-brand-blue/20 overflow-hidden">
                <CardHeader className="bg-brand-blue text-white p-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center">
                      <Bell className="h-5 w-5 mr-2" />
                      Notifications
                    </CardTitle>
                    <span className="bg-white text-brand-blue text-xs font-bold px-2 py-0.5 rounded-full">
                      {notifications.filter((n) => !n.isRead).length} New
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-0 max-h-[250px] overflow-y-auto">
                  {notifications.length > 100 ? (
                    <div className="divide-y">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 hover:bg-gray-50 transition-colors ${
                            !notification.isRead
                              ? "bg-brand-blue/5 border-l-4 border-brand-blue"
                              : ""
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div
                              className={`p-2 rounded-full ${
                                notification.type === "appointment"
                                  ? "bg-brand-blue/10 text-brand-blue"
                                  : notification.type === "records"
                                  ? "bg-green-100 text-green-600"
                                  : notification.type === "billing"
                                  ? "bg-amber-100 text-amber-600"
                                  : "bg-purple-100 text-purple-600"
                              }`}
                            >
                              {notification.type === "appointment" ? (
                                <Calendar className="h-4 w-4" />
                              ) : notification.type === "records" ? (
                                <FileText className="h-4 w-4" />
                              ) : notification.type === "billing" ? (
                                <CreditCardIcon className="h-4 w-4" />
                              ) : (
                                <FileCheck className="h-4 w-4" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="text-sm font-medium">
                                  {notification.title}
                                </h4>
                                <span className="text-xs text-muted-foreground">
                                  {notification.date}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">
                                {notification.message}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-muted-foreground">No notifications</p>
                    </div>
                  )}
                </CardContent>
              </Card> */}

              {/* <Card>
                <CardContent className="p-4">
                  <nav className="flex flex-col space-y-1">
                    <Link
                      href="/account"
                      className="flex items-center space-x-2 rounded-md px-3 py-2 bg-brand-blue text-white font-medium"
                    >
                      <User className="h-5 w-5" />
                      <span>Dashboard</span>
                    </Link>
                    <div
                      onClick={() => setDefaultActiveTab("appointments")}
                      className="flex items-center pointer space-x-2 rounded-md px-3 py-2 hover:bg-brand-blue/10 hover:text-brand-blue transition-colors"
                    >
                      <Calendar className="h-5 w-5" />
                      <span>Appointments</span>
                    </div>
                    <div
                      onClick={() => setDefaultActiveTab("records")}
                      className="flex items-center space-x-2 pointer rounded-md px-3 py-2 hover:bg-brand-blue/10 hover:text-brand-blue transition-colors"
                    >
                      <FileText className="h-5 w-5" />
                      <span>Medical Records</span>
                    </div>
                    <Link
                      href="/account/billing"
                      className="flex items-center space-x-2 rounded-md px-3 py-2 hover:bg-brand-blue/10 hover:text-brand-blue transition-colors"
                    >
                      <CreditCard className="h-5 w-5" />
                      <span>Billing</span>
                    </Link>
                    <Link
                      href="/account/settings"
                      className="flex items-center space-x-2 rounded-md px-3 py-2 hover:bg-brand-blue/10 hover:text-brand-blue transition-colors"
                    >
                      <Settings className="h-5 w-5" />
                      <span>Settings</span>
                    </Link>
                  </nav>
                </CardContent>
              </Card> */}
            </aside>

            <div className="space-y-6">
              <Tabs defaultValue={DefaultActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-brand-blue/10">
                  <TabsTrigger
                    value="appointments"
                    className="data-[state=active]:bg-brand-blue data-[state=active]:text-white"
                  >
                    Appointments
                  </TabsTrigger>
                  <TabsTrigger
                    value="records"
                    className="data-[state=active]:bg-brand-blue data-[state=active]:text-white"
                  >
                    Medical Records
                  </TabsTrigger>
                  {/* <TabsTrigger
                    value="billing"
                    className="data-[state=active]:bg-brand-blue data-[state=active]:text-white"
                  >
                    Billing
                  </TabsTrigger> */}
                  <TabsTrigger
                    value="profile"
                    className="data-[state=active]:bg-brand-blue data-[state=active]:text-white"
                  >
                    Profile
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="appointments" className="space-y-4 mt-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Your Appointments</h2>
                    <Link href="/appointments/book">
                      <Button className="bg-brand-blue hover:bg-brand-blue/90">
                        Book New Appointment
                      </Button>
                    </Link>
                  </div>

                  <Card className="border-brand-blue/20">
                    <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
                      <CardTitle>Upcoming Appointments</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {upcomingAppointments?.length > 0 ? (
                        <div className="space-y-4">
                          {upcomingAppointments?.map((appointment) => (
                            <div
                              key={appointment.appointmentid}
                              className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:border-brand-blue/30 hover:shadow-sm transition-all"
                            >
                              <div className="space-y-1">
                                <div className="font-medium text-brand-blue">
                                  {appointment.doctorname}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {appointment.Doctor?.professionalTitle}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  Appointment ID {appointment.appointmentid}
                                </div>
                                <div className="flex items-center text-sm">
                                  <Calendar className="mr-1 h-4 w-4 text-brand-blue" />
                                  {appointment?.appointmentendtime}
                                </div>
                                {/* <div className="flex items-center text-sm">
                                  <Clock className="mr-1 h-4 w-4 text-brand-blue" />
                                  {appointment?.otherDetails?.Time}
                                </div> */}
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
                                    {appointment.statusdescription}
                                  </span>
                                </div>
                              </div>
                              {/* {appointment?.otherDetails?.VideoLink && ( */}
                              <div className="flex space-x-2 mt-4 md:mt-0">
                                <Button
                                  onClick={() => openModal(appointment)}
                                  // onClick={() =>
                                  //   window.open(
                                  //     appointment?.otherDetails?.VideoLink,
                                  //     "_blank",
                                  //   )
                                  // }
                                  variant="outline"
                                  size="sm"
                                  className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                                >
                                  Reschedule
                                </Button>
                                {/* <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-brand-red border-brand-red hover:bg-brand-red/10"
                                >
                                  Cancel
                                </Button> */}
                              </div>
                              {/* )} */}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <p className="text-muted-foreground">
                            No upcoming appointments
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="border-brand-blue/20">
                    <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
                      <CardTitle>Past Appointments</CardTitle>
                    </CardHeader>
                   <CardContent>
                      {pastAppointments?.length > 0 ? (
                        <div className="space-y-4">
                          {pastAppointments?.map((appointment) => (
                            <div
                              key={appointment.appointmentid}
                              className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:border-brand-blue/30 hover:shadow-sm transition-all"
                            >
                              <div className="space-y-1">
                                <div className="font-medium text-brand-blue">
                                  {appointment.doctorname}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {appointment.Doctor?.professionalTitle}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  Appointment ID {appointment.appointmentid}
                                </div>
                                <div className="flex items-center text-sm">
                                  <Calendar className="mr-1 h-4 w-4 text-brand-blue" />
                                  {appointment?.appointmentendtime}
                                </div>
                                {/* <div className="flex items-center text-sm">
                                  <Clock className="mr-1 h-4 w-4 text-brand-blue" />
                                  {appointment?.otherDetails?.Time}
                                </div> */}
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
                                    {appointment.statusdescription}
                                  </span>
                                </div>
                              </div>
                              {/* {appointment?.otherDetails?.VideoLink && ( */}
                              <div className="flex space-x-2 mt-4 md:mt-0">
                                {/* <Button
                                  onClick={() => openModal(appointment)}
                                
                                  // }
                                  variant="outline"
                                  size="sm"
                                  className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                                >
                                  Reschedule
                                </Button> */}
                                {/* <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-brand-red border-brand-red hover:bg-brand-red/10"
                                >
                                  Cancel
                                </Button> */}
                              </div>
                              {/* )} */}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <p className="text-muted-foreground">
                            No Past appointments
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="records" className="space-y-4 mt-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Medical Records</h2>
                    {/* <Button
                      variant="outline"
                      className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                    >
                      Request Records
                    </Button> */}
                  </div>

                  <Card className="border-brand-blue/20">
                    <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
                      <CardTitle>Your Medical Records</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      {MedicalRecordsData.length > 0 ? (
                        <div className="space-y-4">
                          {MedicalRecordsData.map((record) => (
                            <div
                              key={record.id}
                              className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:border-brand-blue/30 hover:shadow-sm transition-all"
                            >
                              <div className="space-y-1">
                                <div className="font-medium text-brand-blue">
                                  {record.title}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {record.doctor}
                                </div>
                                <div className="flex items-center text-sm">
                                  <Calendar className="mr-1 h-4 w-4 text-brand-blue" />
                                  {record.date}
                                </div>
                                <div className="flex items-center text-sm">
                                  <FileText className="mr-1 h-4 w-4 text-brand-blue" />
                                  {record.type}
                                </div>
                              </div>
                              <div className="flex space-x-2 mt-4 md:mt-0">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                                >
                                  <Download className="mr-1 h-4 w-4" />
                                  Download
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                                >
                                  View
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <p className="text-muted-foreground">
                            No medical records available
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* <Card className="border-brand-blue/20">
                    <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
                      <CardTitle>Health Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2 p-4 border rounded-lg">
                          <h3 className="font-bold flex items-center text-brand-blue">
                            <AlertCircle className="mr-2 h-5 w-5" />
                            Allergies
                          </h3>
                          <ul className="space-y-1 text-sm">
                            <li>Penicillin</li>
                            <li>Peanuts</li>
                          </ul>
                        </div>
                        <div className="space-y-2 p-4 border rounded-lg">
                          <h3 className="font-bold flex items-center text-brand-blue">
                            <Pill className="mr-2 h-5 w-5" />
                            Current Medications
                          </h3>
                          <ul className="space-y-1 text-sm">
                            <li>Lisinopril 10mg - Once daily</li>
                            <li>Metformin 500mg - Twice daily</li>
                          </ul>
                        </div>
                        <div className="space-y-2 p-4 border rounded-lg">
                          <h3 className="font-bold flex items-center text-brand-blue">
                            <Activity className="mr-2 h-5 w-5" />
                            Vital Statistics
                          </h3>
                          <ul className="space-y-1 text-sm">
                            <li>Blood Pressure: 120/80 mmHg</li>
                            <li>Heart Rate: 72 bpm</li>
                            <li>Weight: 70 kg</li>
                            <li>Height: 175 cm</li>
                          </ul>
                        </div>
                        <div className="space-y-2 p-4 border rounded-lg">
                          <h3 className="font-bold flex items-center text-brand-blue">
                            <FileCheck className="mr-2 h-5 w-5" />
                            Immunizations
                          </h3>
                          <ul className="space-y-1 text-sm">
                            <li>Influenza - Oct 2023</li>
                            <li>COVID-19 - May 2023</li>
                            <li>Tetanus - Jan 2020</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card> */}
                </TabsContent>

                <TabsContent value="billing" className="space-y-4 mt-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Billing & Payments</h2>
                    <Button className="bg-brand-blue hover:bg-brand-blue/90">
                      Make a Payment
                    </Button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {/* <Card className="border-brand-blue/20">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-3 rounded-full bg-brand-blue/10 mb-4">
                          <Receipt className="h-8 w-8 text-brand-blue" />
                        </div>
                        <h3 className="font-bold text-xl">$345.00</h3>
                        <p className="text-muted-foreground">Current Balance</p>
                      </CardContent>
                    </Card>
                    <Card className="border-brand-blue/20">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-3 rounded-full bg-green-100 mb-4">
                          <CheckCircle2 className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="font-bold text-xl">$225.00</h3>
                        <p className="text-muted-foreground">
                          Paid (Last 30 days)
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border-brand-blue/20">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-3 rounded-full bg-amber-100 mb-4">
                          <Clock className="h-8 w-8 text-amber-600" />
                        </div>
                        <h3 className="font-bold text-xl">$120.00</h3>
                        <p className="text-muted-foreground">
                          Pending Insurance
                        </p>
                      </CardContent>
                    </Card> */}
                  </div>

                  <Card className="border-brand-blue/20">
                    <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
                      <CardTitle>Payment History</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                                Service
                              </th>
                              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                                Date
                              </th>
                              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                                Amount
                              </th>
                              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                                Status
                              </th>
                              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {billingHistory.map((item) => (
                              <tr key={item.id} className="hover:bg-muted/50">
                                <td className="py-3 px-4">{item.service}</td>
                                <td className="py-3 px-4">{item.date}</td>
                                <td className="py-3 px-4">{item.amount}</td>
                                <td className="py-3 px-4">
                                  <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                                      item.status === "Paid"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-amber-100 text-amber-800"
                                    }`}
                                  >
                                    {item.status}
                                  </span>
                                </td>
                                <td className="py-3 px-4">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 text-brand-blue hover:text-brand-blue/80 hover:bg-brand-blue/10"
                                  >
                                    View Receipt
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>

                  {/* <Card className="border-brand-blue/20">
                    <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
                      <CardTitle>Payment Methods</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between p-4 border rounded-lg mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 rounded-md bg-blue-100">
                            <CreditCardIcon className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">Visa ending in 4242</p>
                            <p className="text-sm text-muted-foreground">
                              Expires 04/25
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-brand-blue hover:text-brand-blue/80 hover:bg-brand-blue/10"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-brand-red hover:text-brand-red/80 hover:bg-brand-red/10"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full border-dashed border-brand-blue/50 text-brand-blue hover:bg-brand-blue/10"
                      >
                        + Add Payment Method
                      </Button>
                    </CardContent>
                  </Card> */}
                </TabsContent>

                <TabsContent value="profile" className="space-y-4 mt-6">
                  <UserProfile />
                </TabsContent>
              </Tabs>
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
                  <h2 className="text-xl font-bold mb-4">
                    Reschedule Appointment
                  </h2>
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
                      {isLoading ? "Rescheduling" : "Confirm Reschedule"}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

// Missing import for the Activity icon
import { Activity, Pill } from "lucide-react";
