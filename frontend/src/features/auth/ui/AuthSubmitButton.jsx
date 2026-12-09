import { Button } from "@heroui/react";

const AuthSubmitButton = ({ children, ...props }) => (
  <Button
    type="submit"
    className="w-full bg-purple-700 text-white font-semibold py-2 rounded-lg shadow-sm hover:bg-purple-800 transition-all border-none"
    {...props}
  >
    {children}
  </Button>
);

export default AuthSubmitButton;
