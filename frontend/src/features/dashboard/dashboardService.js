import api from "../../services/api";

export const dashboardService = {
  async getKPIs() {
    const response = await api.get("/dashboard/kpis");
    return response.data;
  },

  async getOverdueReturns() {
    const response = await api.get("/dashboard/overdue-returns");
    return response.data;
  },

  async getUpcomingReturns() {
    const response = await api.get("/dashboard/upcoming-returns");
    return response.data;
  },
};
export default dashboardService;
