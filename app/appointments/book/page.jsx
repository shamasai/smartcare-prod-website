"use client";
import "./booking.css";
import "react-phone-number-input/style.css";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import { toast } from "sonner";
import {
  GetSoftClinicDoctors,
  GetSoftClinicDoctorSlots,
} from "@/Network/Department";
import { placeOrder } from "@/Network/Doctors";
import { Base_url } from "@/Network/BaseUrl";
import supabase from "@/SupabaseConfig";
import { ensureUniteToken } from "@/lib/unite-token";
import {
  DEFAULT_COUNTRY_CODE,
  displayPhone,
  uniteMobile,
} from "@/lib/mobile";
import { whatsappHref } from "@/lib/whatsapp";
import {
  DEPARTMENT_ORDER,
  findDoctorProfile,
  formatFee,
  initials,
  isTelemedicineDepartment,
  matchByName,
} from "@/lib/doctors-catalogue";

const CLINIC_ID = "DHA-F-4955456";
const STEPS = ["Doctor", "Date & Time", "Patient Info", "Review & Pay"];
const LOCATIONS = ["In Clinic", "Telemedicine", "At Home"];
const BOOKING_TYPES = [
  { value: "doctor", label: "Book a Doctor" },
  { value: "package", label: "Health Package" },
  { value: "lab", label: "Lab / IV Infusion" },
];
const PAYMENT_METHODS = [
  {
    value: "self",
    name: "Pay at clinic",
    detail: "Cash or card on arrival",
  },
];

/** Local calendar date as YYYY-MM-DD. */
function dateKey(date) {
  if (!date) return null;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Unite's slot endpoint wants DD-MM-YYYY. */
function uniteDate(date) {
  const [year, month, day] = dateKey(date).split("-");
  return `${day}-${month}-${year}`;
}

/** Group "10:30 AM" style slots the way the design labels them. */
function groupSlots(slots) {
  const groups = { MORNING: [], AFTERNOON: [], EVENING: [] };

  slots.forEach((slot) => {
    const [time, period] = String(slot).split(" ");
    let [hour] = time.split(":").map(Number);
    if (period?.toUpperCase() === "PM" && hour !== 12) hour += 12;
    if (period?.toUpperCase() === "AM" && hour === 12) hour = 0;

    if (hour < 12) groups.MORNING.push(slot);
    else if (hour < 16) groups.AFTERNOON.push(slot);
    else groups.EVENING.push(slot);
  });

  return groups;
}

export default function BookAppointmentPage() {
  const router = useRouter();

  /**
   * Query string, read after mount rather than through `useSearchParams`.
   *
   * That hook opts the entire page out of server rendering, which left the
   * booking page with no server-rendered content at all — no heading, nothing
   * for a crawler or a slow connection. Deep links (`?doctor=`, `?treatment=`,
   * `?date=`, `?time=`) still work: they are applied on mount.
   */
  const [params, setParams] = useState(null);
  useEffect(() => {
    setParams(new URLSearchParams(window.location.search));
  }, []);

  const doctorId = params?.get("doctor") || null;
  const dateParam = params?.get("date") || null;
  const timeParam = params?.get("time") || null;
  // Set by the Smart Aesthetics pages, so the enquiry arrives with the
  // treatment already named. It only seeds the editable "reason" field.
  const treatmentParam = params?.get("treatment") || null;

  // patient Information
  const [EmtNumber, setEmtNumber] = useState("");
  const [PassportNumber, setPassportNumber] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY_CODE);
  const [dob, setDob] = useState("");
  const [reason, setReason] = useState("");
  const [address, setaddress] = useState("");
  const [Gender, setGender] = useState("");

  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(undefined);
  const [selectedPaymentMethod, setselectedPaymentMethod] = useState();
  const [selectedLocation, setSelectedLocation] = useState("In Clinic");
  const [selectedDoctor, setSelectedDoctor] = useState(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [DoctorssData, setDoctorssData] = useState([]);
  const [DoctorsLoading, setDoctorsLoading] = useState(true);
  const [DoctorsError, setDoctorsError] = useState(false);
  const [SlotsByDoctor, setSlotsByDoctor] = useState({});
  const [user, setUser] = useState(null);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [SlotLoading, setSlotLoading] = useState(false);
  const [UserType, setUserType] = useState("user");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [SelectedNationality, setSelectedNationality] = useState();

  // Presentation-only state for the doctor step.
  const [bookingType, setBookingType] = useState("doctor");
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  // Availability cache, keyed by Unite doctor id. The ref is the source of
  // truth for de-duplicating requests; the state copy is what re-renders.
  const slotsCacheRef = useRef({});
  const slotsInFlightRef = useRef({});

  useEffect(() => {
    if (phoneNumber) {
      const parsedPhone = phoneNumber ? parsePhoneNumber(phoneNumber) : null;
      const nationalNumber = parsedPhone
        ? parsedPhone.nationalNumber
        : "Not selected";
      setPhone(nationalNumber);
      // Kept alongside the national number so the country code survives into
      // the Unite payload — sending the national part alone is what the
      // gateway rejects as "Invalid Mobile Number".
      if (parsedPhone?.countryCallingCode) {
        setCountryCode(parsedPhone.countryCallingCode);
      }
    }
  }, [phoneNumber]);

  useEffect(() => {
    const userString =
      localStorage.getItem("User") || sessionStorage.getItem("User");
    const UserData = userString ? JSON.parse(userString) : null;
    setUser(UserData);
  }, []);

  // Deep link: /appointments/book?doctor=&date=&time=&treatment=
  useEffect(() => {
    if (!params) return;

    if (doctorId) setSelectedDoctor(doctorId);
    if (timeParam) setSelectedTime(decodeURIComponent(timeParam));
    if (treatmentParam) {
      setReason((current) =>
        current ? current : `Enquiry about ${treatmentParam}`,
      );
    }
    if (dateParam) {
      const parsed = new Date(decodeURIComponent(dateParam));
      if (!isNaN(parsed)) setSelectedDate(parsed);
    }
  }, [params, doctorId, timeParam, treatmentParam, dateParam]);

  useEffect(() => {
    if (doctorId && dateParam && timeParam && step === 1) {
      const timer = setTimeout(() => setStep(2), 500);
      return () => clearTimeout(timer);
    }
  }, [doctorId, dateParam, timeParam, step]);

  // ---------------------------------------------------------------- Unite ---

  /**
   * Portraits come from the Supabase `team` table — the same place /team and
   * /doctors read them — so a photo uploaded once appears everywhere. The
   * catalogue's own `photo` still wins when it has one.
   */
  const [teamPhotos, setTeamPhotos] = useState([]);

  useEffect(() => {
    let active = true;
    supabase
      .from("team")
      .select("name, img")
      .then(({ data, error }) => {
        if (error) {
          console.warn(`Team photo lookup failed: ${error.message}`);
          return;
        }
        if (active) setTeamPhotos((data || []).filter((m) => m.img));
      });

    return () => {
      active = false;
    };
  }, []);

  const fetchDoctors = useCallback(async () => {
    setDoctorsLoading(true);
    setDoctorsError(false);
    try {
      // The gateway token lives in localStorage and expires; fetch it here so
      // the page works when it is opened directly rather than via the homepage.
      await ensureUniteToken();
      const response = await GetSoftClinicDoctors();
      setDoctorssData(response?.Data || []);
      setDoctorsError(!response?.Data?.length);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      setDoctorssData([]);
      setDoctorsError(true);
    } finally {
      setDoctorsLoading(false);
    }
  }, []);

  /**
   * Availability for one doctor, fetched at most once per page load.
   *
   * Unite answers with a map of date → slots covering the days from `date`
   * onwards, so a single call serves both the "next available" line on the card
   * and the whole day/slot picker. Concurrent callers share the in-flight
   * request, and changing the selected date never refetches.
   */
  const loadSlots = useCallback(async (uniteDoctorId) => {
    if (!uniteDoctorId) return {};
    if (slotsCacheRef.current[uniteDoctorId]) {
      return slotsCacheRef.current[uniteDoctorId];
    }
    if (slotsInFlightRef.current[uniteDoctorId]) {
      return slotsInFlightRef.current[uniteDoctorId];
    }

    const request = GetSoftClinicDoctorSlots({
      doctor_id: uniteDoctorId,
      clinic_id: CLINIC_ID,
      date: uniteDate(new Date()),
    })
      .then((response) => {
        const slots = response?.Data || {};
        slotsCacheRef.current[uniteDoctorId] = slots;
        setSlotsByDoctor((prev) => ({ ...prev, [uniteDoctorId]: slots }));
        return slots;
      })
      .finally(() => {
        delete slotsInFlightRef.current[uniteDoctorId];
      });

    slotsInFlightRef.current[uniteDoctorId] = request;
    return request;
  }, []);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  // Slots for the doctor being booked.
  useEffect(() => {
    if (!selectedDoctor || slotsCacheRef.current[selectedDoctor]) return;

    let active = true;
    setSlotLoading(true);
    loadSlots(selectedDoctor)
      .catch((error) => console.error("Error fetching doctor slots:", error))
      .finally(() => {
        if (active) setSlotLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedDoctor, loadSlots]);

  /**
   * Warm the cache for the listed doctors so each card can show a real "next
   * available" day. Two requests at a time, once per page load; a failure just
   * leaves that card without the line.
   */
  useEffect(() => {
    if (!DoctorssData.length) return;

    let active = true;
    const queue = DoctorssData.map((doctor) => doctor.doctor_id).filter(
      (id) => id && !slotsCacheRef.current[id],
    );
    if (!queue.length) return;

    async function worker() {
      while (active && queue.length) {
        const id = queue.shift();
        try {
          await loadSlots(id);
        } catch (error) {
          console.error("Availability lookup failed for", id, error);
        }
      }
    }

    Promise.all([worker(), worker()]);

    return () => {
      active = false;
    };
  }, [DoctorssData, loadSlots]);

  // Both of these write to the legacy customer backend, which is separate from
  // Unite and currently unreachable. They stay because they are the profile
  // sync if that host comes back — but they fail fast and never block booking.
  const handleUpdateEmtId = async () => {
    // Guard: the Emirates ID field is not on the form, so EmtNumber is always
    // empty here. Sending it would blank a stored ID once the backend returns.
    if (!EmtNumber) return;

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
          signal: AbortSignal.timeout(6000),
        },
      );
      if (!response.ok) {
        throw new Error(`Emirates ID update returned ${response.status}`);
      }
      await response.json();
    } catch (err) {
      console.warn("Emirates ID sync skipped:", err?.message || err);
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
          passport: PassportNumber,
          nationality_id: SelectedNationality,
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (!response.ok) {
        throw new Error(`Customer update returned ${response.status}`);
      }
      const updatedCustomer = await response.json();
      localStorage.setItem("User", JSON.stringify(updatedCustomer.data));
    } catch (err) {
      console.warn("Customer profile sync skipped:", err?.message || err);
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

  const Order = async () => {
    const formattedDate = dob?.split("T")[0];
    const date = formattedDate ? new Date(formattedDate) : null;
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const year = String(date.getFullYear());
    const formattedDateNew = `${day}-${month}-${year}`;

    const formattedDateAndTime = formatDateTime(selectedDate, selectedTime);

    // The payload Unite expects — shape, field names and formats unchanged.
    const NewFlowData = {
      firstname: firstName,
      middlename: "",
      lastname: lastName,
      gender: Gender === "Male" ? "M" : "F",
      // "971-551484235". The bare national number is what Unite answered
      // "Invalid Mobile Number" to.
      mobileno: uniteMobile(phone, countryCode),
      emailid: email,
      dob: formattedDateNew,
      phototype: "Passport",
      photoid: "",
      clinicid: CLINIC_ID,
      doctorid: selectedDoctor,
      doctorname: DoctorssData.find((d) => d.doctor_id === selectedDoctor)
        ?.name,
      startdatetime: formattedDateAndTime,
      duration: "15",
      remarks: reason,
      requestedby: "Self",
    };

    try {
      return await placeOrder(NewFlowData);
    } catch (error) {
      console.error("Order Error:", error);
      throw error;
    }
  };

  const completeBooking = async () => {
    setIsLoading(true);
    try {
      const orderResponse = await Order();

      localStorage.setItem("payment", selectedPaymentMethod);

      if (user) {
        await supabase.from("user_appointments").insert([
          {
            uid: user?.id,
            appointment_id: orderResponse?.Data?.appointmentid,
          },
        ]);
      } else {
        await supabase.from("guest_appointments").insert([
          {
            // Same "971-551484235" key /otp_verify looks guests up by. The
            // national number alone was written here before, so guests could
            // never find the appointment they had just made.
            phone: uniteMobile(phone, countryCode),
            appointment_id: orderResponse?.Data?.appointmentid,
          },
        ]);
      }

      if (orderResponse?.Data?.appointmentid) {
        toast.success("Appointment Booked!");
        router.push(
          `/appointments/confirmation/${orderResponse?.Data?.appointmentid}`,
        );
      } else {
        toast.error(orderResponse?.Message || "Booking Failed");
      }
    } catch (error) {
      console.error("Error in completeBooking:", error);
      toast.error("Failed to book appointment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // ------------------------------------------------------------ derived ---

  /** EMR doctors, decorated with the catalogue's display fields. */
  const doctors = useMemo(
    () =>
      DoctorssData.map((doctor) => {
        const profile = findDoctorProfile(doctor?.name);
        return {
          raw: doctor,
          id: doctor?.doctor_id,
          name: profile?.name || doctor?.name || "Doctor",
          department:
            profile?.department || doctor?.department || "Consultation",
          specialty: profile?.specialty || doctor?.speciality || "",
          experience: profile?.experience || "",
          photo:
            profile?.photo ||
            matchByName(
              profile?.name || doctor?.name,
              teamPhotos,
              (member) => member.name,
            )?.img ||
            null,
          fee: profile ? profile.fee : null,
          originalFee: profile?.originalFee ?? null,
        };
      }),
    [DoctorssData, teamPhotos],
  );

  /**
   * Who can be booked at the chosen location.
   *
   * Telemedicine is limited to the departments that can genuinely be run over
   * video; a dentist or a laser therapist cannot treat you remotely, so they
   * are not offered rather than offered and then declined.
   */
  const bookableDoctors = useMemo(
    () =>
      selectedLocation === "Telemedicine"
        ? doctors.filter((doctor) => isTelemedicineDepartment(doctor.department))
        : doctors,
    [doctors, selectedLocation],
  );

  // Switching to Telemedicine with an in-clinic-only doctor already chosen
  // would leave an invisible selection behind the Continue button.
  useEffect(() => {
    if (!selectedDoctor) return;
    if (bookableDoctors.some((doctor) => doctor.id === selectedDoctor)) return;
    setSelectedDoctor(undefined);
    setSelectedTime(undefined);
  }, [bookableDoctors, selectedDoctor]);

  const departments = useMemo(() => {
    const present = new Set(bookableDoctors.map((doctor) => doctor.department));
    const ordered = DEPARTMENT_ORDER.filter((name) => present.has(name));
    const extra = [...present].filter(
      (name) => !DEPARTMENT_ORDER.includes(name),
    );
    return ["All", ...ordered, ...extra];
  }, [bookableDoctors]);

  /**
   * `?doctor=` accepts either the EMR id or the doctor's name. Homepage and
   * campaign links use the name, so they keep working when Unite changes an id.
   */
  useEffect(() => {
    if (!doctorId || !doctors.length) return;
    if (doctors.some((doctor) => doctor.id === doctorId)) return;

    const match = matchByName(
      decodeURIComponent(doctorId),
      doctors,
      (doctor) => doctor.name,
    );
    if (match) setSelectedDoctor(match.id);
  }, [doctorId, doctors]);

  const visibleDoctors = useMemo(() => {
    const query = search.trim().toLowerCase();
    return bookableDoctors.filter((doctor) => {
      const inDepartment =
        departmentFilter === "All" || doctor.department === departmentFilter;
      const matchesQuery =
        !query ||
        doctor.name.toLowerCase().includes(query) ||
        doctor.specialty.toLowerCase().includes(query) ||
        doctor.department.toLowerCase().includes(query);
      return inDepartment && matchesQuery;
    });
  }, [bookableDoctors, search, departmentFilter]);

  const selectedDoctorInfo =
    doctors.find((doctor) => doctor.id === selectedDoctor) || null;

  /** The selected doctor's availability: date key → list of "10:30 AM" slots. */
  const DoctorsSlots = useMemo(
    () => (selectedDoctor ? SlotsByDoctor[selectedDoctor] || {} : {}),
    [selectedDoctor, SlotsByDoctor],
  );

  /** Days Unite has published slots for, from today onwards. */
  const days = useMemo(() => {
    const today = dateKey(new Date());
    const keys = Object.keys(DoctorsSlots || {})
      .filter((key) => key >= today)
      .sort();

    const fallback = Array.from({ length: 5 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() + index);
      return dateKey(date);
    });

    return (keys.length ? keys : fallback).map((key) => {
      const [year, month, day] = key.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      return {
        key,
        date,
        wd: date
          .toLocaleDateString("en-US", { weekday: "short" })
          .toUpperCase(),
        num: date.getDate(),
        mo: date.toLocaleDateString("en-US", { month: "short" }),
        full: date.toLocaleDateString("en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
        }),
      };
    });
  }, [DoctorsSlots]);

  const selectedDateStr = dateKey(selectedDate);
  const filteredSlots = selectedDateStr
    ? DoctorsSlots?.[selectedDateStr] || []
    : [];

  const isToday = selectedDate
    ? selectedDate.toDateString() === new Date().toDateString()
    : false;

  // Hide slots that have already passed, but only on today.
  const futureSlots = useMemo(() => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    return filteredSlots.filter((timeStr) => {
      if (!isToday) return true;

      const [time, period] = String(timeStr).split(" ");
      let [hour, minute] = time.split(":").map(Number);
      if (period?.toUpperCase() === "PM" && hour !== 12) hour += 12;
      if (period?.toUpperCase() === "AM" && hour === 12) hour = 0;

      return !(
        hour < currentHour ||
        (hour === currentHour && minute <= currentMinute)
      );
    });
  }, [filteredSlots, isToday]);

  const slotGroups = useMemo(() => groupSlots(futureSlots), [futureSlots]);

  /** "Today" / "Tomorrow" / "Mon 3 Mar" for a doctor's earliest free slot. */
  const nextAvailable = useCallback(
    (uniteDoctorId) => {
      const slots = SlotsByDoctor[uniteDoctorId];
      if (!slots) return null;

      const today = dateKey(new Date());
      const firstDay = Object.keys(slots)
        .filter((key) => key >= today && (slots[key] || []).length)
        .sort()[0];

      if (!firstDay) return "No slots this week";
      if (firstDay === today) return "Today";

      const [year, month, day] = firstDay.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      if (firstDay === dateKey(tomorrow)) return "Tomorrow";

      return date.toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
    },
    [SlotsByDoctor],
  );

  const selectedDay = days.find((day) => day.key === selectedDateStr) || null;

  // Unite may not publish today (fully booked, or a closed day), so move the
  // selection onto the first day it did publish rather than showing an empty
  // slot list.
  useEffect(() => {
    if (!days.length || selectedDay) return;
    setSelectedDate(days[0].date);
    setSelectedTime(undefined);
  }, [days, selectedDay]);

  // --------------------------------------------------------------- flow ---

  const canContinue = () => {
    if (isLoading) return false;
    if (step === 1) return Boolean(selectedDoctor && selectedLocation);
    if (step === 2)
      return Boolean(
        selectedDate &&
        selectedTime &&
        (UserType === "Guest" ? phoneNumber : true),
      );
    if (step === 3)
      return Boolean(
        firstName && lastName && email && phone && dob && Gender && reason,
      );
    if (step === 4) return Boolean(selectedPaymentMethod);
    return false;
  };

  const nextStep = async () => {
    if (!canContinue()) return;
    setIsLoading(true);
    try {
      if (step === 1 && !user) {
        setShowLoginPopup(true);
        return;
      }

      if (step === 3) {
        if (user?.emirate_id !== EmtNumber) {
          handleUpdateEmtId();
        } else if (UserType === "Guest") {
          return null;
        } else if (user?.softclinic_patient_id === null) {
          handleUpdateCustomer();
        }
      }

      setStep((current) => current + 1);
      window.scrollTo(0, 0);
    } catch (error) {
      console.error("Error in nextStep:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const prevStep = () => {
    setStep((current) => Math.max(1, current - 1));
    window.scrollTo(0, 0);
  };

  const goToStep = (target) => {
    if (target < step) {
      setStep(target);
      window.scrollTo(0, 0);
    }
  };

  const todayForDOB = dateKey(new Date());

  // --------------------------------------------------------------- view ---

  return (
    <div className="bk">
      {showLoginPopup && (
        <div className="bk-modal" role="dialog" aria-modal="true">
          <div className="bk-modal__card">
            <h2>Login required</h2>
            <p>
              Sign in to keep this appointment in your account, or continue as a
              guest — you will still get a confirmation by WhatsApp and SMS.
            </p>
            <div className="bk-modal__actions">
              <button
                type="button"
                className="bk-btn-primary"
                onClick={() => router.push("/login?booking")}
              >
                Sign in
              </button>
              <button
                type="button"
                className="bk-btn-back"
                onClick={() => {
                  setShowLoginPopup(false);
                  setUserType("Guest");
                  setStep((current) => current + 1);
                  window.scrollTo(0, 0);
                }}
              >
                Continue as guest
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bk-wrap">
        <div className="bk-notice">
          <strong>Important notice</strong>
          We&apos;re upgrading our booking system. If a slot you want is not
          showing, book instantly on{" "}
          <a
            href={whatsappHref({
              topic: "booking an appointment",
              path: "/appointments/book",
            })}
            data-wa-source="notice-banner"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>{" "}
          or call <a href="tel:+97143793562">+971 (0) 4379 3562</a>.
        </div>

        <div className="bk-head">
          <div>
            <h1>Book an Appointment</h1>
            <p className="bk-sub">
              Confirmed in under a minute — no account needed.
            </p>
          </div>
          <div className="bk-tabs" role="group" aria-label="Booking type">
            {BOOKING_TYPES.map((type) => (
              <button
                key={type.value}
                type="button"
                className={bookingType === type.value ? "on" : ""}
                aria-pressed={bookingType === type.value}
                onClick={() => setBookingType(type.value)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {bookingType !== "doctor" && (
          <div className="bk-grid" style={{ gridTemplateColumns: "1fr" }}>
            <div className="bk-panel">
              <h2>
                {bookingType === "package"
                  ? "Health packages"
                  : "Lab tests & IV infusion"}
              </h2>
              <p className="bk-hint">
                {bookingType === "package"
                  ? "Packages are priced per bundle and start with a short call so we book the right one for you."
                  : "Lab work and IV infusion appointments are scheduled by the clinic so a nurse and a room are held for you."}
              </p>
              <p className="bk-empty" style={{ textAlign: "left" }}>
                {bookingType === "package" ? (
                  <>
                    Browse what&apos;s included on the{" "}
                    <a href="/packages">health packages page</a>, then{" "}
                    <a
                      href={whatsappHref({
                        topic: "your health packages",
                        path: "/appointments/book",
                      })}
                      data-wa-source="packages-tab"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      message us on WhatsApp
                    </a>{" "}
                    or call <a href="tel:+97143793562">+971 (0) 4379 3562</a> to
                    book.
                  </>
                ) : (
                  <>
                    <a
                      href={whatsappHref({
                        topic: "lab tests or IV infusion",
                        path: "/appointments/book",
                      })}
                      data-wa-source="lab-tab"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Message us on WhatsApp
                    </a>{" "}
                    or call <a href="tel:+97143793562">+971 (0) 4379 3562</a>{" "}
                    with the tests or infusion you need, and we&apos;ll confirm
                    a time the same day.
                  </>
                )}
              </p>
              <div className="bk-panel-nav">
                <span />
                <button
                  type="button"
                  className="bk-btn-next"
                  onClick={() => setBookingType("doctor")}
                >
                  Book a doctor instead →
                </button>
              </div>
            </div>
          </div>
        )}

        {bookingType === "doctor" && (
          <>
            <div className="bk-stepper">
              {STEPS.map((label, index) => {
                const number = index + 1;
                const state =
                  step > number ? "done" : step === number ? "active" : "";
                return (
                  <div key={label} style={{ display: "contents" }}>
                    <button
                      type="button"
                      className={`bk-step ${state}`}
                      data-clickable={number < step}
                      onClick={() => goToStep(number)}
                      aria-current={step === number ? "step" : undefined}
                    >
                      <span className="n">{step > number ? "✓" : number}</span>
                      <span className="t">{label}</span>
                    </button>
                    {number < STEPS.length && (
                      <span className="bk-step-div" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bk-grid">
              <div className="bk-panel">
                {/* ------------------------------------------------ step 1 --- */}
                {step === 1 && (
                  <>
                    <h2>Find your doctor</h2>
                    <p className="bk-hint">
                      Search by name or specialty, or filter by department.
                    </p>

                    <div
                      className="bk-pills"
                      role="group"
                      aria-label="Location"
                    >
                      {LOCATIONS.map((location) => (
                        <button
                          key={location}
                          type="button"
                          className={`bk-pill ${
                            selectedLocation === location ? "on" : ""
                          }`}
                          aria-pressed={selectedLocation === location}
                          disabled={location === "At Home"}
                          onClick={() => setSelectedLocation(location)}
                        >
                          {location}
                          {location === "At Home" ? " (soon)" : ""}
                        </button>
                      ))}
                    </div>

                    <div className="bk-searchbox">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#94a3b8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                      <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by doctor name or specialty..."
                        aria-label="Search doctors"
                      />
                    </div>

                    {departments.length > 1 && (
                      <div
                        className="bk-chips"
                        role="group"
                        aria-label="Department"
                      >
                        {departments.map((department) => (
                          <button
                            key={department}
                            type="button"
                            className={`bk-chip ${
                              departmentFilter === department ? "on" : ""
                            }`}
                            aria-pressed={departmentFilter === department}
                            onClick={() => setDepartmentFilter(department)}
                          >
                            {department}
                          </button>
                        ))}
                      </div>
                    )}

                    {DoctorsLoading ? (
                      <div className="bk-loading">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Loading doctors...
                      </div>
                    ) : DoctorsError ? (
                      <p className="bk-empty">
                        We couldn&apos;t load the doctor list just now. Please{" "}
                        <a href="tel:+97143793562">call +971 (0) 4379 3562</a>{" "}
                        or{" "}
                        <a
                          href={whatsappHref({
                            topic: "booking an appointment",
                            path: "/appointments/book",
                          })}
                          data-wa-source="doctors-unavailable"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          message us on WhatsApp
                        </a>{" "}
                        and we&apos;ll book you in.
                      </p>
                    ) : (
                      <>
                        <div className="bk-doc-grid">
                          {visibleDoctors.map((doctor) => {
                            const available = nextAvailable(doctor.id);
                            const feeLabel = formatFee(doctor.fee);

                            return (
                              <button
                                key={doctor.id}
                                type="button"
                                className={`bk-doc ${
                                  selectedDoctor === doctor.id ? "on" : ""
                                }`}
                                aria-pressed={selectedDoctor === doctor.id}
                                onClick={() => {
                                  setSelectedDoctor(doctor.id);
                                  setSelectedTime(undefined);
                                }}
                              >
                                <span className="bk-ava">
                                  {doctor.photo ? (
                                    <Image
                                      src={doctor.photo}
                                      alt=""
                                      width={64}
                                      height={64}
                                    />
                                  ) : (
                                    initials(doctor.name)
                                  )}
                                </span>
                                <span className="info">
                                  <span className="name">{doctor.name}</span>
                                  <span className="dept">
                                    {doctor.department}
                                  </span>
                                  {(doctor.specialty || doctor.experience) && (
                                    <span className="meta">
                                      {[doctor.specialty, doctor.experience]
                                        .filter(Boolean)
                                        .join(" · ")}
                                    </span>
                                  )}
                                  {available && (
                                    <span
                                      className={`avail ${
                                        available === "No slots this week"
                                          ? "none"
                                          : ""
                                      }`}
                                    >
                                      ● Next available: {available}
                                    </span>
                                  )}
                                </span>
                                {feeLabel && (
                                  <span className="fee">
                                    <span className="now">{feeLabel}</span>
                                    {doctor.originalFee ? (
                                      <span className="was">
                                        AED {doctor.originalFee}
                                      </span>
                                    ) : null}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {!visibleDoctors.length && (
                          <p className="bk-empty">
                            {selectedLocation === "Telemedicine"
                              ? "Video consultations are available with our General Practitioners and our Internal Medicine specialist. For dentistry, women's health, dermatology or laser, please choose In Clinic."
                              : "No doctors match your search. Try a different name or department."}
                          </p>
                        )}
                      </>
                    )}
                  </>
                )}

                {/* ------------------------------------------------ step 2 --- */}
                {step === 2 && (
                  <>
                    <h2>Choose date &amp; time</h2>
                    <p className="bk-hint">
                      Live availability for{" "}
                      {selectedDoctorInfo?.name || "your doctor"}.
                    </p>

                    {UserType === "Guest" && (
                      <div className="bk-form-grid">
                        <div className="bk-field full">
                          <label htmlFor="phone-number">
                            Phone (WhatsApp) *
                          </label>
                          <div className="bk-phone">
                            <PhoneInput
                              id="phone-number"
                              placeholder="Enter your phone number"
                              value={phoneNumber}
                              onChange={setPhoneNumber}
                              defaultCountry="AE"
                              international
                              limitMaxLength
                              countryCallingCodeEditable={false}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div
                      className="bk-days"
                      role="group"
                      aria-label="Select a day"
                    >
                      {days.map((day) => (
                        <button
                          key={day.key}
                          type="button"
                          className={`bk-day ${
                            selectedDateStr === day.key ? "on" : ""
                          }`}
                          aria-pressed={selectedDateStr === day.key}
                          onClick={() => {
                            setSelectedDate(day.date);
                            setSelectedTime(undefined);
                          }}
                        >
                          <span className="wd">{day.wd}</span>
                          <span className="num">{day.num}</span>
                          <span className="mo">{day.mo}</span>
                        </button>
                      ))}
                    </div>

                    {SlotLoading ? (
                      <div className="bk-loading">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Loading slots...
                      </div>
                    ) : futureSlots.length ? (
                      Object.entries(slotGroups).map(([label, slots]) =>
                        slots.length ? (
                          <div key={label}>
                            <div className="bk-slot-label">{label}</div>
                            <div className="bk-slots">
                              {slots.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  className={`bk-slot ${
                                    selectedTime === slot ? "on" : ""
                                  }`}
                                  aria-pressed={selectedTime === slot}
                                  onClick={() => setSelectedTime(slot)}
                                >
                                  {slot}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null,
                      )
                    ) : (
                      <p className="bk-empty">
                        No free slots left on{" "}
                        {selectedDay ? selectedDay.full : "this day"}. Try
                        another day, or{" "}
                        <a
                          href={whatsappHref({
                            topic: "booking an appointment",
                            path: "/appointments/book",
                          })}
                          data-wa-source="no-slots"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          message us on WhatsApp
                        </a>
                        .
                      </p>
                    )}
                  </>
                )}

                {/* ------------------------------------------------ step 3 --- */}
                {step === 3 && (
                  <>
                    <h2>Patient information</h2>
                    <p className="bk-hint">
                      We&apos;ll send your confirmation by WhatsApp and SMS.
                    </p>

                    <div className="bk-form-grid">
                      <div className="bk-field">
                        <label htmlFor="firstName">First name *</label>
                        <input
                          id="firstName"
                          value={firstName}
                          onChange={(event) => setFirstName(event.target.value)}
                          placeholder="Enter your first name"
                          autoComplete="given-name"
                        />
                      </div>
                      <div className="bk-field">
                        <label htmlFor="lastName">Last name *</label>
                        <input
                          id="lastName"
                          value={lastName}
                          onChange={(event) => setLastName(event.target.value)}
                          placeholder="Enter your last name"
                          autoComplete="family-name"
                        />
                      </div>
                      <div className="bk-field">
                        <label htmlFor="phone">Phone (WhatsApp) *</label>
                        <input
                          id="phone"
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          placeholder="5X XXX XXXX"
                          inputMode="tel"
                          autoComplete="tel-national"
                        />
                      </div>
                      <div className="bk-field">
                        <label htmlFor="email">Email *</label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="Enter your email"
                          autoComplete="email"
                        />
                      </div>
                      <div className="bk-field">
                        <label htmlFor="dob">Date of birth *</label>
                        <input
                          id="dob"
                          type="date"
                          value={dob}
                          max={todayForDOB}
                          onChange={(event) => setDob(event.target.value)}
                        />
                      </div>
                      <div className="bk-field">
                        <label htmlFor="gender">Gender *</label>
                        <select
                          id="gender"
                          value={Gender}
                          onChange={(event) => setGender(event.target.value)}
                        >
                          <option value="">Select gender</option>
                          <option value="Female">Female</option>
                          <option value="Male">Male</option>
                        </select>
                      </div>
                      {selectedLocation === "At Home" && (
                        <div className="bk-field full">
                          <label htmlFor="address">Address *</label>
                          <textarea
                            id="address"
                            value={address}
                            onChange={(event) => setaddress(event.target.value)}
                            placeholder="Building, street and area"
                          />
                        </div>
                      )}
                      <div className="bk-field full">
                        <label htmlFor="reason">Reason for visit *</label>
                        <textarea
                          id="reason"
                          value={reason}
                          onChange={(event) => setReason(event.target.value)}
                          placeholder="Please describe your symptoms or reason for the appointment"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* ------------------------------------------------ step 4 --- */}
                {step === 4 && (
                  <>
                    <h2>Review &amp; payment</h2>
                    <p className="bk-hint">
                      Check the details, pick how you&apos;d like to pay, and
                      confirm.
                    </p>

                    <div className="bk-review">
                      <div>
                        <div className="k">Patient</div>
                        <div className="v">
                          {`${firstName} ${lastName}`.trim() || "—"}
                        </div>
                      </div>
                      <div>
                        <div className="k">Phone</div>
                        <div className="v">
                          {displayPhone(phone, countryCode) || "—"}
                        </div>
                      </div>
                      <div>
                        <div className="k">Doctor</div>
                        <div className="v">
                          {selectedDoctorInfo?.name || "—"}
                        </div>
                      </div>
                      <div>
                        <div className="k">Location</div>
                        <div className="v">{selectedLocation}</div>
                      </div>
                      <div>
                        <div className="k">Date &amp; time</div>
                        <div className="v">
                          {selectedDay && selectedTime
                            ? `${selectedDay.full}, ${selectedTime}`
                            : "—"}
                        </div>
                      </div>
                      <div>
                        <div className="k">Reason</div>
                        <div className="v">{reason || "—"}</div>
                      </div>
                    </div>

                    {PAYMENT_METHODS.map((method) => (
                      <button
                        key={method.value}
                        type="button"
                        className={`bk-pay ${
                          selectedPaymentMethod === method.value ? "on" : ""
                        }`}
                        aria-pressed={selectedPaymentMethod === method.value}
                        onClick={() => setselectedPaymentMethod(method.value)}
                      >
                        <span className="dot" aria-hidden="true" />
                        <span>
                          <span className="pn">{method.name}</span>
                          <span className="pd">{method.detail}</span>
                        </span>
                      </button>
                    ))}
                  </>
                )}

                <div className="bk-panel-nav">
                  <button
                    type="button"
                    className="bk-btn-back"
                    style={{ visibility: step > 1 ? "visible" : "hidden" }}
                    onClick={prevStep}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="bk-btn-next"
                    disabled={!canContinue()}
                    onClick={step === 4 ? completeBooking : nextStep}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : step === 4 ? (
                      "Confirm booking"
                    ) : (
                      "Continue →"
                    )}
                  </button>
                </div>
              </div>

              <aside className="bk-sidebar" aria-label="Booking summary">
                <div className="bk-summary">
                  <div className="cap">YOUR BOOKING</div>
                  <div className="row">
                    <span>Doctor</span>
                    <span>{selectedDoctorInfo?.name || "Not selected"}</span>
                  </div>
                  <div className="row">
                    <span>Department</span>
                    <span>{selectedDoctorInfo?.department || "—"}</span>
                  </div>
                  <div className="row">
                    <span>Location</span>
                    <span>{selectedLocation}</span>
                  </div>
                  <div className="row">
                    <span>Date &amp; time</span>
                    <span>
                      {selectedDay && selectedTime
                        ? `${selectedDay.wd} ${selectedDay.num} ${selectedDay.mo}, ${selectedTime}`
                        : "Not selected"}
                    </span>
                  </div>
                  <div className="row total">
                    <span>Consultation fee</span>
                    <span>
                      {formatFee(selectedDoctorInfo?.fee) || "—"}
                      {selectedDoctorInfo?.originalFee ? (
                        <span className="was">
                          AED {selectedDoctorInfo.originalFee}
                        </span>
                      ) : null}
                    </span>
                  </div>
                </div>

                <div className="bk-wa-card">
                  <span className="ic" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="#25d366"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                    </svg>
                  </span>
                  <div>
                    Prefer chat?{" "}
                    <a
                      href={whatsappHref({
                        topic: "booking an appointment",
                        path: "/appointments/book",
                      })}
                      data-wa-source="sidebar"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book via WhatsApp
                    </a>{" "}
                    or call{" "}
                    <strong className="tel">
                      <a href="tel:+97143793562">+971 (0) 4379 3562</a>
                    </strong>
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
