import "./Chat.css";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function Chat() {
    const { newChat, prevChat, reply } = useContext(MyContext);
    const [latestChat, setLatestChat] = useState("");

    useEffect(() => {
        if (reply === null) {
            setLatestChat("");
            return;
        }

        if (!reply) {
            setLatestChat("");
            return;
        }

        const content = reply.split(" ");
        let idx = 0;

        const interval = setInterval(() => {
            setLatestChat(content.slice(0, idx + 1).join(" "));
            idx++;

            if (idx >= content.length) {
                clearInterval(interval);
            }
        }, 40);

        return () => clearInterval(interval);
    }, [reply]);

    return (
        <>
            {newChat && <h1>Start New Chat</h1>}

            <div className="chat">

                {/* Previous messages except the last one */}
                {prevChat.slice(0, -1).map((chat, index) =>
                    chat.role === "user" ? (
                        <div className="userdiv" key={index}>
                            <p className="userMessage">
                                {chat.content}
                            </p>
                        </div>
                    ) : (
                        <div className="gptdiv" key={index}>
                            <div className="gptMessage">
                                <Markdown
                                    remarkPlugins={[remarkGfm]}
                                    rehypePlugins={[rehypeHighlight]}
                                >
                                    {chat.content}
                                </Markdown>
                            </div>
                        </div>
                    )
                )}

                {/* Last chat from history OR current reply */}
                {reply ? (
                    <div className="gptdiv" key="typing">
                        <div className="gptMessage">
                            <Markdown rehypePlugins={[rehypeHighlight]}>
                                {latestChat}
                            </Markdown>
                        </div>
                    </div>
                ) : (
                    prevChat.length > 0 && (
                        prevChat[prevChat.length - 1].role === "user" ? (
                            <div className="userdiv" key="last-user">
                                <p className="userMessage">
                                    {prevChat[prevChat.length - 1].content}
                                </p>
                            </div>
                        ) : (
                            <div className="gptdiv" key="last-gpt">
                                <div className="gptMessage">
                                    <Markdown rehypePlugins={[rehypeHighlight]}>
                                        {prevChat[prevChat.length - 1].content}
                                    </Markdown>
                                </div>
                            </div>
                        )
                    )
                )}

            </div>
        </>
    );
}

export default Chat;

