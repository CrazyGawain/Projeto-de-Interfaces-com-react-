import { useEvents } from "../../hooks/useEvents";
import EventList from "../home/components/event-list";

function Library() {
  const { events } = useEvents();

  return (
    <div>
      <h1>📚 Minha Biblioteca</h1>

      <p style={{ marginTop: "10px", marginBottom: "20px" }}>
        Aqui estão todos os filmes que você já cadastrou.
      </p>

      <EventList events={events} searchTerm="" />
    </div>
  );
}

export default Library;