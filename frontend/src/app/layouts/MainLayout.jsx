import React, { Suspense } from "react";
import { Outlet } from "react-router";
import PageLoader from "../components/PageLoader";

const MainLayout = () => {
  return (
    <div>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  );
};

export default MainLayout;