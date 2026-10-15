import React, { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import PageLoader from "../components/PageLoader";
import ScrollToTop from "../components/ScrollToTop";

const MainLayout = () => {
  return (
    <div>
      <ScrollToTop />
      <ScrollRestoration />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  );
};

export default MainLayout;