import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

function BoardEdit({onComplete}) {
    const {id} = useParams(); //url에서 수정하려는 글의 번호(id) 가져오기

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    //기존 게시글 불러오기
    useEffect(() => {
        const getBoard = async () => {
            try{

                const res = await api.get(`/api/board/${id}`);
                setTitle(res.data.title);
                setContent(res.data.content);

            } catch(err) {
                alert("게시글을 불러오지 못했습니다.");
            }
        }

        getBoard();

    },[id]);

    const handleUpdate = async () => {

        try{
            await api.put(`/api/board/${id}`,
                {
                    title:title,
                    content:content
                }
            );
            alert("게시글이 수정되었습니다.");
            onComplete();
        } catch(err) {
            alert("게시글 수정에 실패하였습니다.");
        }

    };



    return (
        <div>
            <h2>게시글 수정</h2>
            <div>
                제목 : <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} />
                <br />
                내용 : <textarea value={content} onChange={(e) => setContent(e.target.value)} />
                <br />
                <button onClick={handleUpdate}>수정하기</button>
            </div>
        </div>
    );
}

export default BoardEdit;