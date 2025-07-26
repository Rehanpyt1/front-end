import instance from "@/libs/axios/instance";
import endpoint from "./endpoint.constant";

const userServices = {
  getUsers: (params?: string) => instance.get(`${endpoint.USER}?${params}`),
};

export default userServices;
