import { Button, Container } from "reactstrap";
import { TopNavigation, BrandLogo } from "./styles";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

function Header() {

  return (

    <TopNavigation>

      <Container className="d-flex justify-content-between">

        <BrandLogo tag={Link} to="/">

          <img
            src={logo}
            alt="logo"
            style={{ height: 40 }}
          />

          Event Manager

        </BrandLogo>

        <Button
          tag={Link}
          to="/create-event"
          color="primary"
        >
          Novo Evento
        </Button>

      </Container>

    </TopNavigation>

  );

}

export default Header;