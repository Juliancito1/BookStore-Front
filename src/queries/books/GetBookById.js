import { api } from "../../api/Axios"

export const GetBookById = async (id) => {
  const res = await api.get(`/products/${id}`)
  return res.data.data
}
