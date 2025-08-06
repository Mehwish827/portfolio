// "use client"
// import React, { useRef, useEffect, useState } from "react"

// type User = {
//   id: number
//   name: string
//   cnic: string
//   children?: User[]
// }

// export default function TreeNode({ user }: { user: User }) {
//   const parentRef = useRef<HTMLDivElement>(null)
//   const [parentPos, setParentPos] = useState({ x: 0, y: 0 })

//   useEffect(() => {
//     if (parentRef.current) {
//       const rect = parentRef.current.getBoundingClientRect()
//       setParentPos({ x: rect.x + rect.width / 2, y: rect.y + rect.height })
//     }
//   }, [])

//   const hasChildren = user.children && user.children.length > 0

//   return (
//     <div className="flex flex-col items-center relative">
//       {/* Parent box */}
//       <div
//         ref={parentRef}
//         className="z-10 bg-white border-2 border-green-600 text-green-800 font-semibold rounded-md px-6 py-2 shadow-md text-center"
//       >
//         <p>{user.name}</p>
//         <p className="text-sm text-gray-600">{user.cnic}</p>
//       </div>

//       {/* Children */}
//     {hasChildren && (
//   <div
//     className={`grid mt-10 relative`}
//     style={{
//       gridTemplateColumns: `repeat(${user.children!.length}, auto)`,
//       gap: "3rem",
//       justifyContent: "center",
//     }}
//   >
//     {/* Connecting lines */}
//     <svg className="absolute top-[-40px] left-0 w-full h-12 z-0">
//       {user.children!.map((_, index) => {
//         const total = user.children!.length
//         const spacing = 100 / (total + 1)
//         const x = spacing * (index + 1)
//         return (
//           <line
//             key={index}
//             x1="50%"
//             y1="0"
//             x2={`${x}%`}
//             y2="50"
//             stroke="#16a34a"
//             strokeWidth="2"
//           />
//         )
//       })}
//     </svg>

//     {user.children.map((child) => (
//       <TreeNode key={child.id} user={child} />
//     ))}
//   </div>
// )}

//     </div>
//   )
// }

