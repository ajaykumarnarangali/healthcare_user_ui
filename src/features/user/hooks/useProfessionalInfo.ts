import { useState } from "react";
import { ProfessionalInfoInitFormData, type ProfessionalInfoSubmitData } from "../schemas/user.professional";



export function useProfessionalInfo() {


    const [mode, setMode] = useState<"create" | "edit">("create");
    const [initFormData, setInitFormData] = useState(ProfessionalInfoInitFormData);
    async function handleFormSubmit(data: ProfessionalInfoSubmitData) {

        console.log(data)

    }


    return {
        mode,
        initFormData,
        handleFormSubmit
    }

}