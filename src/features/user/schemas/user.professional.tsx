import { z } from "zod";

export const professionalInfoSchema = z.object({
    licenseNumber: z.string()
        .trim()
        .transform(value => value === "" ? undefined : value)
        .pipe(
            z.string()
                .min(10, "License number must contain at least 10 characters")
                .max(100, "License number cannot exceed 100 characters")
                .optional()
        )
        .optional(),

    experienceYears: z.number()
        .min(0, "Experience cannot be negative")
        .max(60, "Experience cannot exceed 60 years")
        .optional(),

    specialization: z.string()
        .trim()
        .transform(value => value === "" ? undefined : value)
        .pipe(
            z.string()
                .min(2, "Specialization must contain at least 2 characters")
                .max(100, "Specialization cannot exceed 100 characters")
                .optional()
        )
        .optional(),

    qualification: z.string()
        .trim()
        .transform(value => value === "" ? undefined : value)
        .pipe(
            z.string()
                .min(2, "Qualification must contain at least 2 characters")
                .max(255, "Qualification cannot exceed 255 characters")
                .optional()
        )
        .optional(),

    clinicAddress: z
        .string()
        .trim()
        .transform(value => value === "" ? undefined : value)
        .pipe(
            z.string()
                .min(5, "Clinic address must contain at least 5 characters")
                .max(500, "Clinic address cannot exceed 500 characters")
                .optional()
        )
        .nullable()
        .optional(),

    bio: z
        .string()
        .trim()
        .transform(value => value === "" ? undefined : value)
        .pipe(
            z.string()
                .min(10, "Bio must contain at least 10 characters")
                .max(1000, "Bio cannot exceed 1000 characters")
                .optional()
        )
        .optional(),

    independentPracticeEnabled: z.boolean().optional(),

    latitude: z.number()
        .min(-90, "Latitude must be between -90 and 90")
        .max(90, "Latitude must be between -90 and 90")
        .nullable()
        .optional(),

    longitude: z.number()
        .min(-180, "Longitude must be between -180 and 180")
        .max(180, "Longitude must be between -180 and 180")
        .nullable()
        .optional(),

    offlineConsultationEnabled: z.boolean().optional(),
    onlineConsultationEnabled: z.boolean().optional(),

    offlineConsultationFee: z.number()
        .min(0, "Offline consultation fee cannot be negative")
        .optional(),

    onlineConsultationFee: z.number()
        .min(0, "Online consultation fee cannot be negative")
        .optional()
});

export function getProfessionalSchema(mode: "create" | "edit") {
    return professionalInfoSchema.superRefine((data, ctx) => {
        if (mode === "create") {
            const requiredFields = [
                { field: "licenseNumber", label: "Medical license number" },
                { field: "specialization", label: "Specialization" },
                { field: "qualification", label: "Qualification" },
                { field: "experienceYears", label: "Experience years" },
            ] as const;

            for (const { field, label } of requiredFields) {
                if (!data[field]) {
                    ctx.addIssue({
                        code: "custom",
                        path: [field],
                        message: `${label} is required`,
                    });
                }
            }
        }
        if (data.independentPracticeEnabled) {
            const clinicRequiredFields = [
                { field: "clinicAddress", label: "Clinic address" },
            ] as const;

            for (const { field, label } of clinicRequiredFields) {
                if (!data[field]) {
                    ctx.addIssue({
                        code: "custom",
                        path: [field],
                        message: `${label} is required`,
                    });
                }
            }

            if (!data.offlineConsultationEnabled && !data.onlineConsultationEnabled) {
                ctx.addIssue({
                    code: "custom",
                    path: ["offlineConsultationEnabled"],
                    message: "Select at least one consultation mode",
                });

                ctx.addIssue({
                    code: "custom",
                    path: ["onlineConsultationEnabled"],
                    message: "Select at least one consultation mode",
                });
            }

            if (data.offlineConsultationEnabled && data.offlineConsultationFee == null) {
                ctx.addIssue({
                    code: "custom",
                    path: ["offlineConsultationFee"],
                    message: "Offline consultation fee is required",
                });
            }

            if (data.onlineConsultationEnabled && data.onlineConsultationFee == null) {
                ctx.addIssue({
                    code: "custom",
                    path: ["onlineConsultationFee"],
                    message: "Online consultation fee is required",
                });
            }
        }

        if (
            (data.latitude !== undefined && data.longitude === undefined) ||
            (data.latitude === undefined && data.longitude !== undefined)
        ) {
            ctx.addIssue({
                code: "custom",
                path: ["latitude"],
                message: "Both latitude and longitude must be provided together",
            });
        }
    });
}

export type ProfessionalInfoFormData = z.input<typeof professionalInfoSchema>;
export type ProfessionalInfoSubmitData = z.output<typeof professionalInfoSchema>;

export const ProfessionalInfoInitFormData: ProfessionalInfoFormData = {
    licenseNumber: "",
    experienceYears: 0,
    specialization: "",
    qualification: "",
    clinicAddress: "",
    bio: "",
    independentPracticeEnabled: false,
    latitude: undefined,
    longitude: undefined,
    offlineConsultationEnabled: false,
    onlineConsultationEnabled: false,
    offlineConsultationFee: undefined,
    onlineConsultationFee: undefined,
};