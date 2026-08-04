import NavbarInfintyTxt from "@/components/NavbarInfintyTxt";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <NavbarInfintyTxt />
      {children}
    </div>
  );
};

export default layout;
