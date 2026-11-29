import { useEffect, useRef, useState } from "react"

export default function Test(){
    const [tab, setTab] = useState<number[]>([10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
    const [s, setS] = useState<{a: number, b: number}[]>([]);

    
    useEffect(() => {
        tab.sort((a,b) => {
            setS(s => [...s, {a: a, b: b}])
        })
    }, [])
    return(
    <>
        {
            s.sort((a,b) => b - a).map((e, i) => (
                <h1>{i} – {e.a} , {e.b}</h1>
            ))
        }
    </>
    )
}