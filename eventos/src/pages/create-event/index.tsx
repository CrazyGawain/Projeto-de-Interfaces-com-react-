import { useState } from "react";
import EventForm from "./components/EventForm";
import { useCategories } from "../../hooks/useCategories";
import { useEvents } from "../../hooks/useEvents";
import { useNavigate, useSearchParams } from "react-router-dom";
import { validateEventForm } from "../../utils/validateEventForm";
import type { EventFormData } from "../../types";

const INITIAL_FORM: EventFormData = {
  title: "",
  description: "",
  date: "",
  imageUrl: "",
  categoryId: "",
};

function CreateEvent() {
  const [formData, setFormData] = useState<EventFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<any>({});

  const { categories, isLoading } = useCategories();
  const { events, addEvent } = useEvents();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const editId = searchParams.get("id");

  // 👉 preencher dados se for edição
  useState(() => {
    if (editId) {
      const event = events.find((e) => e.id === editId);
      if (event) {
        setFormData({
          title: event.title,
          description: event.description,
          date: event.date,
          imageUrl: event.imageUrl,
          categoryId: event.category.id,
        });
      }
    }
  });

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const { errors, isValid } = validateEventForm(formData);
    setErrors(errors);

    if (!isValid) return;

    const category = categories.find(
      (c) => c.id === formData.categoryId
    );

    if (!category) return;

    if (editId) {
      // 👉 EDITAR
      const updated = events.map((e) =>
        e.id === editId
          ? {
              ...e,
              ...formData,
              category,
            }
          : e
      );

      localStorage.setItem("events", JSON.stringify(updated));
    } else {
      // 👉 CRIAR
      addEvent({
        id: crypto.randomUUID(),
        ...formData,
        category,
      });
    }

    navigate("/");
  };

  return (
    <EventForm
      formData={formData}
      categories={categories}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isLoadingCategories={isLoading}
    />
  );
}

export default CreateEvent;