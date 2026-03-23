import { Col, Row } from "reactstrap";
import EventCard from "../../../components/card";
import type { EventWithId } from "../../../types";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import { formatDate } from "../../../utils/format-date";
import { useEvents } from "../../../hooks/useEvents";

function EventList({
  events,
  searchTerm,
}: {
  events: EventWithId[];
  searchTerm: string;
}) {

  const navigate = useNavigate();
  const { deleteEvent } = useEvents();

  const handleGoDetails = useCallback(
    (id: string) => {
      navigate(`/details-event/${id}`);
    },
    [navigate]
  );

  const handleEdit = (id: string) => {
    navigate(`/create-event?id=${id}`);
  };

  const handleDelete = (id: string) => {
    if (confirm("Deseja excluir este filme?")) {
      deleteEvent(id);
    }
  };

  if (events.length === 0) {
    return (
      <p className="text-muted">
        {searchTerm
          ? `Nenhum resultado encontrado para "${searchTerm}"`
          : "Nenhum filme cadastrado ainda."}
      </p>
    );
  }

  return (
    <Row>
      {events.map((event) => (
        <Col key={event.id} sm="12" md="6" lg="4" className="mb-4">

          <EventCard
            title={event.title}
            description={event.description}
            category={`${formatDate(event.date)} • ${event.category.name}`}
            image={event.imageUrl}

            mainButton={{
              label: "Ver",
              action: () => handleGoDetails(event.id),
            }}

            secondaryButton={{
              label: "Editar",
              action: () => handleEdit(event.id),
            }}

          />

          <button
            style={{
              marginTop: "5px",
              width: "100%",
              background: "red",
              color: "white",
              border: "none",
              padding: "5px",
              borderRadius: "5px"
            }}
            onClick={() => handleDelete(event.id)}
          >
            Excluir
          </button>

        </Col>
      ))}
    </Row>
  );
}

export default EventList;