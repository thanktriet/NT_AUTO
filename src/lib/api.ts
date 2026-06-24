const API_BASE = "";

export async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }

  return res.json();
}

export const api = {
  // Dashboard
  dashboard: () => apiFetch<any>("/api/dashboard"),

  // Customers
  customers: {
    list: (params?: string) => apiFetch<any>(`/api/customers${params ? `?${params}` : ""}`),
    get: (id: string) => apiFetch<any>(`/api/customers/${id}`),
    create: (data: any) => apiFetch<any>("/api/customers", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiFetch<any>(`/api/customers/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => apiFetch<any>(`/api/customers/${id}`, { method: "DELETE" }),
  },

  // Orders
  orders: {
    list: (params?: string) => apiFetch<any>(`/api/orders${params ? `?${params}` : ""}`),
    get: (id: string) => apiFetch<any>(`/api/orders/${id}`),
    create: (data: any) => apiFetch<any>("/api/orders", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiFetch<any>(`/api/orders/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => apiFetch<any>(`/api/orders/${id}`, { method: "DELETE" }),
    payments: (id: string) => apiFetch<any>(`/api/orders/${id}/payments`),
    addPayment: (id: string, data: any) => apiFetch<any>(`/api/orders/${id}/payments`, { method: "POST", body: JSON.stringify(data) }),
  },

  // Vehicles
  vehicles: {
    list: (params?: string) => apiFetch<any>(`/api/vehicles${params ? `?${params}` : ""}`),
    get: (vin: string) => apiFetch<any>(`/api/vehicles/${vin}`),
    create: (data: any) => apiFetch<any>("/api/vehicles", { method: "POST", body: JSON.stringify(data) }),
    update: (vin: string, data: any) => apiFetch<any>(`/api/vehicles/${vin}`, { method: "PUT", body: JSON.stringify(data) }),
    import: (data: any) => apiFetch<any>("/api/vehicles/import", { method: "POST", body: JSON.stringify(data) }),
  },

  // Employees
  employees: {
    list: (params?: string) => apiFetch<any>(`/api/employees${params ? `?${params}` : ""}`),
    get: (id: string) => apiFetch<any>(`/api/employees/${id}`),
    create: (data: any) => apiFetch<any>("/api/employees", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiFetch<any>(`/api/employees/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  },

  // Promotions
  promotions: {
    list: () => apiFetch<any>("/api/promotions"),
    get: (id: string) => apiFetch<any>(`/api/promotions/${id}`),
    create: (data: any) => apiFetch<any>("/api/promotions", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiFetch<any>(`/api/promotions/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => apiFetch<any>(`/api/promotions/${id}`, { method: "DELETE" }),
  },

  // Locations
  locations: {
    list: () => apiFetch<any>("/api/locations"),
    get: (id: string) => apiFetch<any>(`/api/locations/${id}`),
    create: (data: any) => apiFetch<any>("/api/locations", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiFetch<any>(`/api/locations/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id: string) => apiFetch<any>(`/api/locations/${id}`, { method: "DELETE" }),
  },

  // Templates
  templates: {
    list: () => apiFetch<any>("/api/templates"),
    create: (data: any) => apiFetch<any>("/api/templates", { method: "POST", body: JSON.stringify(data) }),
  },

  // Payments
  payments: {
    list: () => apiFetch<any>("/api/payments"),
  },
};
