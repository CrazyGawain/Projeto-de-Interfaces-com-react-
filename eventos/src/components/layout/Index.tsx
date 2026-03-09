import Header from "./header";
import Footer from "./footer";
import { Outlet } from "react-router-dom";
import { PageContent } from "./styles";

function Layout() {

  return (

    <>

      <Header />

      <PageContent className="container">

        <Outlet />

      </PageContent>

      <Footer />

    </>

  );

}

export default Layout;