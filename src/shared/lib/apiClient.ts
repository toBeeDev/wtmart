// 같은 오리진 /api/* 호출용 axios 인스턴스. model/api.ts에서만 사용.
import axios from "axios";

export const apiClient = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// 백엔드 표준 에러 형태 { error: { code, message } } → message만 뽑아 throw
apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err?.response?.data?.error?.message ?? err?.message ?? "요청 처리 중 오류가 발생했습니다.";
    return Promise.reject(new Error(message));
  },
);
