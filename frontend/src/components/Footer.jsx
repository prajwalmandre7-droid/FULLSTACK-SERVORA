// import { Wrench, Instagram, Mail, Phone } from "lucide-react";

// function Footer() {
//   return (
//     <footer className="footer">
//       <div className="container footer-grid">
//         <div className="footer-brand">
//           <a href="#home" className="brand footer-logo">
//             <span className="brand-icon"><Wrench size={22} /></span>
//             SERVORA<span className="brand-dot">.</span>
//           </a>

//           <p>
//             Connecting skilled hands with people who need
//             reliable services. Skills meet opportunities.
//           </p>

//           <div className="social-links">

//             <a href="#join" aria-label="Instagram">IG</a>
//             <a href="#join" aria-label="Facebook">f</a>

//           </div>
//         </div>

//         <div>
//           <h4>Explore</h4>
//           <a href="#services">Our services</a>
//           <a href="#workers">Find workers</a>
//           <a href="#how-it-works">How it works</a>
//         </div>

//         <div>
//           <h4>For workers</h4>
//           <a href="#join">Join Servora</a>
//           <a href="#join">Worker registration</a>
//           <a href="#join">Benefits</a>
//         </div>

//         <div>
//           <h4>Contact</h4>
//           <p><Mail size={16} /> hello@servora.in</p>
//           <p><Phone size={16} /> Contact details coming soon</p>
//         </div>
//       </div>

//       <div className="container footer-bottom">
//         <p>© 2026 Servora. All rights reserved.</p>
//         <p>Built to connect skills with opportunities.</p>
//       </div>
//     </footer>
//   );
// }

// export default Footer;





import { Wrench, Mail, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <a href="#home" className="brand footer-logo">
            <span className="brand-icon">
              <Wrench size={22} />
            </span>
            SERVORA<span className="brand-dot">.</span>
          </a>

          <p>
            Connecting skilled hands with people who need
            reliable services. Skills meet opportunities.
          </p>

          <div className="social-links">
            <a href="#join" aria-label="Instagram">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href="#join" aria-label="Facebook">f</a>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <a href="#services">Our services</a>
          <a href="#workers">Find workers</a>
          <a href="#how-it-works">How it works</a>
        </div>

        <div>
          <h4>For workers</h4>
          <a href="#join">Join Servora</a>
          <a href="#join">Worker registration</a>
          <a href="#join">Benefits</a>
        </div>

        <div>
          <h4>Contact</h4>
          <p><Mail size={16} /> hello@servora.in</p>
          <p><Phone size={16} /> Contact details coming soon</p>
        </div>

      </div>

      <div className="container footer-bottom">
        <p>© 2026 Servora. All rights reserved.</p>
        <p>Built to connect skills with opportunities.</p>
      </div>
    </footer>
  );
}

export default Footer;
