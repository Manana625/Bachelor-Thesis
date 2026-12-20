import { Sidebar } from "@/components/sidebar";
import { MobileHeader } from "@/components/mobile-header";

type Props = {
  children: React.ReactNode;
};

const MainLayout = ({
  children,
}: Props) => {
  return (
    <>
      <MobileHeader />
      <Sidebar className="hidden lg:flex bg-white" />
      <main className="lg:pl-[256px] h-full pt-[50px] lg:pt-0 bg-[#f9f7f3]">
        <div className="max-w-[1056px] mx-auto pt-6 h-full">
          {children}
        </div>
      </main>
    </>
  );
};
 
export default MainLayout;
