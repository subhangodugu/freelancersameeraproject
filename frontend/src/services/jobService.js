import API from "../api/axios";

export const getJobs = () => {
    return API.get("/jobs/");
};
