import PageStateHandler from "../../../components/PageStateHandler";
import ProfessionalInfoForm from "../components/ProfessionalInfoForm"
import { useProfessionalInfo } from "../hooks/useProfessionalInfo"

function ProfessionalInfo() {

    const {
        mode,
        isFetching,
        fetchError,
        initFormData,
        handleFormSubmit
    } = useProfessionalInfo();

    return (
        <div className="p-4 lg:p-6 w-full h-full">
            <div className="max-w-[720px]">
                <PageStateHandler isLoading={isFetching} error={fetchError}>
                    <ProfessionalInfoForm
                        {...{ mode, initFormData, handleFormSubmit }}
                    />
                </PageStateHandler>
            </div>
        </div>
    )
}

export default ProfessionalInfo