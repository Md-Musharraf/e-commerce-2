import axios from "axios";

const instance = axios.create({
  baseURL: "http://192.168.1.100:3000",
  withCredentials: true,
});

export default instance;
