import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  Linkedin,
  Tiktok,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container px-4 md:px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Smart Care Polyclinic</h3>
            <p className="text-sm text-muted-foreground">
              Providing quality healthcare services with compassion and
              expertise.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://www.facebook.com/profile.php?id=61579755227282"
                className="text-muted-foreground hover:text-foreground"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              {/* <Link
                href="https://www.linkedin.com/company/smart-care-polyclinic/"
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">Linkedin</span>
              </Link> */}
              <Link
                href="https://www.instagram.com/smartcareclinic.ae"
                className="text-muted-foreground hover:text-foreground"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://www.tiktok.com/@smartcareclinic.ae"
                className="text-muted-foreground hover:text-foreground"
              >
                <img
                  src="https://www.tiktok.com/favicon.ico"
                  alt="TikTok"
                  className="h-5 w-5"
                />
                <span className="sr-only">TikTok</span>
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/departments"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Departments
                </Link>
              </li>
              <li>
                <Link
                  href="/aesthetics"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Smart Aesthetics
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Blogs
                </Link>
              </li>
              {/* <li>
                <Link
                  href="/doctors"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Doctors
                </Link>
              </li> */}
              <li>
                <Link
                  href="/appointments/book"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  href="/refund"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Refund Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Departments</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/departments/General%20Practitioner"
                  className="text-muted-foreground hover:text-foreground"
                >
                  General Practitioner
                </Link>
              </li>
              <li>
                <Link
                  href="/departments/Obstetrics%20and%20Gynaecology"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Obstetrics and Gynaecology
                </Link>
              </li>
              <li>
                <Link
                  href="/departments/Dentistry"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Dentistry
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>+971 (0) 4379 3562</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>smart@smcare.ae</span>
              </li>
              <li>
                <address className="not-italic">
                  29 Doha Centre, Al Maktoum Rd, Deira, Dubai, United Arab
                  Emirates
                </address>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Smartcare Polyclinic. All rights
            reserved.
          </p>
          <p className="mt-4">MOH License - 22DBHWV4-220925</p>
        </div>
      </div>
    </footer>
  );
}
