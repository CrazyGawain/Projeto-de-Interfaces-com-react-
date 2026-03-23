interface TitleProps {
  searchValue: string;
}

function Title({ searchValue }: TitleProps) {
  return (
    <h2>
      {searchValue.length > 0
        ? `Resultado da busca: ${searchValue}`
        : "Catálogo de Filmes"}
    </h2>
  );
}

export default Title;