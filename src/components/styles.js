import styled from 'styled-components';


export const Card = styled.div`
    border: 1px solid #ddd;
    border-radius: 10px;
    padding: 16px;
    width: 250px;
    text-align: center;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;

export const BoxImg = styled.div`
    max-width: 200px;
    object-fit: contain;

    img {
        width: 100%;
    }
    
`

export const Name = styled.h2`
    font-size: 18px;
    margin-bottom: 10px;
`;

export const Price = styled.p`
    font-size: 16px;
    font-weight: bold;
    color: #333;
`;

export const Button = styled.button`
    margin-top: 12px;
    padding: 10px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    color: white;
    font-size: bold;

    background-color: ${(props) => 
    props.adicionado ? "#198754" : "#6c757d"};
    transition: 0.3s;

    &:hover {
        opacity: 0.85;
    }
`;
