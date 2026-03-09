import { Col, Row } from "reactstrap";
import EventCard from "../../../components/card";
import type { EventWithId } from "../../../types";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import { formatDate } from "../../../utils/format-date";

function EventList({
  events,
  searchTerm,
}: {
  events: EventWithId[];
  searchTerm: string;
}) {

  const navigate = useNavigate();

  const handleGoDetails = useCallback(
    (id: string) => {
      navigate(`/details-event/${id}`);
    },
    [navigate]
  );

  if (events.length === 0) {
    return (
      <p className="text-muted">
        {searchTerm
          ? `Nenhum resultado encontrado para "${searchTerm}"`
          : "Nenhum evento registrado ainda."}
      </p>
    );
  }

  return (
    <Row>
      {events.map((event) => (
        <Col key={event.id} sm="12" md="6" lg="4" className="mb-4">

          <EventCard
            title={event.title}
            category={`${formatDate(event.date)} • ${event.category.name}`}
            description={event.description}
            image={event.imageUrl || undefined}

            mainButton={{
              label: "Ver detalhes",
              action: () => handleGoDetails(event.id),
            }}

            secondaryButton={{
              label: "Inscreva-se",
              action: () => {},
            }}
          />

        </Col>
      ))}
    </Row>
  );
}

export default EventList;