import styled from 'styled-components';

const StyledSearchBar = styled.input`
  border: 0;
  border-radius: 5px;
  padding-left: 7px;
  color: #a1a1a1ff;
  height: 25px;
  width: 100%;
`;

type SearchBarType = {
  value: string;
  onChange: (value: string) => void;
  className: string;
  placeholder: string;
};

export default function SearchBar({
  value,
  onChange,
  className,
  placeholder,
}: SearchBarType) {
  return (
    <StyledSearchBar
      type='input'
      value={value}
      className={className}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}
