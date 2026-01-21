import { api } from "../../api/Axios"

export const DeleteBook = async (bookId) => {
  const res = await api.delete(`/products/${bookId}`)
  return res.data
}