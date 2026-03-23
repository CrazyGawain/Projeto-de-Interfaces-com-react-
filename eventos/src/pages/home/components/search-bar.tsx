import { ContainerSearch, InputSearch } from "../styles";
import type { ChangeEvent } from "react";

interface SearchBarProps {
  value: string;
  onChange: (newValue: string) => void;
}

function SearchBar({ onChange, value }: SearchBarProps) {
  return (
    <ContainerSearch>
      <InputSearch
        type="text"
        placeholder="🔍 Buscar filmes..."
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
      />
    </ContainerSearch>
  );
}

export default SearchBar;