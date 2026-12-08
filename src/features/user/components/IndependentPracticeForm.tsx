import { useCallback, useEffect, useRef, useState } from "react";
import LocationPicker from "./LocationPicker";
import { useFormContext } from "react-hook-form";
import type { Location } from '../types/user.professional';
import type { ProfessionalInfoFormData } from "../schemas/user.professional";
import { IconMapPin } from "../../../components/Icons";


type IndependentPracticeFormProps = {
    formManagement: {
        isFormEditable: boolean;
    };
};

function IndependentPracticeForm({ formManagement }: IndependentPracticeFormProps) {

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
        formState: { errors, defaultValues },
        setValue,
        trigger,
        watch
    } = useFormContext<ProfessionalInfoFormData>();

    const isIndependentPracticeEnabled = watch("independentPracticeEnabled") ?? false;

    const latitude = watch("latitude");
    const longitude = watch("longitude");

    const offlineField = registerField("offlineConsultationEnabled");
    const onlineField = registerField("onlineConsultationEnabled");

    const isOfflineEnabled = watch("offlineConsultationEnabled");
    const isOnlineEnabled = watch("onlineConsultationEnabled");

    const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
    const ContainerRef = useRef<HTMLDivElement>(null);

    const handleLocationSelect = useCallback((location: Location) => {
        if (
            !Number.isFinite(location.latitude) ||
            !Number.isFinite(location.longitude)
        ) {
            return;
        }

        setValue("latitude", Number(location.latitude), {
            shouldDirty: true,
            shouldValidate: true,
        });

        setValue("longitude", Number(location.longitude), {
            shouldDirty: true,
            shouldValidate: true,
        });
    }, [setValue]);

    function handleOpenMap() {
        setIsMapOpen(true);

        requestAnimationFrame(() => {
            ContainerRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "end"
            });
        });
    }

    const handleCloseMap = useCallback(() => {
        setIsMapOpen(false);
    }, []);

    useEffect(() => {
        if (!isIndependentPracticeEnabled) {
            setValue("clinicAddress", defaultValues?.clinicAddress);
            setValue("offlineConsultationEnabled", defaultValues?.offlineConsultationEnabled);
            setValue("onlineConsultationEnabled", defaultValues?.onlineConsultationEnabled);
            setValue("latitude", defaultValues?.latitude);
            setValue("longitude", defaultValues?.longitude);
            trigger([
                "clinicAddress",
                "offlineConsultationEnabled",
                "onlineConsultationEnabled",
                "latitude",
                "longitude",
            ]);
        }
    }, [isIndependentPracticeEnabled]);

    return (

        <div
            ref={ContainerRef}
            className="p-3 mt-4 pt-4 pb-6 lg:p-6 rounded-xl border border-slate-200
    bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
        >
            <h2 className="mb-3 lg:mb-6 text-sm font-bold text-text">
                Independent Practice
            </h2>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-4">

                {/* Independent Practice */}
                <div className="md:col-span-2 flex items-center justify-between gap-4 p-3 rounded-lg border border-slate-200">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="independentPracticeEnabled" className="text-sm font-semibold text-text">
                            Enable Independent Practice
                        </label>
                        <p className="text-xs text-text-muted">
                            Allow patients to book appointments at your own clinic.
                        </p>
                    </div>

                    <input
                        id="independentPracticeEnabled"
                        type="checkbox"
                        disabled={!isFormEditable}
                        className="h-4 w-4 shrink-0 cursor-pointer accent-primary"
                        {...registerField("independentPracticeEnabled")}
                    />
                </div>

                {/* Clinic Address */}
                <div className="flex flex-col gap-2 md:col-span-2">
                    <label htmlFor="clinicAddress" className="text-xs uppercase font-semibold text-text-muted">
                        Clinic Address
                    </label>
                    <textarea
                        id="clinicAddress"
                        rows={3}
                        placeholder="Enter your clinic address"
                        disabled={!isIndependentPracticeEnabled || !isFormEditable}
                        {...registerField("clinicAddress")}
                        className={`${getErrorInputClass(!!errors.clinicAddress)} h-auto py-3 placeholder:text-xs resize-none`}
                    />
                    {errors.clinicAddress && (
                        <p className="text-xs text-red-600" role="alert">
                            {errors.clinicAddress.message}
                        </p>
                    )}
                </div>

                {/* Consultation Modes */}
                <div className="flex flex-col gap-3 md:col-span-2">
                    <h3 className="text-xs uppercase font-semibold text-text-muted">
                        Consultation Modes
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label
                            htmlFor="offlineConsultationEnabled"
                            className={`flex items-center gap-3 p-3 rounded-lg border border-slate-200 ${isIndependentPracticeEnabled && isFormEditable
                                ? "cursor-pointer"
                                : "cursor-not-allowed opacity-50"
                                }`}
                        >
                            <input
                                id="offlineConsultationEnabled"
                                className="h-4 w-4 accent-primary"
                                type="checkbox"
                                disabled={!isIndependentPracticeEnabled || !isFormEditable}
                                {...offlineField}
                                onChange={async (e) => {
                                    await offlineField.onChange(e);
                                    await trigger([
                                        "offlineConsultationEnabled",
                                        "onlineConsultationEnabled",
                                    ]);
                                }}
                            />
                            <div className="flex flex-col gap-1">
                                <span className="text-sm font-semibold text-text">
                                    Offline Consultation
                                </span>
                                <span className="text-xs text-text-muted">
                                    Patients visit your clinic.
                                </span>
                            </div>
                        </label>

                        <label
                            htmlFor="onlineConsultationEnabled"
                            className={`flex items-center gap-3 p-3 rounded-lg border border-slate-200 ${isIndependentPracticeEnabled && isFormEditable
                                ? "cursor-pointer"
                                : "cursor-not-allowed opacity-50"
                                }`}
                        >
                            <input
                                id="onlineConsultationEnabled"
                                type="checkbox"
                                disabled={!isIndependentPracticeEnabled || !isFormEditable}
                                className="h-4 w-4 accent-primary"
                                {...onlineField}
                                onChange={async (e) => {
                                    await onlineField.onChange(e);
                                    await trigger([
                                        "offlineConsultationEnabled",
                                        "onlineConsultationEnabled",
                                    ]);
                                }}
                            />
                            <div className="flex flex-col gap-1">
                                <span className="text-sm font-semibold text-text">
                                    Online Consultation
                                </span>
                                <span className="text-xs text-text-muted">
                                    Consult patients remotely.
                                </span>
                            </div>
                        </label>
                    </div>
                </div>

                {errors.offlineConsultationEnabled &&
                    errors.onlineConsultationEnabled && (
                        <p className="text-xs text-red-600 md:col-span-2" role="alert">
                            {errors.offlineConsultationEnabled.message}
                        </p>
                    )
                }

                {/* Offline Consultation Fee */}
                {isIndependentPracticeEnabled && isOfflineEnabled && (
                    <div className="flex flex-col gap-2">
                        <label htmlFor="offlineConsultationFee" className="text-xs uppercase font-semibold text-text-muted">
                            Offline Consultation Fee
                        </label>
                        <input
                            id="offlineConsultationFee"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Enter offline consultation fee"
                            disabled={!isFormEditable}
                            {...registerField("offlineConsultationFee", {
                                valueAsNumber: true,
                            })}
                            className={getErrorInputClass(!!errors.offlineConsultationFee)}
                        />
                        {errors.offlineConsultationFee && (
                            <p className="text-xs text-red-600" role="alert">
                                {errors.offlineConsultationFee.message}
                            </p>
                        )}
                    </div>
                )}

                {/* Online Consultation Fee */}
                {isIndependentPracticeEnabled && isOnlineEnabled && (
                    <div className="flex flex-col gap-2">
                        <label htmlFor="onlineConsultationFee" className="text-xs uppercase font-semibold text-text-muted">
                            Online Consultation Fee
                        </label>
                        <input
                            id="onlineConsultationFee"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Enter online consultation fee"
                            disabled={!isFormEditable}
                            {...registerField("onlineConsultationFee", {
                                valueAsNumber: true,
                            })}
                            className={getErrorInputClass(!!errors.onlineConsultationFee)}
                        />
                        {errors.onlineConsultationFee && (
                            <p className="text-xs text-red-600" role="alert">
                                {errors.onlineConsultationFee.message}
                            </p>
                        )}
                    </div>
                )}

                {/* Clinic Location */}
                <div
                    className={`p-3 relative overflow-hidden pt-4 pb-6 mb-6 lg:p-6 rounded-xl border
                border-slate-200 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]
                transition-all duration-1000 ease-in-out
                ${isMapOpen ? "h-[400px]" : "h-auto"}
                md:col-span-2`}
                >
                    <h2 className="mb-3 lg:mb-6 text-sm font-bold text-text">
                        Clinic Location
                    </h2>

                    <div className="flex flex-col gap-3">
                        <div>
                            <label className="text-xs uppercase font-semibold text-text-muted">
                                Map Location
                            </label>
                            <p className="text-xs text-text-muted mt-1">
                                Select the exact location of your clinic on the map.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleOpenMap}
                            disabled={!isIndependentPracticeEnabled || !isFormEditable}
                            className={`w-fit flex items-center gap-2 text-[13px] font-semibold
                        text-primary border border-primary rounded-lg px-4 py-[10px]
                        transition-colors duration-200
                        ${isIndependentPracticeEnabled && isFormEditable
                                    ? "hover:bg-primary hover:text-white cursor-pointer"
                                    : "opacity-50 cursor-not-allowed"
                                }`}
                        >
                            Pick Clinic Location
                        </button>

                        {latitude && longitude && (
                            <div className="text-xs text-text-muted bg-slate-50 rounded-lg p-3">
                                <p className="font-semibold text-slate-700 flex items-center gap-1 mb-1">
                                    <IconMapPin size={16} /> Selected Location
                                </p>
                                <p>Latitude: {latitude}</p>
                                <p>Longitude: {longitude}</p>
                            </div>
                        )}
                    </div>

                    {isMapOpen && (
                        <div className="absolute inset-0 z-50">
                            <LocationPicker
                                currentLocation={
                                    typeof latitude === "number" && typeof longitude === "number"
                                        ? { latitude, longitude }
                                        : undefined
                                }
                                onLocationSelect={handleLocationSelect}
                                onClose={handleCloseMap}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default IndependentPracticeForm