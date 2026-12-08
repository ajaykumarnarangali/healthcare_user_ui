import { useEffect, useState } from "react";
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

    const [isFetching, setFetching] = useState<boolean>(true);
    const [fetchError, setFetchError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        getProfessionalInfo(controller.signal);
        return () => controller.abort()
    }, []);

    async function getProfessionalInfo(signal: AbortSignal) {
        setFetching(true);
        setFetchError(null);
        try {
            const result = await userService.getProfessionalProfile(signal);
            if (signal.aborted) return;
            if (result && result.data) {
                const {
                    clinicAddress,
                    latitude,
                    longitude,
                    offlineConsultationEnabled,
                    onlineConsultationEnabled,
                    offlineConsultationFee,
                    onlineConsultationFee,
                    ...professionalInitialValues
                } = ProfessionalInfoInitFormData;

                const clinicInitialValues = {
                    clinicAddress,
                    latitude,
                    longitude,
                    offlineConsultationEnabled,
                    onlineConsultationEnabled,
                    offlineConsultationFee,
                    onlineConsultationFee,
                };

                const professionalForm = mapResponseToInitialState(
                    professionalInitialValues,
                    result.data.professionalInfo ?? {}
                );

                const clinicForm = mapResponseToInitialState(
                    clinicInitialValues,
                    result.data.clinicInfo ?? {}
                );
                if (result.data.professionalInfo?.id) {
                    setMode("edit");
                }
                setInitFormData({
                    ...professionalForm,
                    ...clinicForm,
                });
            }
        } catch (error) {
            if (signal.aborted) return;
            setFetchError(getApiErrorMessage(error));
        } finally {
            if (!signal.aborted) {
                setFetching(false);
            }
        }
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
                result = await userService.updateProfessionalProfile(payload as ProfessionalInfoSubmitData);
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
                offlineConsultationFee,
                onlineConsultationFee,
                ...professionalInitialValues
            } = initFormData;

            const clinicInitialValues = {
                clinicAddress,
                latitude,
                longitude,
                offlineConsultationEnabled,
                onlineConsultationEnabled,
                offlineConsultationFee,
                onlineConsultationFee,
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
        isFetching,
        fetchError,
        initFormData,
        handleFormSubmit
    }
}