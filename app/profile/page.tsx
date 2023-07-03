import { authConfig } from "@/configs/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";

export const metadata: Metadata = {
  title: "Profile",
};

const Profile = async () => {
  const session = await getServerSession(authConfig);

  return (
    <div>
      <h1>Profile of {session?.user?.name}</h1>
      {session?.user?.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={session.user.image} alt="" />
      )}
    </div>
  );
};

export default Profile;
