import { FormProvider, useForm } from "react-hook-form";
import IndependentPracticeForm from "./IndependentPracticeForm";
import ProfessionalDetailsForm from "./ProfessionalDetailsForm";
import type { ProfessionalInfoFormData } from "../schemas/user.professional";


interface ProfessionalInfoFormProps {
    mode: "create" | "edit";
    handleFormSubmit: (data: ProfessionalInfoFormData) => Promise<void>;
}
function ProfessionalInfoForm({ mode, handleFormSubmit }: ProfessionalInfoFormProps) {

    const methods = useForm();
    return (
        <div>
            <FormProvider {...methods}>
                <form className="pb-4 md:pb-6 lg:pb-10" onSubmit={methods.handleSubmit(handleFormSubmit)}>
                    <ProfessionalDetailsForm />
                    <IndependentPracticeForm />

                    <button
                        type="submit"
                        className="flex gap-2 mt-4 text-nowrap text-[13px] text-white font-semibold 
                        rounded-lg items-center px-4 py-[10px] bg-primary"
                    >
                        {methods.formState.isSubmitting
                            ? "Saving..."
                            : mode === "create"
                                ? "Create Professional Profile"
                                : "Save Changes"}
                    </button>
                </form>
            </FormProvider>
        </div>
    )
}

export default ProfessionalInfoForm