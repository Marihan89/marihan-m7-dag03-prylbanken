// Steg 2 · useState: komponentens minne. Ändras state ritar React om komponenten.
// UPPGIFT: Gör en räknare.
//   - const [antal, setAntal] = useState(0);
//   - <p> med texten "Antal dagar: " och antal
//   - tre knappar: Plus (antal + 1), Minus (antal - 1, avstängd när antal är 0) och Nollställ (tillbaka till 0)

import { useState } from 'react'
import Button from './Button'

//   - Tips: onClick={() => setAntal(antal + 1)}
export default function Raknare() {
    const [count, setCount] = useState(0)

    return (
        <>
            <p>Antal dagar: {count}</p>
            <Button onClick={() => setCount(count + 1)}>Plus</Button>
            <Button
                onClick={() => {
                    count - 1 > 0 ? setCount(count - 1) : setCount(0)
                }}
                disabled={!Boolean(count)}
            >
                Minus
            </Button>
            <Button onClick={() => setCount(0)}>Nollställ</Button>
        </>
    )
}
