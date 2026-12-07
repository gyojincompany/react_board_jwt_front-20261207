import api from './api/api';
import './App.css';
import BoardList from './pages/BoardList';
import BoardWrite from './pages/BoardWrite';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { useEffect, useState } from 'react';


function App() {

  const [user, setUser] = useState(null); //user->현재 로그인한 사용자의 이름, null->비로그인 상태
  const [page, setPage] = useState("home"); //page->현재 보여질 화면의 이름, 초기값 home 페이지

  useEffect(() => {

    const token = localStorage.getItem("token");
    //로그인 된 상태면 token이 있고 아니면 null

    if(!token) { //토큰이 없는 경우는 로그인 확인 바로 종료
      return;
    }

    //토큰이 존재하는 경우는 토큰의 주인을 확인
    const checkLogin = async () => {
      try{

        const res = await api.get("/api/auth/me");
        setUser(res.data.username);

      } catch(err) { //로그인한 유저 확인이 실패->의미없는 토큰이므로 삭제
        localStorage.removeItem("token");
        setUser(null);
      }
    }
    checkLogin();

  },[]); //[]->마운트될때 실행

  //로그아웃
  const handleLogout = () => {
    localStorage.removeItem("token");

    setUser(null);
    setPage("home");

    alert("로그아웃 되었습니다.");
  }

  return (
    <div className="App">
      
      <h1>JWT 게시판</h1>

      {user?(
        <div>
          <p>{user}님 환영합니다.</p>
          <button onClick={handleLogout}>로그아웃</button>
        </div>
      ) : (
        <div>
          <button onClick={() => setPage("login")}>로그인</button>
          <button onClick={() => setPage("signup")}>회원가입</button>
        </div>
      )    
    }
    
    {user&&(
      <button onClick={()=>setPage("write")}>글쓰기</button>
    )}


    {page === "login" && (
      <Login onLogin={(username) => {
        setUser(username);
        setPage("home");
      }} />        
    )}

    {page === "signup" && (
      <Signup />
    )}

    {page === "home" && (
      <BoardList /> 
    )}

    {page === "write" && (
      <BoardWrite onComplete={() => setPage("home")} /> 
    )}

    </div>
  );
}

export default App;
