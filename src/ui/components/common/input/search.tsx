import { Space } from '../../../../constants/size'
import styled from 'styled-components'
import SearchIcon from '@mui/icons-material/Search';
import React from 'react';

const SearchDiv = styled.div`
    background-color: #1f2128;
    width: 600px;
    border-radius: 24px;
    padding: ${Space.s} ${Space.base};
    align-items: center;
    display: flex;
    flex-direction: row;
    gap: ${Space.s};
`
const SearchIconDiv = styled.div``

const SearchTextDiv = styled.input`
    background-color: transparent;
    border: none;
    flex: 1;
    color: white;
    font-size: 14px;
    &::placeholder {
        color: #9aa3b2;
    }
    &:focus {
        outline: none;
    }
`

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchComponent: React.FC<Props> = ({ value, onChange, placeholder = 'Search' }) => {
    return (
        <SearchDiv>
            <SearchIconDiv>
                <SearchIcon />
            </SearchIconDiv>
            <SearchTextDiv
              placeholder={placeholder}
              value={value}
              onChange={(e) => onChange(e.target.value)}
            />
        </SearchDiv>
    )
}
export default React.memo(SearchComponent);
