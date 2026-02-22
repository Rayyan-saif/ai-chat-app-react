import { useState, useRef, useEffect } from "react"
import ReactMarkdown from "react-markdown"
import { GROQ_URL, GROQ_API_KEY } from "./constants"

function App() {

  const [question, setQuestion] = useState("")
  const [messages, setMessages] = useState([])
  const bottomRef = useRef(null)

  const AskQuestion = async () => {
    if (!question.trim()) return

    const userMessage = {
      role: "user",
      content: question
    }

    setMessages(prev => [...prev, userMessage])
    setQuestion("")

    const payload = {
      model: "llama-3.1-8b-instant",
      messages: [...messages, userMessage]
    }

    let response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify(payload)
    })

    response = await response.json()

    const aiMessage = {
      role: "assistant",
      content: response.choices[0].message.content
    }

    setMessages(prev => [...prev, aiMessage])
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <div className="flex h-screen bg-zinc-900 text-white">

      {/* 🟢 LEFT SIDEBAR */}
      <div className="w-64 bg-zinc-800 p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-xl font-semibold mb-3">AI Chat App</h1>
          <p className="text-sm text-zinc-400 mb-6">
            Simple AI chat UI built with React
          </p>

          <div className="space-y-2 text-sm text-zinc-300">
            <div>⚡ Fast responses</div>
            <div>💬 Chat UI</div>
            <div>⌨️ Enter to send</div>
            <div>📜 Chat history</div>
            <div>🧠 Markdown support</div>
          </div>
        </div>

        <p className="text-xs text-zinc-500">
          © 2026 • React + Tailwind
        </p>
      </div>

      {/* 🟢 RIGHT CHAT AREA */}
      <div className="flex flex-col flex-1">

        {/* CHAT MESSAGES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`px-4 py-3 rounded-xl text-sm leading-6
                ${msg.role === "user"
                  ? "ml-auto bg-zinc-700 max-w-[30%]"
                  : "mr-auto bg-zinc-800 max-w-[50%]"
                }`}
            >
              {msg.role === "assistant"
                ? <ReactMarkdown>{msg.content}</ReactMarkdown>
                : msg.content}
            </div>
          ))}

          <div ref={bottomRef}></div>
        </div>

        {/* INPUT BAR */}
        <div className="border-t border-zinc-700 p-4 bg-zinc-900 flex gap-3">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                AskQuestion()
              }
            }}
            className="flex-1 bg-zinc-800 px-4 py-3 rounded-full outline-none text-sm"
            placeholder="Ask me anything..."
          />

          <button
            onClick={AskQuestion}
            className="bg-white text-black px-5 rounded-full text-sm font-semibold"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  )
}

export default App;


// import { useState } from "react"
// import { GROQ_URL,GROQ_API_KEY } from "./constants"


// function App() {
//   const [question, setQuestion] = useState('')


//   const payload ={                              
//     "contents": [{
//         "parts": [{"text": question}]
//       }]
//   }

//   const AskQuestion = async()=>{
//    let response = await fetch(GROQ_URL,{
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": `Bearer ${GROQ_API_KEY}`,
//     },
//     body: JSON.stringify(payload),
//   });
//     response = await response.json()
//     console.log(response);
//   }

//   return (
//     <>
//       <div className='grid grid-cols-5 h-screen text-center'>
//         <div className='LEFT col-span-1 bg-zinc-800'>
          
//         </div>
        
//         <div className='RIGHT col-span-4'>
//           <div className="Container border-white h-125">
        
//           </div>

//           <div className="bg-zinc-800 w-150 text-white m-auto rounded-full border border-zinc-700 flex px-3">
//             <input 
//             value={question} 
//             onChange={(event)=>setQuestion(event.target.value)} 
//             className="w-full py-3 outline-none" 
//             type="text" 
//             placeholder="Ask me anything"/>
            
//             <button
//             onClick={AskQuestion}
//             className="cursor-pointer text-2xl text-black mt-1.5 bg-white rounded-full w-10 h-9 ">↑</button>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default App
