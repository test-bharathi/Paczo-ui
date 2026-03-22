import axios from "axios";

const getProduct = () => {
  axios
    .get("https://staging-alpha-api.justact.co.in/system-configs?role=agent")
    .then((res) => res.data);
};

export default {
  getProduct,
};
