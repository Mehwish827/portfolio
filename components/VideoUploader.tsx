// 'use client'

// import { useState } from 'react'
// import { MetadataForm } from './MetadataForm'

// export function VideoUploader({ onDone }: { onDone: () => void }) {
//   const [file, setFile] = useState<File | null>(null)

//   const handleSubmit = async (metadata: any) => {
//     if (!file) return
//     const formData = new FormData()
//     formData.append('video', file)
//     formData.append('metadata', JSON.stringify(metadata))
//     await fetch('/api/upload', { method: 'POST', body: formData })
//     onDone()
//   }

//   return (
//     <div className="w-full max-w-xl mx-auto">
//       <input type="file" accept="video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="input mb-4" />
//       {file && <MetadataForm onSubmit={handleSubmit} />}
//     </div>
//   )
// }
