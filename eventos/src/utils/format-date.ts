import { ptBR } from "date-fns/locale/pt-BR";
import { format } from "date-fns";

export function formatDate(dateString: string): string {

  if (!dateString) return "";

  const date = new Date(dateString);

  if (isNaN(date.getTime())) return "";

  const formattedDate = format(
    date,
    "dd/MM/yyyy 'às' HH'h'",
    { locale: ptBR }
  );

  return formattedDate;
}