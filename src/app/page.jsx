import Quiz from './components/Quiz'
import React from 'react'
import "./globals.css";




async function getQuestions(url) {
  const res = await fetch(url)
  return res.json()
}



export default async function Page() {
  const questions = await getQuestions('https://6a5895a768601fc330e8f07d.mockapi.io/questions')
  const englishQuestion = await getQuestions('https://6a5895a768601fc330e8f07d.mockapi.io/EnglishQuestion')
  return (
    <main className='p-10'>
      <h1 className='text-3xl font-black text-indigo-600 mb-6 '>OnlineTest</h1>
      <Quiz questions={questions} englishQuestion={englishQuestion}  />
    </main>
  )
}

