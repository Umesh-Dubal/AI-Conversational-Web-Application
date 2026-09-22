import "./Sidebar.css";
import { useContext ,useEffect} from "react";
import { MyContext } from "./MyContext.jsx";
import {v1 as uuidv1} from "uuid";

function Sidebar(){
    const{allThread,setAllThread,currThreadId,setNewChat,setPrompt,setReply,setPrevChat,setCurrThreadId} = useContext(MyContext)
    const getAllThread = async()=>{
        try{
            const response = await fetch("http://localhost:8080/api/thread");

            const res = await response.json();
            const filterdata = res.map(thread =>({threadId:thread.threadId,title:thread.title}));
            //console.log(filterdata);
            setAllThread(filterdata);
        }catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        getAllThread()
    },[currThreadId])

    const createNewChat = ()=>{
        setNewChat(true)
        setPrompt("")
        setReply(null)
        setPrevChat([])
        setCurrThreadId(uuidv1())
    }

    const changeThread = async(newThreadId)=>{
        setCurrThreadId(newThreadId);
        try{
            const response = await fetch(`http://localhost:8080/api/thread/${newThreadId}`)
            const res = await response.json();
            // console.log(res)+
            setPrevChat(res)
            setNewChat(false)
            setReply(null)
        }catch(err){
            console.log(err)
        }
    }

    const deleteThread = async (threadId)=>{
        try{
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}`,{method: "DELETE"});
            const res = await response.json();
            console.log(res);
            setAllThread(prev =>
                    prev.filter(thread => thread.threadId !== threadId)
                );
            if(threadId === currThreadId){
                createNewChat();
            }
        }catch(err){
            console.log(err);
        }
    }
    return (
        <section>
            
            <button onClick={createNewChat}>
                <img src="src/assets/blacklogo.png" alt="gpt image" />
                <i className="fa-solid fa-pen-to-square"></i>
            </button>

            <ul className="histry">
                {
                    allThread?.map((thread,idx) =>(
                        <li key={idx}
                            onClick={()=> changeThread(thread.threadId)}
                        >{thread.title}
                        <i className="fa-solid fa-trash"
                            onClick={(e)=>{
                                e.stopPropagation();
                                deleteThread(thread.threadId);
                            }}
                        ></i>
                        </li>
                        
                    ))
                }
            </ul>
            
            <div>
                <p> By Umesh Dubal &hearts;</p>
            </div>
            
        </section>
    )
}

export default Sidebar;