
// // 'use client'

// // import { useRouter } from 'next/navigation'
// // import Link from 'next/link'
// // import { useEffect, useState } from 'react'

// // type User = {
// //   id: number
// //   name?: string
// //   username?: string
// //   cnic: string
// //   children?: User[]
// // }

// // export default function BinaryTreeNode({ user }: { user?: User }) {
// //   const router = useRouter()
// //   const [redirectPath, setRedirectPath] = useState('/binary-tree')

// //   useEffect(() => {
// //     if (typeof window !== 'undefined') {
// //       setRedirectPath(window.location.pathname)
// //     }
// //   }, [])

// //   if (!user || !user.cnic || (!user.name && !user.username)) {
// //     return (
// //       <div className="text-red-600 font-bold text-center mt-10">
// //         🚫 Invalid user data received.
// //       </div>
// //     )
// //   }

// //   const handleUnderUsersClick = () => {
// //     localStorage.setItem('mlmUser', JSON.stringify(user))
// //     router.push('/underuser')
// //   }

// //   const children: User[] = Array.isArray(user.children) ? user.children : []
// //   const remainingSlots = Math.max(0, 2 - children.length)
// //   const allChildren = [...children, ...Array(remainingSlots).fill(null)]

// //   return (
// //     <div className="flex flex-col items-center relative text-xs">
// //       {/* Parent Node */}
// //       <div className="bg-white border-2 border-green-600 text-green-800 font-medium rounded-md px-4 py-2 shadow text-center min-w-[140px] max-w-[160px] transition hover:scale-105 hover:shadow-md">
// //         <p className="font-semibold text-sm truncate">
// //           {user.name || user.username}
// //         </p>
// //         <p className="text-[10px] text-gray-600 truncate">CNIC: {user.cnic}</p>

// //         {/* 👥 Clickable "View Under Users" */}
// //         <p
// //           onClick={handleUnderUsersClick}
// //           className="text-[10px] text-green-500 mt-1 underline cursor-pointer"
// //         >
// //           👥 View Under Users
// //         </p>
// //       </div>

// //       {/* Lines and Children */}
// //       {allChildren.length > 0 && (
// //         <>
// //           <div className="h-4 w-0.5 bg-green-500" />
// //           <div className="relative w-full max-w-[320px] flex justify-between items-start">
// //             <div className="absolute top-2 left-0 right-0 h-0.5 bg-green-500" />
// //             {allChildren.map((_, idx) => (
// //               <div
// //                 key={idx}
// //                 className="w-0.5 h-5 bg-green-500"
// //                 style={{
// //                   opacity: idx >= children.length ? 0.4 : 1,
// //                   borderLeftStyle: idx >= children.length ? 'dashed' : 'solid',
// //                 }}
// //               />
// //             ))}
// //           </div>

// //           <div className="flex justify-center flex-wrap gap-4 mt-3">
// //             {allChildren.map((child, i) =>
// //               child ? (
// //                 <BinaryTreeNode key={child.id} user={child} />
// //               ) : (
// //                 <Link
// //                   key={`slot-${i}`}
// //                   href={{
// //                     pathname: '/binary-signup',
// //                     query: {
// //                       parent: user.cnic,
// //                       redirect: redirectPath,
// //                     },
// //                   }}
// //                   className="bg-green-50 border border-green-400 text-green-600 px-4 py-3 rounded-md shadow hover:bg-green-100 text-center flex items-center justify-center min-w-[120px] min-h-[60px]"
// //                 >
// //                   ➕ Sign Up
// //                 </Link>
// //               )
// //             )}
// //           </div>
// //         </>
// //       )}
// //     </div>
// //   )
// // }


// 'use client'

// import { useRouter } from 'next/navigation'
// import Link from 'next/link'
// import { useEffect, useState } from 'react'

// type User = {
//   id: number
//   name?: string
//   username?: string
//   cnic: string
//   children?: User[]
// }

// export default function BinaryTreeNode({ user }: { user?: User }) {
//   const router = useRouter()
//   const [redirectPath, setRedirectPath] = useState('/binary-tree')

//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       setRedirectPath(window.location.pathname)
//     }
//   }, [])

//   if (!user || !user.cnic || (!user.name && !user.username)) {
//     return (
//       <div className="text-red-600 font-bold text-center mt-10">
//         🚫 Invalid user data received.
//       </div>
//     )
//   }

//   const handleUnderUsersClick = () => {
//     localStorage.setItem('mlmUser', JSON.stringify(user))
//     router.push('/underuser')
//   }

//   const children: User[] = Array.isArray(user.children) ? user.children : []
//   const remainingSlots = Math.max(0, 2 - children.length)
//   const allChildren = [...children, ...Array(remainingSlots).fill(null)]

//   return (
//     <div className="flex flex-col items-center relative text-xs">
//       {/* Parent Node */}
//       <div className="bg-white border-2 border-green-600 text-green-800 font-medium rounded-md px-4 py-2 shadow text-center min-w-[140px] max-w-[160px] transition hover:scale-105 hover:shadow-md">
//         <p className="font-semibold text-sm truncate">
//           {user.name || user.username}
//         </p>
//         <p className="text-[10px] text-gray-600 truncate">CNIC: {user.cnic}</p>

//         {/* 👥 Clickable "View Under Users" */}
//         <p
//           onClick={handleUnderUsersClick}
//           className="text-[10px] text-green-500 mt-1 underline cursor-pointer"
//         >
//           👥 View Under Users
//         </p>
//       </div>

//       {/* Lines and Children */}
//       {allChildren.length > 0 && (
//         <>
//           <div className="h-4 w-0.5 bg-green-500" />
//           <div className="relative w-full max-w-[320px] flex justify-between items-start">
//             <div className="absolute top-2 left-0 right-0 h-0.5 bg-green-500" />
//             {allChildren.map((_, idx) => (
//               <div
//                 key={idx}
//                 className="w-0.5 h-5 bg-green-500"
//                 style={{
//                   opacity: idx >= children.length ? 0.4 : 1,
//                   borderLeftStyle: idx >= children.length ? 'dashed' : 'solid',
//                 }}
//               />
//             ))}
//           </div>

//           <div className="flex justify-center flex-wrap gap-4 mt-3">
//             {allChildren.map((child, i) =>
//               child ? (
//                 <BinaryTreeNode key={child.id} user={child} />
//               ) : (
//                 <Link
//                   key={`slot-${i}`}
//                   href={{
//                     pathname: '/binary-signup',
//                     query: {
//                       parent: user.cnic,
//                       redirect: redirectPath,
//                       position: i === 0 ? 'left' : 'right',
//                     },
//                   }}
//                   className="bg-green-50 border border-green-400 text-green-600 px-4 py-3 rounded-md shadow hover:bg-green-100 text-center flex items-center justify-center min-w-[120px] min-h-[60px]"
//                 >
//                   ➕ Sign Up
//                 </Link>
//               )
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   )
// }
