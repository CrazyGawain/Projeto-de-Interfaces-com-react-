import { useState, useMemo } from "react";
import EventList from "./components/event-list";
import SearchBar from "./components/search-bar";
import Title from "./components/title";
import { useEvents } from "../../hooks/useEvents";
import styled from "styled-components";

function Home() {
  const { events } = useEvents();
  const [search, setSearch] = useState("");

  const filteredEvents = useMemo(() => {
    return events.filter((event) =>
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [events, search]);

  return (
    <div>
      <Hero>

        <h1>🎬 Catálogo de Filmes</h1>

        <p>
          Registre os filmes que você já assistiu e monte sua própria
          biblioteca pessoal. Acompanhe seu histórico e organize tudo em um só lugar.
        </p>

      </Hero>

      <SearchBar value={search} onChange={setSearch} />

      <Title searchValue={search} />

      <EventList events={filteredEvents} searchTerm={search} />
    </div>
  );
}

export default Home;

const Hero = styled.div`
  background: ${({ theme }) => theme.cardBg};
  padding: 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  border: 1px solid ${({ theme }) => theme.border};

  h1 {
    margin-bottom: 10px;
  }

  p {
    color: ${({ theme }) => theme.text};
  }
`;