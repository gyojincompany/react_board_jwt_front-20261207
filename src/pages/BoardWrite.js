import { useState } from "react";
import api from "../api/api";

function BoardWrite({onComplete}) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleWrite = async () => {
        try {
            await api.post("/api/board",
                {
                    title: title,
                    content : content
                }
            );
            alert("게시글 작성 성공");

            onComplete();
        } catch(err) {
            alert("글 작성 실패");
        }
    };

    return (
        <div>
            <h2>게시글 작성</h2>
            <input type="text" placeholder="제목" value={title} onChange={(e)=> setTitle(e.target.value)} />
            <br />
            <textarea placeholder="내용" value={content} onChange={(e) => setContent(e.target.value)} />
            <br />
            <button onClick={handleWrite}>등록</button>
        </div>
    );
}

export default BoardWrite;