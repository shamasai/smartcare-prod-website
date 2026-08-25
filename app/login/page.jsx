"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeartPulse } from "lucide-react";
import hero_img from "../../public/smartCare_hero.jpg";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Base_url } from "@/Network/BaseUrl";
import supabase from "@/SupabaseConfig";
// Client Component to handle useSearchParams and previous route tracking
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const booking = searchParams.has("booking");

  const [IdType, setIdType] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    EmtNumber: "",
    PassportNumber: "",
    terms: false,
  });
  const [errors, setErrors] = useState({
    login: { email: "", password: "" },
    register: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: "",
    },
  });
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("login");

  const validateLogin = () => {
    let isValid = true;
    const newErrors = { email: "", password: "" };

    if (!loginForm.email) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(loginForm.email)) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }

    if (!loginForm.password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (loginForm.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
      isValid = false;
    }

    setErrors((prev) => ({ ...prev, login: newErrors }));
    return isValid;
  };

  const validateRegister = () => {
    let isValid = true;
    const newErrors = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: "",
    };

    if (!registerForm.name) {
      newErrors.name = "Full name is required";
      isValid = false;
    }

    if (!registerForm.email) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(registerForm.email)) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }

    if (!registerForm.password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (registerForm.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
      isValid = false;
    }

    if (!registerForm.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
      isValid = false;
    } else if (registerForm.password !== registerForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setErrors((prev) => ({ ...prev, register: newErrors }));
    return isValid;
  };

  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   if (!validateLogin()) return;

  //   setIsLoading(true);
  //   try {
  //     const response = await fetch(`${Base_url}/v1/customer/login`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         email: loginForm.email,
  //         password: loginForm.password,
  //       }),
  //     });

  //     if (!response.ok) {
  //       throw new Error("Login failed");
  //     }

  //     const data = await response.json();
  //     const storage = loginForm.remember ? localStorage : sessionStorage;
  //     storage.setItem("User", JSON.stringify(data.data));

  //     window.location.href = booking ? "/appointments/book" : "/account";
  //   } catch (error) {
  //     setErrors((prev) => ({
  //       ...prev,
  //       login: { ...prev.login, password: "Invalid credentials" },
  //     }));
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // const handleRegister = async (e) => {
  //   e.preventDefault();
  //   if (!validateRegister()) return;

  //   setIsLoading(true);
  //   try {
  //     const response = await fetch(`${Base_url}/v1/customer/signup`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         first_name: registerForm.name,
  //         last_name: "",
  //         email: registerForm.email,
  //         password: registerForm.password,
  //         emirate_id: IdType === "Emirate ID" ? registerForm?.EmtNumber : "",
  //         passport_id:
  //           IdType === "Passport ID" ? registerForm?.PassportNumber : "",
  //       }),
  //     });

  //     if (!response.ok) {
  //       throw new Error("Registration failed");
  //     }

  //     router.push(`/otp_verify/${registerForm.email}`);
  //   } catch (error) {
  //     setErrors((prev) => ({
  //       ...prev,
  //       register: { ...prev.register, email: "Registration failed" },
  //     }));
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateLogin()) return;

    setIsLoading(true);

    // Clear previous errors
    setErrors((prev) => ({
      ...prev,
      login: { email: "", password: "" },
    }));

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginForm.email.trim(),
        password: loginForm.password,
      });

      if (error) {
        throw error;
      }

      // Login successful → Supabase automatically sets the session
      // (stored in localStorage / cookies depending on your config)

      // Optional: save some user info the same way your old code did
      const storage = loginForm.remember ? localStorage : sessionStorage;
      storage.setItem("User", JSON.stringify(data?.user));

      // Redirect based on booking param
      const redirectTo = booking ? "/appointments/book" : "/account";

      router.push(redirectTo);
      router.refresh(); // Helps refresh server components if using Next.js App Router
    } catch (error) {
      let errorMessage = "Invalid credentials";

      // Improve error messages based on Supabase common responses
      if (error?.message?.includes("Invalid login credentials")) {
        errorMessage = "Invalid email or password";
      } else if (error?.message?.includes("Email not confirmed")) {
        errorMessage = "Please confirm your email before logging in";
      } else if (error?.message) {
        errorMessage = error.message;
      }

      setErrors((prev) => ({
        ...prev,
        login: {
          ...prev.login,
          password: errorMessage,
        },
      }));
    } finally {
      setIsLoading(false);
    }
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateRegister()) return;

    setIsLoading(true);
    setErrors((prev) => ({
      ...prev,
      register: { ...prev.register, general: "" },
    }));

    try {
      const { data, error } = await supabase.auth.signUp({
        email: registerForm.email.trim(),
        password: registerForm.password,
        options: {
          data: {
            full_name: registerForm.name.trim(),
            emirate_id:
              IdType === "Emirate ID" ? registerForm.EmtNumber.trim() : null,
            passport_id:
              IdType === "Passport ID"
                ? registerForm.PassportNumber.trim()
                : null,
          },
        },
      });

      if (error) throw error;

      if (data.session) {
        const { error } = await supabase.from("profiles").insert([
          {
            uid: data.user.id,
            email: registerForm.email.trim(),
            first_name: registerForm.name.trim(),
            role: "user",
            emirate_id:
              IdType === "Emirate ID" ? registerForm.EmtNumber.trim() : null,
            passport_id:
              IdType === "Passport ID"
                ? registerForm.PassportNumber.trim()
                : null,
          },
        ]);
        if (error) {
          setStatus({
            type: "error",
            message: "An error occurred. Please try again later.",
          });
        }

        setActiveTab("login");
        setLoginForm({
          email: registerForm.email,
          password: registerForm.password,
        });
      } else {
        setErrors((prev) => ({
          ...prev,
          register: {
            ...prev.register,
            general: "Please check your email to confirm your account.",
          },
        }));
      }
    } catch (error) {
      let message = error.message || "Registration failed";
      if (
        message.includes("duplicate key") ||
        message.includes("already registered")
      ) {
        message = "This email is already registered.";
      }
      setErrors((prev) => ({
        ...prev,
        register: { ...prev.register, general: message },
      }));
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Tabs
      defaultValue="login"
      value={activeTab}
      onValueChange={(value) => setActiveTab(value)}
      className="w-full max-w-md"
    >
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Login</TabsTrigger>
        <TabsTrigger value="register">Register</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
        <Card>
          <CardHeader>
            <CardTitle>Account Login</CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m.smith@example.com"
                  value={loginForm.email}
                  onChange={(e) =>
                    setLoginForm({
                      ...loginForm,
                      email: e.target.value,
                    })
                  }
                />
                {errors.login.email && (
                  <p className="text-sm text-red-500">{errors.login.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="/forgot-password"
                    className="text-sm text-brand-blue hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({
                      ...loginForm,
                      password: e.target.value,
                    })
                  }
                />
                {errors.login.password && (
                  <p className="text-sm text-red-500">
                    {errors.login.password}
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={loginForm.remember}
                  onCheckedChange={(checked) =>
                    setLoginForm({ ...loginForm, remember: checked })
                  }
                />
                <Label htmlFor="remember" className="text-sm">
                  Remember me
                </Label>
              </div>
              <Button
                type="submit"
                className="w-full bg-brand-blue hover:bg-brand-blue/90"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              {/* <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div> */}
            </div>
            {/* <div className="grid grid-cols-2 gap-4">
              <Button variant="outline">Google</Button>
              <Button variant="outline">Apple</Button>
            </div> */}
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="register">
        <Card>
          <CardHeader>
            <CardTitle>Create an Account</CardTitle>
            <CardDescription>
              Register to access our patient portal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <form onSubmit={handleRegister} className="space-y-4">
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
                    <SelectItem value="Emirate ID">Emirate ID</SelectItem>
                    <SelectItem value="Passport ID">Passport ID</SelectItem>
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
                    // value={EmtNumber}
                    type="text"
                    // onChange={(e) => setEmtNumber(e.target.value)}
                    maxLength={15}
                    value={registerForm.EmtNumber}
                    onChange={(e) =>
                      setRegisterForm({
                        ...registerForm,
                        EmtNumber: e.target.value,
                      })
                    }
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
                    // value={PassportNumber}
                    type="text"
                    value={registerForm.PassportNumber}
                    onChange={(e) =>
                      setRegisterForm({
                        ...registerForm,
                        PassportNumber: e.target.value,
                      })
                    }
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="new-name">Full Name</Label>
                <Input
                  id="new-name"
                  placeholder="Michael Smith"
                  value={registerForm.name}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      name: e.target.value,
                    })
                  }
                />
                {errors.register.name && (
                  <p className="text-sm text-red-500">{errors.register.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-email">Email</Label>
                <Input
                  id="new-email"
                  type="email"
                  placeholder="m.smith@example.com"
                  value={registerForm.email}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      email: e.target.value,
                    })
                  }
                />
                {errors.register.email && (
                  <p className="text-sm text-red-500">
                    {errors.register.email}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={registerForm.password}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      password: e.target.value,
                    })
                  }
                />
                {errors.register.password && (
                  <p className="text-sm text-red-500">
                    {errors.register.password}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={registerForm.confirmPassword}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      confirmPassword: e.target.value,
                    })
                  }
                />
                {errors.register.confirmPassword && (
                  <p className="text-sm text-red-500">
                    {errors.register.confirmPassword}
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={registerForm.terms}
                  onCheckedChange={(checked) =>
                    setRegisterForm({ ...registerForm, terms: checked })
                  }
                />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="text-brand-blue hover:underline"
                  >
                    terms and conditions
                  </Link>
                </Label>
              </div>
              {errors.register.terms && (
                <p className="text-sm text-red-500">{errors.register.terms}</p>
              )}
              <Button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-red/90"
                disabled={isLoading}
              >
                {isLoading ? "Registering..." : "Register"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

// Main Page Component
export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50 py-12">
      <div className="container grid flex-1 gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        <div className="flex flex-col justify-center space-y-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-blue">
                <HeartPulse className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">
                <span className="text-brand-blue">Smart</span>
                <span className="text-brand-red">care</span>
                <span> Polyclinic</span>
              </h2>
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Welcome to Your Health Portal
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Access your medical records, manage appointments, and communicate
              with your healthcare providers.
            </p>
          </div>
          <div className="relative h-[300px] overflow-hidden rounded-lg md:h-[400px]">
            <Image
              src={hero_img}
              alt="Smartcare Polyclinic"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Link href="/">
              <Button variant="outline">Return to Home</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">Need Help?</Button>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <Suspense fallback={<div>Loading...</div>}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
