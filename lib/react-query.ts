import { QueryClient } from "@tanstack/react-query";

// Cấu hình client
// Ví dụ: staleTime định nghĩa thời gian dữ liệu được coi là "cũ"
// và cần fetch lại.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 phút
    },
  },
});

export default queryClient;
