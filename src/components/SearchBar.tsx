import styled from 'styled-components';

const SearchBarContainer = styled.input``;

type SearchBarType = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarType) {
  return (
    <SearchBarContainer
      type='input'
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
