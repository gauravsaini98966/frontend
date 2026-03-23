import React, { useState } from 'react'

const form = () => {
    const [form, setform] = useState({
        name: "",
        email: "",
        password: ""
    })






    return (
        <div>

            <form>
                <h2>Name</h2>
                <input type='text' value={form.name} onChange={handleChange} />
                <h2>Email</h2>
                <input type='email' />
                <h2>Password</h2>
                <input type='password' />
                <button type='submit'>Submit</button>


            </form>
        </div>
    )
}

export default form