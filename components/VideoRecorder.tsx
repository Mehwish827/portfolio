// 'use client'

// import { useRef, useState } from 'react'
// import { MetadataForm } from './MetadataForm'

// export function VideoRecorder({ onDone }: { onDone: () => void }) {
//   const videoRef = useRef<HTMLVideoElement>(null)
//   const [recording, setRecording] = useState(false)
//   const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
//   const [videoBlob, setVideoBlob] = useState<Blob | null>(null)

//   const startRecording = async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
//     videoRef.current!.srcObject = stream
//     const recorder = new MediaRecorder(stream)
//     const chunks: Blob[] = []

//     recorder.ondataavailable = (e) => chunks.push(e.data)
//     recorder.onstop = () => {
//       const blob = new Blob(chunks, { type: 'video/webm' })
//       setVideoBlob(blob)
//       videoRef.current!.srcObject = null
//     }

//     recorder.start()
//     setMediaRecorder(recorder)
//     setRecording(true)
//   }

//   const stopRecording = () => {
//     mediaRecorder?.stop()
//     setRecording(false)
//   }

//   const handleSubmit = async (metadata: any) => {
//     if (!videoBlob) return
//     const formData = new FormData()
//     formData.append('video', new File([videoBlob], 'video.webm'))
//     formData.append('metadata', JSON.stringify(metadata))
//     await fetch('/api/upload', { method: 'POST', body: formData })
//     onDone()
//   }

//   return (
//     <div className="w-full max-w-xl mx-auto">
//       <video ref={videoRef} autoPlay muted playsInline className="rounded-lg w-full" controls={!!videoBlob} />
//       {!videoBlob && (
//         <div className="flex gap-4 justify-center mt-4">
//           {!recording && <button className="btn" onClick={startRecording}>🎥 Start Recording</button>}
//           {recording && <button className="btn bg-red-600" onClick={stopRecording}>⏹ Stop</button>}
//         </div>
//       )}
//       {videoBlob && <MetadataForm onSubmit={handleSubmit} />}
//     </div>
//   )
// }
