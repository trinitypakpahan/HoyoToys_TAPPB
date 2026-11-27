import { apiClient, IS_SUPABASE } from '../config/api'

class MerchandiseService {
  async getMerchandise() {
    if (IS_SUPABASE) {
      const data = await apiClient.get('/rest/v1/merchandise?select=*&order=id.asc')
      return { success: true, data }
    }
  }
  async getMerchById(id) {
    if (IS_SUPABASE) {
      const data = await apiClient.get(`/rest/v1/merchandise?id=eq.${id}&select=*`)
      return { success: true, data: data[0] }
    }
  }
}
export default new MerchandiseService()