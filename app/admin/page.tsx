import dynamic from "next/dynamic";
import { redirect } from "next/navigation";

import { isAdmin } from "@/lib/admin";

const App = dynamic(() => import("./app"), { ssr: !!false });

const AdminPage = async () => {
  const userIsAdmin = await isAdmin();
  
  if (!userIsAdmin) {
    redirect("/");
  }

  return ( 
    <App />
  );
};
 
export default AdminPage;
