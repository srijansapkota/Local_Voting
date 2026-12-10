import { http } from "./httpClient";

export const getItem = (category, id) =>
  http.get(`/${category}/${id}`).then((res) => res.data);

export const getItems = (category, ids) =>
  Promise.all(ids.map((id) => getItem(category, id)));

export const castVote = (category, id, type) =>
  http.post(`/${category}/${id}/vote`, { type }).then((res) => res.data);
