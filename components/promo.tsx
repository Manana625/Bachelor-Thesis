import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";

export const Promo = () => {
  return (
    <div className="border-dashed border-2 rounded-sm p-4 space-y-4 bg-[#fcfbf9]">
      <div className="space-y-2">
        <div className="flex items-center gap-x-2">
          <Image
            src="/unlimited.svg"
            alt="Pro"
            height={26}
            width={26}
          />
          <h3 className="font-bold text-lg">
            Subscribe to Pro
          </h3>
        </div>
        <p className="text-muted-foreground">
          Get unlimited hearts and more!
        </p>
      </div>
      <Button
        asChild
        variant="super"
        className="w-full"
        size="lg"
      >
        <Link href="/shop">
          Click to Upgrade
        </Link>
      </Button>
    </div>
  );
};
