import { FormProvider, useForm, type UseFormReset } from "react-hook-form";
import IndependentPracticeForm from "./IndependentPracticeForm";
import ProfessionalDetailsForm from "./ProfessionalDetailsForm";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    getProfessionalSchema,
    type ProfessionalInfoFormData,
    type ProfessionalInfoSubmitData
} from "../schemas/user.professional";
import { useEffect, useState } from "react";


interface ProfessionalInfoFormProps {
    mode: "create" | "edit";
    initFormData: ProfessionalInfoFormData;
    handleFormSubmit: (
        data: ProfessionalInfoSubmitData,
        dirtyFields: Partial<Record<keyof ProfessionalInfoSubmitData, boolean>>,
        reset: UseFormReset<ProfessionalInfoFormData>
    ) => Promise<void>;

}
function ProfessionalInfoForm({ mode, initFormData, handleFormSubmit }: ProfessionalInfoFormProps) {

    const schema = getProfessionalSchema(mode);
    const [isFormEditable, setFormEditable] = useState<boolean>(mode === "create");
    const methods = useForm<ProfessionalInfoFormData, any, ProfessionalInfoSubmitData>({
        resolver: zodResolver(schema),
        defaultValues: initFormData
    });

    const handleCancel = () => {
        methods.reset();
        setFormEditable(false);
    }

    return (
        <div>
            <FormProvider {...methods}>
                <form className="pb-4 md:pb-6 lg:pb-10"
                    onSubmit={methods.handleSubmit(
                        (data) =>
                            handleFormSubmit(data, methods.formState.dirtyFields, methods.reset)
                                .then(() => setFormEditable(false))
                                .catch((error) => console.error(error)),
                        (errors) => console.log("Form validation errors:", errors)
                    )}
                >
                    <ProfessionalDetailsForm
                        formManagement={{ isFormEditable }}
                    />
                    <IndependentPracticeForm
                        formManagement={{ isFormEditable }}
                    />
                    <div className="flex w-full justify-end gap-2 mt-4">
                        {
                            mode === "create" && (
                                <button
                                    type="submit"
                                    className="flex gap-2 text-[13px] font-semibold text-primary border
                                        rounded-lg border-primary items-center px-4 py-[10px]
                                        hover:bg-primary hover:text-white
                                        transition-colors duration-200 ease-in-out"
                                >
                                    {methods.formState.isSubmitting ? "Creating..." : "Create Profile"}
                                </button>
                            )
                        }
                        {
                            mode === "edit" && (isFormEditable ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="flex gap-2 text-[13px] text-text border rounded-lg border-[#E1E5EA] items-center px-4 py-[10px]"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="flex gap-2 text-nowrap text-[13px] text-white font-bold rounded-lg items-center px-4 py-[10px] bg-primary"
                                    >
                                        {methods.formState.isSubmitting ? "Saving..." : "Save Changes"}
                                    </button>
                                </>
                            ) :
                                (
                                    <button
                                        type="button"
                                        className="flex gap-2 text-[13px] font-semibold text-primary border rounded-lg border-primary items-center px-4 py-[10px]"
                                        onClick={() => setFormEditable?.(true)}
                                    >
                                        Edit Profile
                                    </button>
                                ))
                        }
                    </div>
                </form>
            </FormProvider>
        </div >
    )
}

export default ProfessionalInfoForm