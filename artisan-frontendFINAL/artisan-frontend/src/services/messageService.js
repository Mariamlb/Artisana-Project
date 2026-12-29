import api from "./api";

export const sendMessage = async (data) => {
  const response = await api.post("/messages", data);
  return response.data;
}; 

export const getConversation = async (id1, id2) => {
  const response = await api.get(`/messages/conversation/${id1}/${id2}`);
  return response.data;
};