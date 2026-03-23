import styled from "styled-components";
import { Navbar, NavbarBrand } from "reactstrap";

/* Navbar */
export const StyledNavbar = styled(Navbar)`
  background-color: ${({ theme }) => theme.cardBg};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  padding: 1rem 0;
`;

/* Logo */
export const StyledBrand = styled(NavbarBrand)`
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;
`;

/* CONTEÚDO DA PÁGINA (isso estava faltando) */
export const PageContent = styled.main`
  padding: 2rem;
  min-height: calc(100vh - 80px);
  background-color: ${({ theme }) => theme.body};
`;