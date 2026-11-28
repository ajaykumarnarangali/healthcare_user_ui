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

    experienceYears: z.string()
        .trim()
        .transform(value => value === "" ? undefined : Number(value))
        .pipe(
            z.number()
                .min(0, "Experience cannot be negative")
                .optional()
        )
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

    latitude: z.string()
        .trim()
        .transform(value => value === "" ? undefined : Number(value))
        .pipe(
            z.number()
                .min(-90, "Latitude must be between -90 and 90")
                .max(90, "Latitude must be between -90 and 90")
                .optional()
        )
        .optional(),

    longitude: z.string()
        .trim()
        .transform(value => value === "" ? undefined : Number(value))
        .pipe(
            z.number()
                .min(-180, "Longitude must be between -180 and 180")
                .max(180, "Longitude must be between -180 and 180")
                .optional()
        )
        .optional(),

    offlineConsultationEnabled: z.boolean().optional(),
    onlineConsultationEnabled: z.boolean().optional(),
});

export type ProfessionalInfoFormData = z.infer<
    typeof professionalInfoSchema
>;