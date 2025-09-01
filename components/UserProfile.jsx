import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Bell, Shield, UserCog } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import axios from "axios";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    uid: "",
    first_name: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    emergencyContact: "",
  });

  useEffect(() => {
    const userString =
      localStorage.getItem("User") || sessionStorage.getItem("User");
    const UserData = userString ? JSON.parse(userString) : null;
    setUser(UserData);
    if (UserData) {
      setFormData({
        uid: UserData?.uid || "",
        first_name: UserData.first_name || "",
        email: UserData.email || "",
        phone: UserData.phone || "",
        address: UserData.address || "",
        dob: UserData?.dob || "",
        emergencyContact: UserData?.emergencyContact || "",
      });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Assume API endpoint for updating user info
      const response = await axios.post(
        "https://backend-9x8p.smartcareclinic.ae/v1/customer/update",
        formData
      );
      const updatedUser = { ...user, ...response.data };
      setUser(updatedUser?.data);
      localStorage.setItem("User", JSON.stringify(updatedUser?.data));
      setIsModalOpen(false);
      window.location.reload();
    } catch (error) {
      console.error("Error updating user:", error);
      
      // Handle error (e.g., show error message)
    }
  };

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
            <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
              <Dialog.Title className="text-lg font-bold">
                Edit Profile
              </Dialog.Title>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div>
                  <label className="text-sm text-muted-foreground">
                    Full Name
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
                    Date of birth
                  </label>
                  <input
                    type="Date"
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
                <div className="flex justify-end space-x-2">
                  <Dialog.Close asChild>
                    <Button variant="outline">Cancel</Button>
                  </Dialog.Close>
                  <Button type="submit">Save Changes</Button>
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
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="font-medium">{user?.first_name}</p>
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
              <p className="font-medium">{user?.email}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{user?.phone}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-medium">{user?.address}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Emergency Contact</p>
              <p className="font-medium">{user?.emergencyContact}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* <Card className="border-brand-blue/20">
        <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
          <CardTitle>Insurance Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                Insurance Provider
              </p>
              <p className="font-medium">{user?.insuranceProvider}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Policy Number</p>
              <p className="font-medium">{user?.policyNumber}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Group Number</p>
              <p className="font-medium">{user?.groupNumber}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">
                Coverage Start Date
              </p>
              <p className="font-medium">{user?.coverageStartDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-brand-blue/20">
        <CardHeader className="bg-gradient-to-r from-brand-blue/20 to-brand-blue/5">
          <CardTitle>Security Settings</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-md bg-brand-blue/10">
                  <Shield className="h-6 w-6 text-brand-blue" />
                </div>
                <div>
                  <p className="font-medium">Password</p>
                  <p className="text-sm text-muted-foreground">
                    Last changed 3 months ago
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
              >
                Change Password
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-md bg-brand-blue/10">
                  <UserCog className="h-6 w-6 text-brand-blue" />
                </div>
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">
                    Enhance your account security
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
              >
                Enable
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-md bg-brand-blue/10">
                  <Bell className="h-6 w-6 text-brand-blue" />
                </div>
                <div>
                  <p className="font-medium">Notification Preferences</p>
                  <p className="text-sm text-muted-foreground">
                    Manage how you receive alerts
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                className="border-brand-blue text-brand-blue hover:bg-brand-blue/10"
              >
                Manage
              </Button>
            </div>
          </div>
        </CardContent>
      </Card> */}
    </>
  );
};

export default UserProfile;
