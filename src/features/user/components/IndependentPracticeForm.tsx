import { useCallback, useRef, useState } from "react";
import LocationPicker from "./LocationPicker";
import { useFormContext } from "react-hook-form";
import type { Location } from '../types/user.professional';
import type { ProfessionalInfoFormData } from "../schemas/user.professional";
import { IconMapPin } from "../../../components/Icons";


function IndependentPracticeForm() {

    const inputClass = `h-[42px] w-full px-3 border rounded-lg outline-none text-xs 
                        bg-slate-100 border-slate-200 text-text-muted cursor-default`;

    const getErrorInputClass = (hasError: boolean) =>
        `${inputClass} ${hasError
            ? "border-red-500 focus:ring-2 focus:ring-red-500/10"
            : ""
        }`;

    const {
        register: registerField,
        formState: { errors },
        setValue,
        getValues
    } = useFormContext<ProfessionalInfoFormData>();

    const latitude = getValues("latitude");
    const longitude = getValues("longitude");

    const [isMapOpen, setIsMapOpen] = useState<boolean>(false);
    const ContainerRef = useRef<HTMLDivElement>(null);

    const handleLocationSelect = useCallback((location: Location) => {
        if (
            !Number.isFinite(location.latitude) ||
            !Number.isFinite(location.longitude)
        ) {
            return;
        }

        console.log(location)

        setValue("latitude", Number(location.latitude));
        setValue("longitude", Number(location.longitude));
    }, []);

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

    return (
        <div
            ref={ContainerRef}
            className="p-3 mt-4 pt-4 pb-6 lg:p-6 rounded-xl border border-slate-200
            bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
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
                        className="h-4 w-4 shrink-0 cursor-pointer accent-primary"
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
                        readOnly={false}
                        className={`${getErrorInputClass(false)} h-auto py-3 placeholder:text-xs resize-none`}
                    />
                </div>

                {/* Consultation Modes */}
                <div className="flex flex-col gap-3 md:col-span-2">
                    <h3 className="text-xs uppercase font-semibold text-text-muted">
                        Consultation Modes
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label
                            htmlFor="offlineConsultationEnabled"
                            className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer"
                        >
                            <input
                                id="offlineConsultationEnabled"
                                type="checkbox"
                                className="h-4 w-4 accent-primary"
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
                            className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer"
                        >
                            <input
                                id="onlineConsultationEnabled"
                                type="checkbox"
                                className="h-4 w-4 accent-primary"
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

                {/* clinic location */}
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
                            // disabled={!isFormEditable}
                            className="w-fit flex items-center gap-2 text-[13px] font-semibold text-primary border border-primary rounded-lg px-4 py-[10px] hover:bg-primary hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Pick Hospital Location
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
                                currentLocation={{
                                    latitude: Number(latitude),
                                    longitude: Number(longitude)
                                }}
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