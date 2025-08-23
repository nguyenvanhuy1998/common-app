import { fetchUserById, fetchUsers } from "@/services/api";
import { useQuery } from "@tanstack/react-query";

// Query Key Factory: Một object duy nhất để quản lý tất cả query key liên quan đến User

const userKeys = {
  all: ["users"] as const, // Key cho danh sách tất cả user
  lists: () => [...userKeys.all, "list"] as const, // Key cho danh sách user,
  list: (filters: string) => [...userKeys.lists(), { filters }] as const,
  details: () => [...userKeys.all, "detail"] as const,
  detail: (id: number) => [...userKeys.details(), id] as const,
};

// Hook để lấy danh sách tất cả người dùng
export const useUsers = () => {
  return useQuery({
    queryKey: userKeys.lists(), // <-- Sử dụng key từ factory
    queryFn: fetchUsers,
  });
};

// Hook để lấy chi tiết một người dùng
export const useUser = (userId: number) => {
  return useQuery({
    queryKey: userKeys.detail(userId), // <-- Key động với id
    queryFn: () => fetchUserById(userId),
    enabled: !!userId, // Chỉ chạy khi userId có giá trị
  });
};
