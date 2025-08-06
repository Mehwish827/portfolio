// 'use client'

// import { useState } from 'react'
// import { UploadCloud, CheckCircle2 } from 'lucide-react'

// export default function VideoUploadForm() {
//   const [videoFile, setVideoFile] = useState<File | null>(null)
//   const [name, setName] = useState('')
//   const [company, setCompany] = useState('')
//   const [permission, setPermission] = useState(false)
//   const [submitted, setSubmitted] = useState(false)
//   const [uploading, setUploading] = useState(false)

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()

//     if (!videoFile || !name || !permission) {
//       alert('Please fill required fields and select a video.')
//       return
//     }

//     const formData = new FormData()
//     formData.append('video', videoFile)
//     formData.append('metadata', JSON.stringify({ name, company, permission }))

//     setUploading(true)
//     const res = await fetch('/api/upload', {
//       method: 'POST',
//       body: formData,
//     })

//     if (res.ok) {
//       setSubmitted(true)
//     } else {
//       alert('Failed to upload.')
//     }

//     setUploading(false)
//   }

//   if (submitted) {
//     return (
//       <div className="text-center py-16">
//         <CheckCircle2 className="text-green-500 mx-auto mb-4" size={48} />
//         <h2 className="text-2xl font-semibold text-green-600">Thanks for your testimonial!</h2>
//         <p className="text-gray-500 mt-2">We’ve received your submission.</p>
//       </div>
//     )
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white p-8 rounded-xl shadow-lg max-w-xl mx-auto w-full space-y-5"
//     >
//       <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">📤 Upload Your Testimonial</h2>

//       <input
//         type="file"
//         accept="video/*"
//         onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
//         className="w-full border rounded p-2"
//         required
//       />

//       <input
//         type="text"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Your Full Name *"
//         className="w-full border rounded p-2"
//         required
//       />

//       <input
//         type="text"
//         value={company}
//         onChange={(e) => setCompany(e.target.value)}
//         placeholder="Company (optional)"
//         className="w-full border rounded p-2"
//       />

//       <label className="flex items-center space-x-2">
//         <input
//           type="checkbox"
//           checked={permission}
//           onChange={(e) => setPermission(e.target.checked)}
//           required
//         />
//         <span>I give permission to use this testimonial *</span>
//       </label>

//       <button
//         type="submit"
//         className="bg-purple-600 hover:bg-purple-700 transition text-white px-5 py-3 rounded-md flex items-center justify-center gap-2 w-full font-medium"
//         disabled={uploading}
//       >
//         <UploadCloud size={20} />
//         {uploading ? 'Uploading...' : 'Submit Testimonial'}
//       </button>
//     </form>
//   )
// }
