import { api } from "../../../services/api";
import type { ProfessionalInfoSubmitData } from "../schemas/user.professional";

export async function getUserProfile() {
    const response = await api.get("/user/profile");
    return response.data;
}

export async function createUserProfile(data: FormData) {
    const response = await api.post("/user/profile", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
}

export async function updateUserProfile(data: FormData) {
    const response = await api.patch("/user/profile", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
}

export async function createProfessionalProfile(data: ProfessionalInfoSubmitData) {
    const response = await api.post("/doctor/professional-info", data);

    return response.data;
}

export async function getProfessionalProfile(signal: AbortSignal) {
    const response = await api.get("/doctor/professional-info", {
        signal,
    });

    return response.data;
}

export async function updateProfessionalProfile(
    data: ProfessionalInfoSubmitData
) {
    const response = await api.patch("/doctor/professional-info", data);

    return response.data;
}