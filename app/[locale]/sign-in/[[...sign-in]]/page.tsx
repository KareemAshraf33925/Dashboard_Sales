import { SignIn } from "@clerk/nextjs";

export default function Signin() {
  return (
    <div
      className="flex justify-center items-center flex-wrap h-dvh 
     bg-linear-to-b from-purple-900 to-purple-950"
    >
      <SignIn />
    </div>
  );
}
