import axios from "axios";
import { API_URL } from "./authService";

export const getUsers = () => {
    return axios.get(`${API_URL}/users/`);
};