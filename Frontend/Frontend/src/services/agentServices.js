import API from "./api";
import axios from "axios";



const API_URL = "http://127.0.0.1:8000/agents";

export const getAgent = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching agents:", error);
    throw error;
  }
};

export const createAgent = async (agentData) =>{
  console.log("create agent in api services:::", agentData)
  try{
    const response = await axios.post(API_URL,agentData)
    return response.data

  } catch (error) {
    console.error("Error while creating agents",error)
    throw error
  }
}

// export const getAgents = async () => {
//   print("getagents in agent service")
//   const response = await API.get("/agents");
//   print("response:::", response)
//   return response.data;
// };

// export const createAgent = async (agentData) => {
//   console.log(import.meta.env)
//   print("create agent:::",agentData)
//   const response = await API.post("/agents", agentData);
//   return response.data;
// };

export const deleteAgent = async (id) => {
  const response = await API.delete(`/agents/${id}`);
  return response.data;
};

export const getAgentById = async (id) => {
  const response = await API.get(`/agents/${id}`);
  return response.data
}