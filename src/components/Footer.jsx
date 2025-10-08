const Footer = () => {
  const contactInfo = {
    address: {
      line1: 'Rukmini Knowledge Park, Kattigenahalli,',
      line2: 'Bangalore - 560064',
    },
    phone: '+91 7892062118',
    website: 'www.biodapt.in',
    email: 'biodpackaging@gmail.com',
    hours: {
      weekday: 'Monday - Friday: 9am – 6pm',
      saturday: 'Saturday: 9am – 12pm',
    },
  };

  return (
    <footer className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h3>
            <ul className="space-y-4">
              {/* Address */}
              <li className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 text-primary">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <circle
                      cx="12"
                      cy="11"
                      r="2.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                  </svg>
                </span>
                <div className="text-gray-700">
                  {contactInfo.address.line1}
                  <br />
                  {contactInfo.address.line2}
                </div>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <span className="flex-shrink-0 text-primary">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22 16.92v2a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.14 3.2 2 2 0 0 1 4.11 1h2a2 2 0 0 1 2 1.72 12.7 12.7 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l2.27-1.27a2 2 0 0 1 2.11.45 12.7 12.7 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                  </svg>
                </span>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </li>

              {/* Website */}
              <li className="flex items-center gap-3">
                <span className="flex-shrink-0 text-primary">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <path
                      d="M3 12h18M12 3c2.5 2.6 4 5.6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.6-4-9s1.5-6.4 4-9z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                  </svg>
                </span>
                <a
                  href={`https://${contactInfo.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-primary transition-colors"
                >
                  {contactInfo.website}
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <span className="flex-shrink-0 text-primary">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 4h16v16H4z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <path
                      d="M4 6l8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      fill="none"
                    />
                  </svg>
                </span>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-gray-700 hover:text-primary transition-colors break-all"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="flex flex-col justify-center">
            <div className="space-y-2 text-gray-700">
              <div>{contactInfo.hours.weekday}</div>
              <div>{contactInfo.hours.saturday}</div>
            </div>
          </div>

          {/* Logo and Brand */}
          <div className="flex flex-col items-start md:items-end justify-center gap-4">
            <img
              src="/assets/logo/biodlogo.png"
              alt="Bio D logo"
              className="h-16 w-auto"
            />
            <div className="text-2xl font-bold text-primary">Bio D</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
