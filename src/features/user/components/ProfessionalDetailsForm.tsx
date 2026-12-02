import { useFormContext } from 'react-hook-form';
import type { ProfessionalInfoFormData } from '../schemas/user.professional';

type ProfessionalDetailsFormProps = {
    formManagement: {
        isFormEditable: boolean;
    };
};
function ProfessionalDetailsForm({ formManagement }: ProfessionalDetailsFormProps) {

    const { isFormEditable } = formManagement;
    const inputClass = `h-[42px] w-full px-3 border rounded-lg outline-none text-xs 
                        bg-slate-100 border-slate-200 text-text-muted cursor-default`;

    const getErrorInputClass = (hasError: boolean) =>
        `${inputClass} ${hasError
            ? "border-red-500 focus:ring-2 focus:ring-red-500/10"
            : ""
        }`;

    const {
        register: registerField,
        formState: { errors }
    } = useFormContext<ProfessionalInfoFormData>();

    return (
        <div>
            {/* Professional Header */}
            <div
                className="p-4 lg:p-6 mb-4 rounded-xl border
                        border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
            >
                <div>
                    <h2 className="text-base lg:text-lg font-semibold text-slate-800">
                        Professional Information
                    </h2>

                    <p className="text-xs lg:text-sm text-slate-500 mt-1">
                        Manage your medical qualifications, license details and independent practice information.
                    </p>

                    <span className="inline-flex mt-2 text-[10px] lg:text-xs font-medium text-primary bg-blue-50 px-2.5 py-1 rounded-md">
                        Professional Profile
                    </span>
                </div>
            </div>

            {/* Professional Information */}
            <div className="p-3 pt-4 pb-6 lg:p-6 rounded-xl border border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                <h2 className="mb-3 lg:mb-6 text-sm font-bold text-text">
                    Professional Information
                </h2>

                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-4">

                    {/* License Number */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="licenseNumber" className="text-xs uppercase font-semibold text-text-muted">
                            Medical License Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="licenseNumber"
                            type="text"
                            placeholder="Enter medical license number"
                            readOnly={!isFormEditable}
                            {...registerField("licenseNumber")}
                            aria-invalid={!!errors.licenseNumber}
                            className={`${getErrorInputClass(!!errors.licenseNumber)} placeholder:text-xs`}
                        />
                        {errors.licenseNumber && (
                            <p className="text-xs text-red-600" role="alert">
                                {errors.licenseNumber.message}
                            </p>
                        )}
                    </div>

                    {/* Specialization */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="specialization" className="text-xs uppercase font-semibold text-text-muted">
                            Specialization <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="specialization"
                            type="text"
                            placeholder="Enter your specialization"
                            readOnly={!isFormEditable}
                            {...registerField("specialization")}
                            aria-invalid={!!errors.specialization}
                            className={`${getErrorInputClass(!!errors.specialization)} placeholder:text-xs`}
                        />
                        {errors.specialization && (
                            <p className="text-xs text-red-600" role="alert">
                                {errors.specialization.message}
                            </p>
                        )}
                    </div>

                    {/* Qualification */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="qualification" className="text-xs uppercase font-semibold text-text-muted">
                            Qualification <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="qualification"
                            type="text"
                            placeholder="Enter your qualification"
                            readOnly={!isFormEditable}
                            {...registerField("qualification")}
                            aria-invalid={!!errors.qualification}
                            className={`${getErrorInputClass(!!errors.qualification)} placeholder:text-xs`}
                        />
                        {errors.qualification && (
                            <p className="text-xs text-red-600" role="alert">
                                {errors.qualification.message}
                            </p>
                        )}
                    </div>

                    {/* Experience Years */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="experienceYears" className="text-xs uppercase font-semibold text-text-muted">
                            Years of Experience <span className="text-red-500">*</span>
                        </label>
                        <input
                            id="experienceYears"
                            type="number"
                            step="0.1"
                            min="0"
                            placeholder="Enter years of experience"
                            readOnly={!isFormEditable}
                            {...registerField("experienceYears", { valueAsNumber: true })}
                            aria-invalid={!!errors.experienceYears}
                            className={`${getErrorInputClass(!!errors.experienceYears)} placeholder:text-xs`}
                        />
                        {errors.experienceYears && (
                            <p className="text-xs text-red-600" role="alert">
                                {errors.experienceYears.message}
                            </p>
                        )}
                    </div>

                    {/* Bio */}
                    <div className="flex flex-col md:col-span-2 gap-2">
                        <label htmlFor="bio" className="text-xs uppercase font-semibold text-text-muted">
                            Professional Bio
                        </label>
                        <textarea
                            id="bio"
                            rows={4}
                            placeholder="Write a short professional bio"
                            readOnly={!isFormEditable}
                            {...registerField("bio")}
                            aria-invalid={!!errors.bio}
                            className={`${getErrorInputClass(!!errors.bio)} h-auto py-3 placeholder:text-xs resize-none`}
                        />
                        {errors.bio && (
                            <p className="text-xs text-red-600" role="alert">
                                {errors.bio.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfessionalDetailsForm