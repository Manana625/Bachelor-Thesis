import { Button } from "@/components/ui/button";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="hidden lg:block h-20 w-full border-t-2 border-slate-200 p-2">
      <div className="max-w-screen-lg mx-auto flex items-center justify-evenly h-full">

        <Button size="lg" variant="ghost" className="w-full">
          <Image 
            src="/Mkhedruli.svg" 
            alt="Mkhedruli" 
            height={32} 
            width={40}
            className="mr-4 rounded-md"
          />
          Mkhedruli
        </Button>
        <Button size="lg" variant="ghost" className="w-full">
          <Image 
            src="/Nuskhuri.svg" 
            alt="Nuskhuri " 
            height={32} 
            width={40}
            className="mr-4 rounded-md"
          />
          Nuskhuri 
        </Button>
        <Button size="lg" variant="ghost" className="w-full">
          <Image 
            src="/Asomtavruli.svg" 
            alt="Asomtavruli" 
            height={32} 
            width={40}
            className="mr-4 rounded-md"
          />
          Asomtavruli
        </Button>

      </div>
    </footer>
  );
};
