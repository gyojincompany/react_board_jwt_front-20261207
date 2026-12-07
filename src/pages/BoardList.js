import { useEffect, useState } from "react";
import api from "../api/api";


function BoardList() {

    const [boardList, setBoardList] = useState([]); //boardList->게시글 리스트

    

    const getBoardList = async () => {
        try{

            const res = await api.get("/api/board");

            setBoardList(res.data);

        }catch(err){
            alert("게시글 목록을 가져올 수 없습니다.");
        }
    }

    //마운트 시 기존 리스트 자동으로 가져오기
    useEffect(() => {
        getBoardList();
    },[]);

    const handleDelete = async (id) => {
        try {

            await api.delete(`/api/board/${id}`);
            alert("해당 글이 삭제되었습니다.");
            getBoardList(); //글 삭제 후 리스트 재로딩

        } catch(err) {
            alert(
                err.res?.data || "글 삭제 실패"
            );
        }
    }


    return (        
        <div>            
            <h2>게시판</h2>
            <table border="1" width="800px">
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>작성자</th>
                        
                        <th>삭제</th>
                    </tr>
                </thead>
                <tbody>
                    {boardList.map((board)=>(
                        <tr key={board.id}>
                            <td>{board.id}</td>
                            <td>{board.title}</td>
                            <td>{board.author}</td>                            
                            <td>
                                <button onClick={() => handleDelete(board.id)}>삭제</button>
                            </td>
                        </tr>
                    ))}
                   
                </tbody>
            </table>
        </div>
    );
}

export default BoardList;