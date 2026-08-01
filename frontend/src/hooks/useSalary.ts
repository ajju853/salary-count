import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  calculateSalary,
  getHistory,
  deleteCalculation,
} from "../services/api";
import type { SalaryInput } from "../types";

export function useSalaryCalculation() {
  return useMutation({
    mutationFn: (data: SalaryInput) => calculateSalary(data),
  });
}

export function useCalculationHistory() {
  return useQuery({
    queryKey: ["salary-history"],
    queryFn: getHistory,
    staleTime: 5 * 60 * 1000,
  });
}

export function useDeleteCalculation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteCalculation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["salary-history"] });
    },
  });
}
