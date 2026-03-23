import { Button, CardBody, CardText, CardTitle } from "reactstrap";
import { CardWrapper, ImageWrapper } from "./styles";

interface ButtonAction {
  label: string;
  action: () => void;
}

interface EventCardProps {
  title: string;
  category: string;
  description: string;
  image?: string;
  mainButton?: ButtonAction;
  secondaryButton?: ButtonAction;
}

function EventCard({
  title,
  category,
  description,
  image,
  mainButton,
  secondaryButton,
}: EventCardProps) {
  return (
    <CardWrapper>

      <ImageWrapper>
        <img
          src={image || "https://via.placeholder.com/400x200"}
          alt={title}
        />
      </ImageWrapper>

      <CardBody className="d-flex flex-column">

        <CardTitle tag="h5">
          {title}
        </CardTitle>

        <small className="text-muted mb-2">
          🎬 {category}
        </small>

        <CardText className="flex-grow-1">
          {description.length > 120
            ? description.substring(0, 120) + "..."
            : description}
        </CardText>

        {(mainButton || secondaryButton) && (
          <div className="d-flex justify-content-between mt-3">

            {mainButton && (
              <Button
                outline
                color="primary"
                size="sm"
                onClick={mainButton.action}
              >
                {mainButton.label}
              </Button>
            )}

            {secondaryButton && (
              <Button
                color="success"
                size="sm"
                onClick={secondaryButton.action}
              >
                {secondaryButton.label}
              </Button>
            )}

          </div>
        )}

      </CardBody>

    </CardWrapper>
  );
}

export default EventCard;