import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { GetNationality } from "@/Network/Department"; // keep if still needed
import supabase from "@/SupabaseConfig";
import { toast } from "sonner"; // ← optional: better than console.error

const UserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nationalities, setNationalities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    emergencyphone: "", // matches your sample → emergencyContact was wrong name
    gender: "",
    nationality: "", // we'll store countryId here
  });

  // 1. Get current authenticated user + load profile
  useEffect(() => {
    const loadUserAndProfile = async () => {
      setLoading(true);

      // Get current authenticated user
      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (userError || !user) {
        console.error("No authenticated user:", userError);
        toast.error("Please log in to view your profile");
        setLoading(false);
        return;
      }

      // Fetch profile from public.profiles
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("uid", user.id) // or .eq("id", user.id) — depending on your column name
        .single();

      if (error) {
        console.error("Profile fetch error:", error);
        toast.error("Could not load profile");
      } else if (data) {
        setProfile(data);
        setFormData({
          first_name: data.first_name || "",
          last_name: data.last_name || "",
          email: data.email || user.email || "",
          phone: data.phone || "",
          address: data.address || "",
          dob: data.dob || "",
          emergencyphone: data.emergencyphone || "",
          gender: data.gender || "",
          nationality: data.nationality || "", // countryId
        });
      }

      setLoading(false);
    };

    loadUserAndProfile();

    // Optional: listen for auth changes (logout / session refresh)
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        setProfile(null);
      } else if (session?.user) {
        loadUserAndProfile();
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // Load nationalities dropdown
  useEffect(() => {
    const fetchNationality = async () => {
      try {
        const response = await GetNationality();
        setNationalities(response?.data?.countries || []);
      } catch (error) {
        console.error("Error fetching nationalities:", error);
        toast.error("Failed to load nationalities");
      }
    };
    fetchNationality();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNationalityChange = (value) => {
    setFormData((prev) => ({ ...prev, nationality: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          first_name: formData.first_name.trim() || null,
          last_name: formData.last_name.trim() || null,
          email: formData.email.trim() || null,
          phone: formData.phone.trim() || null,
          address: formData.address.trim() || null,
          dob: formData.dob || null,
          emergencyphone: formData.emergencyphone.trim() || null,
          gender: formData.gender || null,
          nationality: formData.nationality || null,
          updated_at: new Date().toISOString(),
        })
        .eq("uid", profile?.uid); // or .eq("id", profile?.id)

      if (error) throw error;

      // Refresh profile
      const { data: updatedProfile } = await supabase
        .from("profiles")
        .select("*")
        .eq("uid", profile.uid)
        .single();

      setProfile(updatedProfile);
      setIsModalOpen(false);
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error("Update error:", error);
      toast.error(error.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const selectedCountry = nationalities.find(
    (item) => item.countryId === formData.nationality
  )?.country;

  const displayedNationality = nationalities.find(
    (item) => item.countryId === profile?.nationality
  )?.country;

  if (loading) {
    return <div className="p-6">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="p-6">No profile found. Please log in.</div>;
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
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
              <Dialog.Title className="text-lg font-bold mb-6">
                Edit Profile
              </Dialog.Title>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* First Name */}
                <div>
                  <label className="text-sm text-muted-foreground">First Name</label>
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                    required
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="text-sm text-muted-foreground">Last Name</label>
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                  />
                </div>

                {/* Email – usually read-only, but editable here */}
                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="text-sm text-muted-foreground">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                  />
                </div>

                {/* Nationality */}
                {/* <div className="space-y-2">
                  <Label htmlFor="nationality">Nationality</Label>
                  <Select
                    value={formData.nationality}
                    onValueChange={handleNationalityChange}
                  >
                    <SelectTrigger id="nationality">
                      <SelectValue placeholder="Select Nationality">
                        {selectedCountry || "Select..."}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {nationalities.map((item) => (
                        <SelectItem key={item.countryId} value={item.countryId}>
                          {item.country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div> */}

                {/* Address, DOB, Emergency, Gender – same pattern */}
                <div>
                  <label className="text-sm text-muted-foreground">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Emergency Phone</label>
                  <input
                    type="tel"
                    name="emergencyphone"
                    value={formData.emergencyphone}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded mt-1 bg-white text-black"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <Dialog.Close asChild>
                    <Button type="button" variant="outline" disabled={saving}>
                      Cancel
                    </Button>
                  </Dialog.Close>
                  <Button type="submit" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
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
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">First Name</p>
              <p className="font-medium">{profile.first_name || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Last Name</p>
              <p className="font-medium">{profile.last_name || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Date of Birth</p>
              <p className="font-medium">
                {profile.dob
                  ? new Date(profile.dob).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "—"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{profile.email || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{profile.phone || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-medium">{profile.address || "—"}</p>
            </div>
            {/* <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Nationality</p>
              <p className="font-medium">{displayedNationality || "—"}</p>
            </div> */}
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Gender</p>
              <p className="font-medium">{profile.gender || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Emergency Phone</p>
              <p className="font-medium">{profile.emergencyphone || "—"}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default UserProfile;