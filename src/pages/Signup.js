import { useState } from "react";
import api from "../api/api";

function Signup() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSingup = async () => {
        try{

            const res = await api.post(
                "/api/auth/signup",
                {
                    "username":username,
                    "password":password
                }
            )

            alert(res.data); //회원 성공 메세지 경고창

        } catch(err) {
            alert(
                err.res?.data || "회원가입 실패"
            );
            
        }
    }

    return (
        <div>
            <h2>회원가입</h2>
            <input type="text" placeholder="아이디" value={username} onChange={(e) => setUsername(e.target.value)} />
            <br />
            <input type="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} />
            <br />
            <button onClick={handleSingup}>회원가입</button>
        </div>
    );
}

export default Signup;