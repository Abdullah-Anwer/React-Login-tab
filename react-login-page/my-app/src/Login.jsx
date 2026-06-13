import React, { useState } from 'react'
import logo from "./images/logo.png";
import "./App.css";





const Login = () => {

    const [cnic, setCnic] = useState('')
    const [password, setPassword] = useState('')
    const [checkBox, setCheckBox] = useState(false)
    const [showPassword, setShowPassword] = useState(false);




    const handleSubmit = (e) => {
        e.preventDefault();
    }

    const submit = () => {
        console.log(`CNIC : ${cnic} | Password : ${password} | CheckBox : ${checkBox}`);
    }



    return (
        <div className="parent">
            <div className='main'>
                <div className="img">
                    <img src={logo} alt="logo" className='imgg' />
                </div>
                <div className="heading">
                    <h1>Student Portal</h1>
                </div>
                <form action="" onSubmit={handleSubmit}>
                    <h2 className='head1'>Login</h2>
                    <h1>Login</h1>
                    <p>Kindly provide the CNIC and password used during SMIT course registration.</p>
                    <label className='lbl' htmlFor="CNIC">CNIC *</label>
                    <input type="text" placeholder='XXXX-XXXXXXX-X' id='CNIC' onChange={(e) => setCnic(e.target.value)} />
                    <div className="passwords">
                        <label className="lbl" htmlFor="pass">Password *</label>
                        <input type={showPassword ? "text" : "password"} id="pass" placeholder="Enter Your Password" onChange={(e) => setPassword(e.target.value)} />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} > {showPassword ? "Hide" : "Show"} Me </button>
                    </div>
                    <div className="cb-fp">
                        <input type="checkbox" name="" id="cb" onClick={(e) => setCheckBox(e.target.checked)} />
                        <label htmlFor="cb">Remember me</label>
                    </div>
                    <div className="btn">
                        <button onClick={submit}>Login</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login