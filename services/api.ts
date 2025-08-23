import axios, { AxiosError } from "axios";

// Định nghĩa kiểu dữ liệu cho User vẫn giữ nguyên
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

const apiClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// --- INTERCEPTORS ---

// 1. Request Interceptor: Chạy trước mỗi request
apiClient.interceptors.request.use(
  (config) => {
    // Nơi để thêm Authentication Token vào header
    // const token = getTokenFromSecureStore();
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    console.log("Starting Request", JSON.stringify(config, null, 2));
    return config;
  },
  (error) => {
    console.error("Request Error", JSON.stringify(error, null, 2));
    return Promise.reject(error);
  },
);

// 2. Response Interceptor: Chạy sau mỗi response
apiClient.interceptors.response.use(
  (response) => {
    // Chỉ log khi ở môi trường dev
    console.log("Response:", JSON.stringify(response.data, null, 2));
    return response;
  },
  (error: AxiosError) => {
    // Xử lý lỗi tập trung tại đây
    if (error.response) {
      // Server trả về lỗi (4xx, 5xx)
      console.error("Response Error Status:", error.response.status);
      console.error("Response Error Data:", error.response.data);

      // Ví dụ: Nếu lỗi là 401 Unauthorized, tự động điều hướng về màn hình Login
      // if (error.response.status === 401) {
      //   logoutAndRedirectToLogin();
      // }
    } else if (error.request) {
      // Request đã được gửi nhưng không nhận được response (mất mạng)
      console.error("Network Error:", error.request);
    } else {
      // Lỗi xảy ra trong quá trình setup request
      console.error("Axios Config Error:", error.message);
    }
    return Promise.reject(error);
  },
);

// --- CÁC HÀM GỌI API ---

export const fetchUsers = async (): Promise<User[]> => {
  const response = await apiClient.get<User[]>("/users");
  return response.data;
};

// Ví dụ hàm lấy chi tiết 1 user
export const fetchUserById = async (userId: number): Promise<User> => {
  const response = await apiClient.get<User>(`/users/${userId}`);
  return response.data;
};
