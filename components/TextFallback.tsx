// 'use client'

// import { useState } from 'react'
// import { MetadataForm } from './MetadataForm'

// export function TextFallback({ onDone }: { onDone: () => void }) {
//   const [text, setText] = useState('')

//   const handleSubmit = async (metadata: any) => {
//     const formData = new FormData()
//     const blob = new Blob([text], { type: 'text/plain' })
//     formData.append('video', new File([blob], 'text_response.txt'))
//     formData.append('metadata', JSON.stringify({ ...metadata, fallback: true }))
//     await fetch('/api/upload', { method: 'POST', body: formData })
//     onDone()
//   }

//   return (
//     <div className="w-full max-w-xl mx-auto space-y-4">
//       <textarea
//         rows={5}
//         className="w-full p-3 border rounded-md shadow-sm"
//         placeholder="Write your testimonial here..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       {text && <MetadataForm onSubmit={handleSubmit} />}
//     </div>
//   )
// }
