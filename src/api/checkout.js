import api from "./axios";

export async function createCheckout(payload) {
  const res = await api.post("/checkouts", payload);
  return res.data;
}
