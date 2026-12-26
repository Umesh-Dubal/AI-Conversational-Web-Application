
import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import Auth from "./Auth.jsx";

import { MyContext } from "./MyContext.jsx";
import { useState } from "react";
import { v1 as uuidv1 } from "uuid";
import { useAuth } from "./context/AuthContext.jsx";

function App() {
    const { token } = useAuth();

    const [prompt, setPrompt] = useState("");
    const [reply, setReply] = useState(null);
    const [currThreadId, setCurrThreadId] = useState(uuidv1());
    const [prevChat, setPrevChat] = useState([]);
    const [newChat, setNewChat] = useState(true);
    const [allThread, setAllThread] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);

    // Show login/signup if user is not authenticated
    if (!token) {
        return <Auth />;
    }

    const providerValue = {
        prompt, setPrompt,
        reply, setReply,
        currThreadId, setCurrThreadId,
        newChat, setNewChat,
        prevChat, setPrevChat,
        allThread, setAllThread,
        showDropdown, setShowDropdown
    };

    return (
        <div className="app">
            <MyContext.Provider value={providerValue}>
                <Sidebar />
                <ChatWindow />
            </MyContext.Provider>
        </div>
    );
}

export default App;
