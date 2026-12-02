import ProfessionalInfoForm from "../components/ProfessionalInfoForm"
import { useProfessionalInfo } from "../hooks/useProfessionalInfo"

function ProfessionalInfo() {

    const {
        mode,
        initFormData,
        handleFormSubmit
    } = useProfessionalInfo();

    return (
        <div className="p-4 lg:p-6 w-full h-full"> 
            <div className="max-w-[720px]">
                <ProfessionalInfoForm
                    {...{ mode, initFormData, handleFormSubmit }}
                />
            </div>
        </div>
    )
}

export default ProfessionalInfo