import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import axios from "axios";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { GetNationality } from "@/Network/Department";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nationalities, setNationalities] = useState();
  const [loading, setLoading] = useState(false); // Added loading state

  const [formData, setFormData] = useState({
    uid: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    emergencyContact: "",
    gender: "",
    nationality_id: "",
  });

  useEffect(() => {
    const userString =
      localStorage.getItem("User") || sessionStorage.getItem("User");
    const userData = userString ? JSON.parse(userString) : null;
    setUser(userData);
    if (userData) {
      setFormData({
        uid: userData?.uid || "",
        first_name: userData.first_name || "",
        last_name: userData.last_name || "",
        email: userData.email || "",
        phone: userData.phone || "",
        address: userData.address || "",
        dob: userData?.dob || "",
        emergencyContact: userData?.emergencyContact || "",
        nationality_id: userData?.nationality_id || "",
        gender: userData?.gender || "",
      });
    }
  }, []);

  const fetchNationality = async () => {
    try {
      const response = await GetNationality();
      setNationalities(response?.data?.countries || []);
    } catch (error) {
      console.error("Error fetching nationalities:", error);
    }
  };

  useEffect(() => {
    fetchNationality();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNationalityChange = (value) => {
    setFormData((prev) => ({ ...prev, nationality_id: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading
    try {
      const response = await axios.post(
        "https://smart-care-backend-topaz.vercel.app/v1/customer/update",
        formData
      );
      const updatedUser = response.data.data; // Adjusted based on original code
      setUser(updatedUser);
      localStorage.setItem("User", JSON.stringify(updatedUser));
      setIsModalOpen(false);
      // window.location.reload();
    } catch (error) {
      console.error("Error updating user:", error);
      // Handle error (e.g., show toast notification)
    } finally {
      setLoading(false); // Stop loading
    }
  };
  const displayCountryName = nationalities?.find(
    (item) => item.countryId == formData.nationality_id
  )?.country;
  return (
    <>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Personal Information</h2>
        <Dialog.Root open={isModalOpen} onOpenChange={setIsModalOpen}>
          <Dialog.Trigger asChild>
            <Button
              variant="outline"
              className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
            >
              <Edit className="mr-1 h-4 w-4" />
              Edit Profile
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
              <Dialog.Title className="text-lg font-bold mt-10">
                Edit Profile
              </Dialog.Title>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div>
                  <label className="text-sm text-muted-foreground">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div className="space-y-2 pt-3">
                  <Label htmlFor="nationality">Select Nationality</Label>
                  <Select
                    value={formData.nationality_id}
                    onValueChange={handleNationalityChange}
                  >
                    <SelectTrigger
                      id="nationality"
                      className="border-brand-blue/30 focus:ring-brand-blue"
                    >
                      <SelectValue
                        placeholder="Select Nationality"
                        className="text-muted-foreground"
                      >
                        {displayCountryName || "Select Nationality"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {nationalities?.map((item) => (
                        <SelectItem
                          key={item?.countryId}
                          value={item?.countryId}
                        >
                          {item?.country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">
                    Emergency Contact
                  </label>
                  <input
                    type="tel"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-2">
                  <Dialog.Close asChild>
                    <Button variant="outline" disabled={loading}>
                      Cancel
                    </Button>
                  </Dialog.Close>
                  <Button type="submit" disabled={loading} className="relative">
                    {loading && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                      </span>
                    )}
                    <span className={loading ? "opacity-0" : ""}>
                      Save Changes
                    </span>
                  </Button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      <Card className="border-brand-blue/20">
        <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
          <CardTitle>Account Settings</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">First Name</p>
              <p className="font-medium">
                {user?.first_name || "Not provided"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Last Name</p>
              <p className="font-medium">{user?.last_name || "Not provided"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Date of Birth</p>
              <p className="font-medium">
                {user?.dob
                  ? new Date(user.dob).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }) || "Invalid date"
                  : "Not provided"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{user?.email || "Not provided"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{user?.phone || "Not provided"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-medium">{user?.address || "Not provided"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Nationality</p>
              <p className="font-medium">
                {nationalities?.find(
                  (item) => item.countryId == user?.nationality_id
                )?.country || "Not provided"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Gender</p>
              <p className="font-medium">{user?.gender || "Not provided"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Emergency Contact</p>
              <p className="font-medium">
                {user?.emergencyContact || "Not provided"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default UserProfile;
