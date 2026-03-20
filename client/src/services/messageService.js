import axios from "axios";
import { API_URL } from "./authService";


export const getMessages = (receiverId, token) => {
    
    return axios.get(`${API_URL}/messages/${receiverId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
