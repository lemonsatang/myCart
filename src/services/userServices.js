import apiClient from "../utils/api-client";

// 유저 회원가입 서비스
export async function signup(user, profile) {
  const body = new FormData(); // 서버로 보낼 폼데이터
  body.append("name", user.name);
  body.append("email", user.email);
  body.append("password", user.password);
  body.append("deliveryAddress", user.deliveryAddress);
  body.append("profilePic", profile);

  const { data } = await apiClient.post("/user/signup", body);
  localStorage.setItem("token", data.token);
}

// 유저로그인 서비스
export async function login(user) {
  const { data } = await apiClient.post("/user/login", user);
  localStorage.setItem("token", data.token);
}
