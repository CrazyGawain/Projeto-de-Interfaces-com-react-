import { Button, Container } from "reactstrap";
import { StyledNavbar, StyledBrand } from "./styles";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

function Header() {
  return (
    <StyledNavbar>
      <Container className="d-flex justify-content-between">

        <StyledBrand tag={Link} to="/">
          <img src={logo} alt="logo" style={{ height: 40 }} />
          🎬 Movie Manager
        </StyledBrand>

        <div className="d-flex gap-2">
          <Button tag={Link} to="/library" color="secondary">
            Biblioteca
          </Button>

          <Button tag={Link} to="/create-event" color="primary">
            Novo Filme
          </Button>
        </div>

      </Container>
    </StyledNavbar>
  );
}

export default Header;