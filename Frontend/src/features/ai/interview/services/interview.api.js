import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
});

export const generateInterviewReposrts = async ({ jobDescription, selfDescription, resume }) => {
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resume);
    try {
        const response = await api.post("/api/interview", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getAllInterviewReports = async () => {
    try {
        const response = await api.get("/api/interview");
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getInterviewReportById = async (id) => {
    try {
        const response = await api.get(`/api/interview/report/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
}
export const deleteInterviewReportById = async (id) => {
    try {
        const response = await api.delete(`/api/interview/report/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
}