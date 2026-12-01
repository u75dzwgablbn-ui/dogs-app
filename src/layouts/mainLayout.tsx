import { Outlet } from "react-router";
import { TopNav } from "../components/topNav/topNav";

export const MainLayout = () => {
  return (
    <>
      <TopNav />

      <main>
        <Outlet />
      </main>
    </>
  );
};
