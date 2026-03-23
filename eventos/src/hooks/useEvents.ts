import { useEffect, useState } from "react";
import type { EventWithId } from "../types";

const STORAGE_KEY = "events";

export function useEvents() {
  const [events, setEvents] = useState<EventWithId[]>([]);

  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) setEvents(JSON.parse(data));
  }, []);

  const save = (newEvents: EventWithId[]) => {
    setEvents(newEvents);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents));
  };

  const addEvent = (event: EventWithId) => {
    save([...events, event]);
  };

  const deleteEvent = (id: string) => {
    const filtered = events.filter((e) => e.id !== id);
    save(filtered);
  };

  return {
    events,
    addEvent,
    deleteEvent,
  };
}