import api from "./axios";

export async function getCart() {
  const res = await api.get("/cart");
  return res.data;
}

export async function updateCart(cart) {
  const res = await api.put("/cart", cart);
  return res.data;
}
