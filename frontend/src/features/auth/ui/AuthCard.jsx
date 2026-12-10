import { Link } from "react-router-dom";

const AuthCard = ({ title, subtitle, footerText, footerLinkTo, footerLinkLabel, children }) => (
  <div className="min-h-screen flex items-center justify-center bg-black">
    <div className="w-full max-w-md rounded-2xl bg-zinc-900 p-8 shadow-lg border border-zinc-800">
      <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
      <p className="text-zinc-400 mb-6">{subtitle}</p>
      {children}
      <div className="text-center text-sm mt-6 text-zinc-400">
        {footerText}{" "}
        <Link
          to={footerLinkTo}
          className="text-purple-400 underline hover:text-purple-200 font-semibold"
        >
          {footerLinkLabel}
        </Link>
      </div>
    </div>
  </div>
);

export default AuthCard;
