import axios from "axios";
import type { SalaryInput, SalaryResult, HistoryItem } from "../types";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export async function calculateSalary(
  data: SalaryInput
): Promise<SalaryResult> {
  const res = await api.post<SalaryResult>("/salary/calculate", data);
  return res.data;
}

export async function getHistory(): Promise<HistoryItem[]> {
  const res = await api.get<HistoryItem[]>("/salary/history");
  return res.data;
}

export async function deleteCalculation(id: number): Promise<void> {
  await api.delete(`/salary/${id}`);
}
