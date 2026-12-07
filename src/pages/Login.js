import { useState } from "react";
import api from "../api/api";

function Login({onLogin}) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const res = await api.post(
                "/api/auth/login",
                {
                    "username":username,
                    "password":password
                }
            )

            //로그인 성공 후 돌아오는 jwt 토큰을 localstorage에 저장
            localStorage.setItem("token",res.data.token);

            onLogin(res.data.username);

            alert("로그인 성공");

        } catch(err) {
             alert(
                err.res?.data || "로그인 실패"
            );
        }
    }

    return (
        <div>
             <h2>로그인</h2>
            <input type="text" placeholder="아이디" value={username} onChange={(e) => setUsername(e.target.value)} />
            <br />
            <input type="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} />
            <br />
            <button onClick={handleLogin}>로그인</button>
        </div>
    );
}

export default Login;