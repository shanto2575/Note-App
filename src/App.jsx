import React, { useState } from 'react'

const App = () => {

    const [tittle, settext] = useState('')
    const [details, setDetails] = useState('')
    const [task, setTask] = useState([])

    const SubmitHandler = (e) => {
        e.preventDefault()

        const CopyTask = [...task]
        CopyTask.push({ tittle, details })
        setTask(CopyTask)

        settext('')
        setDetails('')
    }

    return (
        <div className="bg-gray-400 min-h-screen w-full flex flex-col lg:flex-row">

            <form className="flex flex-col w-full lg:w-2/4" onSubmit={SubmitHandler}>
                <h1 className="p-5 text-3xl text-center uppercase text-green-900 shadow-2xl rounded-3xl">
                    add Note
                </h1>

                <input
                    type="text"
                    value={tittle}
                    placeholder="Enter a title"
                    className="bg-black h-20 outline-none text-white rounded-2xl p-5 m-5 text-2xl"
                    onChange={(e) => settext(e.target.value)}
                />

                <textarea
                    value={details}
                    placeholder="Enter Details"
                    className="bg-black h-48 text-white rounded-2xl outline-none p-5 m-5 text-2xl"
                    onChange={(e) => setDetails(e.target.value)}
                />

                <button className="bg-blue-700 h-20 text-white rounded-2xl p-5 m-5 text-2xl active:scale-98 outline-none">
                    Add
                </button>
            </form>

            <div className=" flex-1 w-full  lg:w-1/3 rounded-2xl lg:border-s-2 bg-black">
                <h2 className="p-5 m-5 text-3xl text-red-600 text-center shadow-2xl rounded-3xl uppercase">
                    Note page
                </h2>

                <div className="flex flex-wrap justify-center items-center sm:justify-center sm:items-center gap-5  overflow-hidden p-5 ">
                    {task.map((elem, idx) => (
                        <div
                            key={idx}
                            className="border-2 h-60 w-70 overflow-y-auto rounded-3xl p-8 bg-black  bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
                        >
                            <h2 className="font-bold mb-3 leading-tight text-red-700">{elem.tittle}</h2>
                            <p className='leading-tight text-sm '>{elem.details}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default App


