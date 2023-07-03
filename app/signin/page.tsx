import GoogleButton from "@/components/GoogleButton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
};

const SignIn = async () => {
  return (
    <div>
      <h1>Sign In</h1>
      <GoogleButton />
    </div>
  );
};

export default SignIn;
