'use client';

import { useEffect } from "react";

export default function Error({error, reset}: {error: Error, reset: () => void}) {
    useEffect(()=>{
        console.error("Error in invoice action:", error);
    }, [error])

    return (
        <main>
            <h2>Ups!</h2>
            <button onClick={() => reset()}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >Try again</button>
        </main>
    )
}