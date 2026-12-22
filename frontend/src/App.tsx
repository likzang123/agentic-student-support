// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App








// import { Bot, GraduationCap, MessageCircle, Brain } from 'lucide-react'

// function App() {
//   return (
//     <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

//       <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-10 text-center">

//         <Bot className="w-16 h-16 text-blue-700 mx-auto mb-5" />

//         <h1 className="text-3xl font-bold text-slate-900 mb-3">
//           Student AI Assistant
//         </h1>

//         <p className="text-slate-500 mb-8">
//           Agentic AI-Powered Multi-Agent System for
//           Student Learning and Enquiry Management
//         </p>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

//           <div className="bg-blue-50 rounded-xl p-5">
//             <GraduationCap className="w-9 h-9 text-blue-700 mx-auto mb-3" />
//             <h2 className="font-bold text-blue-900">
//               Tutor Agent
//             </h2>
//             <p className="text-sm text-slate-600 mt-2">
//               Academic learning support
//             </p>
//           </div>

//           <div className="bg-green-50 rounded-xl p-5">
//             <MessageCircle className="w-9 h-9 text-green-700 mx-auto mb-3" />
//             <h2 className="font-bold text-green-900">
//               Enquiry Agent
//             </h2>
//             <p className="text-sm text-slate-600 mt-2">
//               University information
//             </p>
//           </div>

//           <div className="bg-purple-50 rounded-xl p-5">
//             <Brain className="w-9 h-9 text-purple-700 mx-auto mb-3" />
//             <h2 className="font-bold text-purple-900">
//               Memory Agent
//             </h2>
//             <p className="text-sm text-slate-600 mt-2">
//               Personalised assistance
//             </p>
//           </div>

//         </div>

//         <p className="text-green-700 font-medium mt-8">
//           Frontend environment successfully loaded
//         </p>

//       </div>

//     </main>
//   )
// }

// export default App


// import DesignSystemPage from './pages/DesignSystemPage'

// function App() {
//   return <DesignSystemPage />
// }

// export default App



import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'

import ChatPage from './pages/ChatPage'
import HistoryPage from './pages/HistoryPage'
import PreferencesPage from './pages/PreferencesPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'
import DesignSystemPage from './pages/DesignSystemPage'

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Main application */}

        <Route element={<AppLayout />}>

          <Route
            index
            element={<ChatPage />}
          />

          <Route
            path="history"
            element={<HistoryPage />}
          />

          <Route
            path="preferences"
            element={<PreferencesPage />}
          />

          <Route
            path="about"
            element={<AboutPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />

        </Route>

        {/* Development component showcase */}

        {import.meta.env.DEV && (
          <Route
            path="/design-system"
            element={<DesignSystemPage />}
          />
        )}

      </Routes>

    </BrowserRouter>
  )
}

export default App
