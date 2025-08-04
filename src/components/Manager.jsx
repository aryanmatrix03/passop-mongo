import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()

    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    const showPassword = () => {
        //toggle the eye icon

        if (ref.current.src.includes("eyecross.png")) {
            ref.current.src = "eye.png"
            passwordRef.current.type = "password"
        }
        else {
            ref.current.src = "eyecross.png"
            passwordRef.current.type = "text"
        }
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setpasswordArray(passwords)
    }

    useEffect(() => {
        getPasswords()

    }, [])


    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

            const id = form.id || uuidv4();
            const newPassword = { ...form, id };

            //If any such id exist in db delete it
            if (form.id) {
                await fetch("http://localhost:3000/", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: form.id })
                })
            }



            await fetch("http://localhost:3000/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newPassword)
            })

            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            // console.log(passwordArray)
            setpasswordArray([...passwordArray.filter(p => p.id !== id), newPassword])
            setform({ site: "", username: "", password: "", id: "" })

            toast('Password saved', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            });


        } else {
            toast("Error: Invalid input field")
        }

    }




    const deletePassword = async (id) => {
        console.log("Deleting password with id: " + id)
        let c = confirm("Do you really want to delete this password?")

        if (c) {

            setpasswordArray(passwordArray.filter(item => item.id != id))

            await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            })


            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id != id)))
            toast('Deleted Successfully', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
        }
    }

    const editPassword = (id) => {
        console.log("edit password with id:" + id)
        const selected = passwordArray.find(item => item.id === id);
        if (selected) {
            setform({ ...selected, id });
        }

    }


    const copyText = (text) => {
        toast('🦄 Copied to clipboard', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(text)
    }



    return (
        <>

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"

            />



            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>




            <div className="p-2 pt-7 md:container bg-gradient-to-r from-violet-200 to-pink-100  mx-auto text-center ">
                <h1 className='font-extrabold text-2xl'><span className='text-green-700' >&lt;</span>
                    Pass
                    <span className='text-green-700' >OP /&gt;</span></h1>
                <p className='text-green-700' >Your own password manager</p>

                <div className='flex flex-col p-10 items-center '>

                    <input value={form.site} onChange={handleChange} placeholder='Enter website url' className='rounded-full w-full border border-green-500 p-2 ' type="text" name="site" id="site" />

                    <div className='flex flex-col md:flex-row gap-5 w-full py-6'>

                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-1/2 p-1 ' type="text" name="username" id="username" />

                        <div className='relative w-1/2'>

                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-1 ' type="password" name="password" id="password" />
                            <span className='absolute right-5 top-1' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={30} src="eyecross.png" alt="eye" />
                            </span>

                        </div>

                    </div>

                    <button onClick={savePassword} className='flex items-center bg-green-500 rounded-full p-1 px-4 w-fit gap-2 border border-black hover:bg-green-600 '>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save Password</button>

                </div>

                <div className="passwords">
                    <h1 className='p-3 font-bold text-2xl flex '>Yours Passwords</h1>
                    {passwordArray.length === 0 && <div>No passwords to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full overflow-scroll border rounded-md mb-10">
                        <thead className='bg-gradient-to-r from-indigo-300 from-10% via-sky-500 via-30% to-emerald-500 to-90% ...'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Action</th>
                            </tr>
                        </thead>
                        <tbody className=''>
                            {passwordArray.map((item, index) => {
                                return (
                                    <tr key={index}>
                                        <td className='py-2 text-center'>
                                            <div className='flex items-center justify-center gap-2'>
                                                <a href={item.site} target="_blank" rel="noopener noreferrer">
                                                    {item.site}</a>

                                                <div className='lordiconcopy flex items-center justify-center cursor-pointer ' onClick={() => copyText(item.site)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover"
                                                        style={{ width: "20px", height: "20px" }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 text-center'>
                                            <div className='flex items-center justify-center gap-2'>
                                                <span>{item.username}</span>
                                                <div className='lordiconcopy flex items-center justify-center cursor-pointer' onClick={() => copyText(item.username)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover"
                                                        style={{ width: "20px", height: "20px" }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 text-center'>
                                            <div className='flex items-center justify-center gap-2'>
                                                <span>{"*".repeat(item.password.length)}</span>
                                                <div className='lordiconcopy flex items-center justify-center cursor-pointer' onClick={() => copyText(item.password)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover"
                                                        style={{ width: "20px", height: "20px" }}
                                                    />
                                                </div>
                                            </div>
                                        </td>

                                        <td className='py-2 text-center'>
                                            <div className='flex items-center justify-center gap-2'>

                                                <div className='actionicon flex items-center justify-center cursor-pointer gap-3'>
                                                    <span className='editicon' onClick={() => { editPassword(item.id) }} >
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/tobsqthh.json"
                                                            trigger="hover"
                                                            colors="primary:#9ce5f4,secondary:#c69cf4,tertiary:#3a3347"

                                                        />
                                                    </span>
                                                    <span className='deleteicon' onClick={() => { deletePassword(item.id) }} >
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/wqftjceu.json"
                                                            trigger="hover"
                                                        />
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>

                    </table>}

                </div>


            </div>
        </>
    )
}

export default Manager
