import { Navbar, NavbarBrand } from "reactstrap";
import styled from "styled-components";

/* Navbar principal */

export const TopNavigation = styled(Navbar)`
  border-bottom: 1px solid #ddd;
  background-color: #ffffff;
`;

/* Logo + nome da aplicação */

export const BrandLogo = styled(NavbarBrand)`
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`;

/* Área principal da página */

export const PageContent = styled.main`
  min-height: 80vh;
  padding-top: 25px;
`;