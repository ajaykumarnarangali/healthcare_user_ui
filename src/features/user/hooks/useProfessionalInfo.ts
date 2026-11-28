import { useState } from "react";



export function useProfessionalInfo() {


    const [mode, setMode] = useState<"create" | "edit">("create");
    async function handleFormSubmit(data: any) {

        console.log(data)

    }


    return {
        mode,
        handleFormSubmit
    }

}