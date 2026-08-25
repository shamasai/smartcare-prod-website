"use client";

import React from "react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMobile } from "@/hooks/use-mobile";
import Logo from "../public/Logo.svg";
// import Link from "next/link"

export function Header() {
  const isMobile = useMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  console.log("User in Header:", user);
  useEffect(() => {
    const userString =
      localStorage.getItem("User") || sessionStorage.getItem("User");
    const UserData = userString ? JSON.parse(userString) : null;
    setUser(UserData);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("User");
    sessionStorage.removeItem("User");
    setUser(null);
    setShowDropdown(false);
    // optionally redirect
    window.location.href = "/login";
  };
  // const handleAccountClick=()=>{
  //   window.location.href = "/account";
  // }
  // should correctly show "Usama"F

  return (
    <>
      <div className="w-full bg-blue-600 text-white text-center py-2.5 px-4 text-xs sm:text-sm font-poppins flex items-center justify-center">
        <span className="flex">
          Book an appointment through this website or call us at{" "}
          <a
            href="tel:+97143793562"
            className="text-white hover:underline focus:underline outline-none ml-1.5 sm:ml-2"
          >
            +971 (0) 4379 3562
          </a>
        </span>
      </div>
      <header className="sticky top-0 z-50 w-full border-b bg-white supports-[backdrop-filter]:bg-white">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            {/* <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-blue">
            <HeartPulse className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold">
            <span className="text-brand-blue">Smart</span>
            <span className="text-brand-red">care</span>
            <span> Polyclinic</span>
          </span> */}
            <div>
              <Image
                src={Logo}
                alt="Smartcare Polyclinic Logo"
                // Above the fold on every page — Next flags it as the LCP
                // element otherwise.
                priority
                className="object-contain w-full h-[70px]"
              />
            </div>
          </Link>
          {isMobile ? (
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/about" onClick={() => setIsOpen(false)}>
                    About Us
                  </Link>
                  <Link href="/team" onClick={() => setIsOpen(false)}>
                    Meet the Team
                  </Link>
                  <Link href="/doctors" onClick={() => setIsOpen(false)}>
                    Doctors
                  </Link>
                  <Link href="/departments" onClick={() => setIsOpen(false)}>
                    Departments
                  </Link>

                  <Link href="/aesthetics" onClick={() => setIsOpen(false)}>
                    Aesthetics
                  </Link>

                  <Link href="/AIMachines/smart_ai" onClick={() => setIsOpen(false)}>
                    Smart AI Hydrafacial
                  </Link>

                  <Link href="/AIMachines/mnRF" onClick={() => setIsOpen(false)}>
                    MicroneedlingRF
                  </Link>

                  <Link href="/AIMachines/GentleMax" onClick={() => setIsOpen(false)}>
                    Laser Removal by Candela
                  </Link>
                  {/* <Link href="/doctors" onClick={() => setIsOpen(false)}>
                  Doctors
                </Link> */}
                  <Link
                    href="/packages"
                    onClick={() => setIsOpen(false)}
                  >
                    Packages &amp; Prices
                  </Link>
                  <Link
                    href="/appointments/book"
                    onClick={() => setIsOpen(false)}
                  >
                    Book Appointment
                  </Link>
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Contact
                  </Link>
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    Login
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          ) : (
            <div className="hidden md:flex md:items-center md:space-x-4 lg:space-x-6 desktop_view_nav_items">
              <NavigationMenu>
                <NavigationMenuList>
                  {/* <NavigationMenuItem>
                  <Link href="/">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>Home</NavigationMenuLink>
                  </Link>
                </NavigationMenuItem> */}
                  {/* <NavigationMenuItem>
                    <Link href="/about">
                      <NavigationMenuLink
                        className={navigationMenuTriggerStyle()}
                      >
                        About Us
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem> */}

                  <NavigationMenuItem>
                    <NavigationMenuTrigger>About</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="w-[400px] gap-3 p-4 md:w-[500px]  lg:w-[400px]">
                        <ListItem href="/about" title="About Us"></ListItem>
                        <ListItem href="/team" title="Meet the Team"></ListItem>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  {/* <NavigationMenuItem>
                  <NavigationMenuTrigger>Departments</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      <ListItem
                        href="/departments/Cardiology"
                        title="Cardiology"
                      >
                        Heart care specialists and treatments
                      </ListItem>
                      <ListItem href="/departments/Neurology" title="Neurology">
                        Brain and nervous system care
                      </ListItem>
                      <ListItem href="/departments/Dentistry" title="Dentistry">
                        Bone and joint specialists
                      </ListItem>
                      <ListItem
                        href="/departments/Dermatology"
                        title="Dermatology"
                      >
                        Child healthcare specialists
                      </ListItem>
                      <ListItem href="/departments" title="View All">
                        See all departments and specialties
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem> */}
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                      <Link href="/doctors">Doctors</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Departments</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="w-[400px] gap-3 p-4 md:w-[500px]  lg:w-[400px]">
                        <ListItem
                          href="/departments"
                          title="Departments"
                        ></ListItem>
                        <ListItem
                          href="/AIMachines/smart_ai"
                          title="Smart AI Hydrafacial"
                        ></ListItem>
                        <ListItem
                          href="/AIMachines/mnRF"
                          title="MicroneedlingRF"
                        ></ListItem>
                        <ListItem
                          href="/AIMachines/GentleMax"
                          title="Laser Removal by Candela"
                        ></ListItem>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  {/* <NavigationMenuItem>
                    <Link href="/departments">
                      <NavigationMenuLink
                        className={navigationMenuTriggerStyle()}
                      >
                        Departments
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem> */}
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                      <Link href="/aesthetics">Aesthetics</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  {/* <NavigationMenuItem>
                  <Link href="/doctors">
                    <NavigationMenuLink
                      className={navigationMenuTriggerStyle()}
                    >
                      Doctors
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem> */}
                  {user ? (
                    <NavigationMenuItem>
                      <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                        <Link href="/appointments/book">Book Appointment</Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ) : (
                    <>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>
                          Appointment
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="w-[400px] gap-3 p-4 md:w-[500px]  lg:w-[400px]">
                            <ListItem
                              href="/appointments/book"
                              title="Book"
                            ></ListItem>
                            <ListItem
                              href="/appointments/verify"
                              title="Manage"
                            ></ListItem>
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </>
                  )}

                  <NavigationMenuItem>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                      <Link href="/packages">
                        Packages &amp; Prices
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                      <Link href="/contact">Contact</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              {user ? (
                <>
                  <Button
                    className="bg-brand-blue hover:bg-brand-blue/90 text-white"
                    onClick={() => setShowDropdown((prev) => !prev)}
                  >
                    {user?.user_metadata?.full_name}{" "}
                  </Button>
                  <div className="absolute mt-32 right-8">
                    {showDropdown && (
                      <>
                        <div className="bg-white shadow-md rounded-md z-50">
                          <button
                            className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                            onClick={handleLogout}
                          >
                            Logout
                          </button>
                        </div>
                        <div className="bg-white shadow-md rounded-md z-50">
                          <Link href={"/account"}>
                            <button className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                              My Account
                            </button>
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button className="bg-brand-blue hover:bg-brand-blue/90 text-white">
                      Login
                    </Button>
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </header>
    </>
  );
}

const ListItem = React.forwardRef(
  ({ className, title, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <a
            ref={ref}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className,
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
              {children}
            </p>
          </a>
        </NavigationMenuLink>
      </li>
    );
  },
);
ListItem.displayName = "ListItem";
