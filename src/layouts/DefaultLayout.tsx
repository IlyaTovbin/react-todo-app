import type { ReactNode } from "react";

function DefaultLayout({ children }: { children: ReactNode }) {
  return (
    <div className="md:w-9/12 mx-auto bg-sky-600 min-h-screen">
      <div className="p-5">{children}</div>
    </div>
  );
}

export default DefaultLayout;
