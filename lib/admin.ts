import { auth } from "@clerk/nextjs/server"

const adminIds = [
  "user_2xlU9RiZLrKPmLiQGv72POaevke",
];

export const isAdmin = async () => {
  const { userId } = await auth();

  if (!userId) {
    return false;
  }
  
  return adminIds.indexOf(userId) !== -1;
};
