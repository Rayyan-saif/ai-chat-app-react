import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <App />
)

// import { useState } from "react"

// // URL ko function ke bahar ya constants file mein sahi karein
// const API_KEY = "AIzaSyDkiQT0LfrSwrzRd-ZfMaaJSVPiknYeE_U"; // Apni key yahan dalein
// const BASE_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

// function App() {
//   const [question, setQuestion] = useState('');
//   const [loading, setLoading] = useState(false); // Loading state handle karne ke liye

//   const AskQuestion = async () => {
//     if (!question) return; // Khali input par request na bhejein

//     setLoading(true);

//     // Payload ko function ke andar rakha taake 'question' update ho sake
//     const payload = {
//       "contents": [{
//         "parts": [{ "text": question }]
//       }]
//     };

//     try {
//       let response = await fetch(BASE_URL, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();
//       console.log(data);

//       if (response.status === 429) {
//         alert("Bhai thoda sabar! Limit khatam ho gayi hai, 15-20 seconds baad try karein.");
//       }
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     } finally {
//       setLoading(false); // Request poori hone par loading khatam
//     }
//   }

//   return (
//     <>
//       <div className='grid grid-cols-5 h-screen text-center'>
//         <div className='LEFT col-span-1 bg-zinc-800'></div>

//         <div className='RIGHT col-span-4'>
//           <div className="Container border-white h-125">
//             {/* Yahan aap response display karwa sakte hain */}
//           </div>

//           <div className="bg-zinc-800 w-150 text-white m-auto rounded-full border border-zinc-700 flex px-3">
//             <input
//               value={question}
//               onChange={(event) => setQuestion(event.target.value)}
//               className="w-full py-3 outline-none bg-transparent"
//               type="text"
//               placeholder="Ask me anything"
//             />

//             <button
//               onClick={AskQuestion}
//               disabled={loading} // Jab request ja rahi ho to button band ho jaye
//               className={`cursor-pointer text-2xl text-black mt-1.5 bg-white rounded-full w-10 h-9 ${loading ? 'opacity-50' : ''}`}
//             >
//               {loading ? "..." : "↑"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default App;