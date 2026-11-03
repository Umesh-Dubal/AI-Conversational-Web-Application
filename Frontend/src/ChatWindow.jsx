import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext ,useEffect} from "react";
import {useState} from "react";
import { PulseLoader } from "react-spinners";
function ChatWindow(){
    let [loading, setLoading] = useState(false);
    const {prompt,setPrompt,reply,setReply,currThreadId,prevChat,setPrevChat,setNewChat,showDropdown, setShowDropdown} = useContext(MyContext);

    const getReply = async () => {
    setNewChat(false)
    if (!prompt.trim()) return;

    setLoading(true);

    const currentPrompt = prompt;

    const option = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: currentPrompt,
            threadId: currThreadId
        })
    };

    try {
        const response = await fetch(
            "http://localhost:8080/api/chat",
            option
        );

        const res = await response.json();

        console.log(res);

        // Add both messages directly
        setPrevChat(prevChat => [
            ...prevChat,
            {
                role: "user",
                content: currentPrompt
            },
            {
                role: "assistant",
                content: res.assistantreply
            }
        ]);

        setPrompt("");
        setReply(res.assistantreply);

    } catch (err) {
        console.log(err);
    }

    setLoading(false);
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
                                <span>Profile</span>
                            </div>

                            <div className="dropdownItem">
                                <i className="fa-solid fa-gear"></i>
                                <span>Settings</span>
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