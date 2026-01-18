import { UserProfile } from "@clerk/nextjs";

export const metadata = {
  title: "Profile",
};

export default function Profile() {
  return (
    <div className="flex justify-center items-center my-10 w-1/2">
      <div className="h-1/3 w-full ">
        <UserProfile />
      </div>
    </div>
  );
}
