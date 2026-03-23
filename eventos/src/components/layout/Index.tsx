import Header from "./Header";
import { PageContent } from "./styles";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Header />
      <PageContent>
        <Outlet />
      </PageContent>
    </>
  );
}

export default Layout;