import axios from "axios";

const api=axios.create({
    baseURL:"https://dummyjson.com"    //Dummy JSON base
});

export default api;
