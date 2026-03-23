import { Button, Form, FormFeedback, FormGroup, Input, Label } from "reactstrap";
import styled from "styled-components";
import type { Category, EventFormData, FormErrors } from "../../../types";
import type { ChangeEvent, FormEvent } from "react";

interface EventFormProps {
  formData: EventFormData;
  categories: Category[];
  errors: FormErrors;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: FormEvent) => void;
  resetForm?: () => void;
  isLoadingCategories?: boolean;
}

function EventForm({
  formData,
  categories,
  errors,
  onChange,
  onSubmit,
  isLoadingCategories,
  resetForm,
}: EventFormProps) {
  return (
    <FormContainer>
      <h3>🎬 Cadastrar Filme</h3>

      <Form onSubmit={onSubmit} className="mt-4">
        <FormGroup>
          <Label>Título</Label>
          <Input
            name="title"
            value={formData.title}
            onChange={onChange}
            invalid={!!errors.title}
          />
          <FormFeedback>{errors.title}</FormFeedback>
        </FormGroup>

        <FormGroup>
          <Label>Gênero</Label>
          <Input
            type="select"
            name="categoryId"
            value={formData.categoryId}
            onChange={onChange}
            invalid={!!errors.categoryId}
          >
            <option value="">
              {isLoadingCategories ? "Carregando..." : "Selecionar gênero"}
            </option>

            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </Input>
          <FormFeedback>{errors.categoryId}</FormFeedback>
        </FormGroup>

        <FormGroup>
          <Label>Data</Label>
          <Input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={onChange}
            invalid={!!errors.date}
          />
          <FormFeedback>{errors.date}</FormFeedback>
        </FormGroup>

        <FormGroup>
          <Label>Imagem</Label>
          <Input
            name="imageUrl"
            value={formData.imageUrl}
            onChange={onChange}
          />
        </FormGroup>

        <FormGroup>
          <Label>Descrição</Label>
          <Input
            type="textarea"
            name="description"
            rows="4"
            value={formData.description}
            onChange={onChange}
            invalid={!!errors.description}
          />
          <FormFeedback>{errors.description}</FormFeedback>
        </FormGroup>

        <div className="d-flex justify-content-between">
          {resetForm && (
            <Button color="secondary" onClick={resetForm}>
              Limpar
            </Button>
          )}
          <Button color="primary">Salvar</Button>
        </div>
      </Form>
    </FormContainer>
  );
}

export default EventForm;

const FormContainer = styled.div`
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background-color: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
`;