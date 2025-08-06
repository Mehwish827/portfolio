// 'use client'

// import { useState } from 'react'

// export function MetadataForm({ onSubmit }: { onSubmit: (data: any) => void }) {
//   const [name, setName] = useState('')
//   const [company, setCompany] = useState('')
//   const [permission, setPermission] = useState(false)

//   return (
//     <form
//       className="space-y-4 mt-6 max-w-md mx-auto"
//       onSubmit={(e) => {
//         e.preventDefault()
//         if (!name || !permission) return alert('Name and permission required')
//         onSubmit({ name, company, permission })
//       }}
//     >
//       <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name *" className="input" required />
//       <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company (optional)" className="input" />
//       <label className="flex items-center gap-2">
//         <input type="checkbox" checked={permission} onChange={(e) => setPermission(e.target.checked)} />
//         I give permission to use this testimonial *
//       </label>
//       <button type="submit" className="btn w-full mt-4">✅ Submit</button>
//     </form>
//   )
// }
