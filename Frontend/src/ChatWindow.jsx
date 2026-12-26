import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext ,useEffect} from "react";
import {useState} from "react";
import { PulseLoader } from "react-spinners";
import { useAuth } from "./context/AuthContext.jsx";

function ChatWindow(){
    let [loading, setLoading] = useState(false);
    const { token, logout, user } = useAuth();
    const {prompt,setPrompt,reply,setReply,currThreadId,prevChat,setPrevChat,setNewChat,showDropdown, setShowDropdown} = useContext(MyContext);

    const getReply = async () => {
    if (!prompt.trim()) return;

    setNewChat(false);
    setLoading(true);

    const currentPrompt = prompt;

    try {
        const response = await fetch("http://localhost:8080/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                message: currentPrompt,
                threadId: currThreadId
            })
        });

        const res = await response.json();

        if (!response.ok) {
            throw new Error(res.message || "Chat API failed");
        }

        console.log(res);

        setPrevChat(prev => [
            ...prev,
            { role: "user", content: currentPrompt },
            { role: "assistant", content: res.assistantreply }
        ]);

        setPrompt("");
        setReply(res.assistantreply);

    } catch (err) {
        console.error("Chat error:", err);
        alert(err.message);
    } finally {
        setLoading(false);
    }
};
    // append to prevChat
//     useEffect(() => {
//     if (prompt && reply) {
//         setPrevChat(prevChat => [
//             ...prevChat,
//             {
//                 role: "user",
//                 content: prompt
//             },
//             {
//                 role: "assistant",
//                 content: reply
//             }
//         ]);
//     }

//     setPrompt("");
// }, [reply]);

    return (
        <div className="chatwindow">
            <div className="navbar">
                <span>SigmaGPT <i className="fa-solid fa-angle-down"></i></span>
                <div className="userIconDiv">
                    <span onClick={() => setShowDropdown(!showDropdown)}>
                        <i className="fa-solid fa-user"></i>
                    </span>

                    {showDropdown && (
                        <div className="profileDropdown">

                            <div className="dropdownItem">
                                <i className="fa-solid fa-user"></i>
                                <span>{user?.name || "User"}</span>
                            </div>

                            <div className="dropdownItem">
                                <i className="fa-solid fa-gear"></i>
                                <span>Settings</span>
                            </div>

                            <div
                                className="dropdownItem"
                                onClick={logout}
                                style={{ cursor: "pointer" }}
                            >
                                <i className="fa-solid fa-right-from-bracket"></i>
                                <span>Logout</span>
                            </div>

                        </div>
                    )}
                </div>
            </div>

            <Chat/>

            <PulseLoader
                loading = {loading}
                color="#fff"
                aria-label="Loading Spinner"
                data-testid="loader"
            />

            <div className="chatinput">
                <div className="userInput">
                    <input type="text" placeholder="Ask Anything" value={prompt} 
                        onChange={(e)=>setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter'? getReply():''}
                    />
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className="info">SigmaGPT can make mistakes. Check important info.</p>
            </div>
        </div>
    )
}

export default ChatWindow;