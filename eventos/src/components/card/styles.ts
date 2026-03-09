import { Card } from "reactstrap";
import styled from "styled-components";

/*
Container principal do card
*/
export const CardWrapper = styled(Card)`
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #ddd;
`;

/*
Container da imagem
*/
export const ImageWrapper = styled.div`
  height: 180px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;