import { Link } from 'react-router-dom';
import { Heart, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-grey">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <Heart className="h-4 w-4" />
              </div>
              <span className="font-heading text-lg font-bold text-primary">HopeMove</span>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary">
              Empowering paralysis and stroke patients with structured rehabilitation, caregiver
              support, and compassionate recovery tools.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wide text-text">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <Link to="/" className="transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/auth" className="transition-colors hover:text-primary">
                  Login / Signup
                </Link>
              </li>
              <li>
                <Link to="/exercises" className="transition-colors hover:text-primary">
                  Exercises
                </Link>
              </li>
              <li>
                <Link to="/doctor" className="transition-colors hover:text-primary">
                  Doctor Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wide text-text">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                support@hopemove.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                +1 (800) 555-0199
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} HopeMove. All rights reserved. Built with care for recovery.
        </div>
      </div>
    </footer>
  );
}
