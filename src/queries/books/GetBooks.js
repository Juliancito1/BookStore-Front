import { api } from "../../api/Axios"

export const GetBooks = async () => {
  const res = await api.get("/products/")
  return res.data.data
}
