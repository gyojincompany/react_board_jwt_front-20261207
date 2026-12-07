import axios from "axios";

const api = axios.create({
    baseURL: "http://192.168.0.21:8080",
    headers: {
        "Content-Type":"application/json"
    }
});

//API 요청이 백엔드로 가기전에 JWT 자동 추가
api.interceptors.request.use((config)=> {

    const token = localStorage.getItem("token");
    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});

export default api;