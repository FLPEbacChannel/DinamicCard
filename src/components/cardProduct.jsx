import { Card, BoxImg,  Name, Price, Button } from './styles';
import { useState } from 'react';

export function CardProduct() {

    const [added, setAdded] = useState(false);

    return (
        <Card>
            <BoxImg>
                <img src="./laptop.png" alt="laptop" />
            </BoxImg>
            <Name>Notebook Gamer</Name>
            <Price>R$ 4.500,00</Price>

            <Button
            added={added}
            onClick={() => setAdded(!added)}
            >
                {added ? 'Added ✔' : "Add"}
            </Button>
        </Card>
    )
}