import { useState } from "react";
import {
    ProfessionalInfoInitFormData,
    type ProfessionalInfoSubmitData
} from "../schemas/user.professional";
import {
    createPayload,
    isPayloadEmpty,
    mapResponseToInitialState
} from "../../../utils/formhelper";
import * as userService from "../services/user.service";
import { toast } from "sonner";
import { getApiErrorMessage } from "../../../utils/getApiErrorMessage";
import type { UseFormReset } from "react-hook-form";



export function useProfessionalInfo() {


    const [mode, setMode] = useState<"create" | "edit">("create");
    const [initFormData, setInitFormData] = useState(ProfessionalInfoInitFormData);

    async function getProfessionalInfo() {

    }

    async function handleFormSubmit(
        data: ProfessionalInfoSubmitData,
        dirtyFields: Partial<Record<keyof ProfessionalInfoSubmitData, boolean>>,
        reset: UseFormReset<ProfessionalInfoSubmitData>
    ) {

        if (!data.independentPracticeEnabled) {
            data.clinicAddress = null;
            data.latitude = null;
            data.longitude = null;
            data.offlineConsultationEnabled = false;
            data.onlineConsultationEnabled = false;
        }

        const payload =
            mode === "create"
                ? createPayload(data, "all")
                : createPayload(data, "dirty", dirtyFields);


        console.log("payload", payload);

        const payloadEmpty = isPayloadEmpty(payload);

        if (payloadEmpty) {
            toast.error("No changes detected.");
            return;
        }

        let result;
        try {
            if (mode === "create") {
                result = await userService.createProfessionalProfile(payload as ProfessionalInfoSubmitData);
                setMode("edit");
            } else {

            }
            toast.success(result.message);
        } catch (error) {
            toast.error(getApiErrorMessage(error));
        }

        if (result && result.data) {
            const {
                clinicAddress,
                latitude,
                longitude,
                offlineConsultationEnabled,
                onlineConsultationEnabled,
                ...professionalInitialValues
            } = ProfessionalInfoInitFormData;

            const clinicInitialValues = {
                clinicAddress,
                latitude,
                longitude,
                offlineConsultationEnabled,
                onlineConsultationEnabled,
            };

            const professionalForm = mapResponseToInitialState(
                professionalInitialValues,
                result.data.professionalInfo ?? {}
            );

            const clinicForm = mapResponseToInitialState(
                clinicInitialValues,
                result.data.clinicInfo ?? {}
            );

            reset({
                ...professionalForm,
                ...clinicForm,
            } as ProfessionalInfoSubmitData);
        }
    }


    return {
        mode,
        initFormData,
        handleFormSubmit
    }

}