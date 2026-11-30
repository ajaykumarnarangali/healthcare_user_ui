import { useState } from "react";
import {
    ProfessionalInfoInitFormData,
    type ProfessionalInfoSubmitData
} from "../schemas/user.professional";
import { createFormData, isFormDataEmpty } from "../../../utils/formhelper";
import { toast } from "sonner";



export function useProfessionalInfo() {


    const [mode, setMode] = useState<"create" | "edit">("create");
    const [initFormData, setInitFormData] = useState(ProfessionalInfoInitFormData);

    async function getProfessionalInfo() {

    }

    async function handleFormSubmit(
        data: ProfessionalInfoSubmitData,
        dirtyFields: Partial<Record<keyof ProfessionalInfoSubmitData, boolean>>
    ) {

        if (!data.independentPracticeEnabled) {
            data.clinicAddress = null;
            data.latitude = null;
            data.longitude = null;
            data.offlineConsultationEnabled = false;
            data.onlineConsultationEnabled = false;
        }

        const formData =
            mode === "create"
                ? createFormData(data, "all")
                : createFormData(data, "dirty", dirtyFields);

        const isFormEmpty = isFormDataEmpty(formData);
        
        if (isFormEmpty) {
            toast.error("No changes detected.");
            return;
        }


    }


    return {
        mode,
        initFormData,
        handleFormSubmit
    }

}