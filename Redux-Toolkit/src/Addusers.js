import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { add } from './reducer';
import { useNavigate } from 'react-router-dom';
let id = 5;

function Addusers() {

     const [email, setEmail] = useState("")
     const [password, setPassword] = useState(" ")
     const dispatch = useDispatch();
     const nav = useNavigate();
     const allusers = useSelector(state=>state.userdata)
     

     const handleAdd = (e)=>{
        e.preventDefault();

        const emailexists = allusers.some((u)=> u.email.toLowerCase()=== email.toLowerCase())
        if(emailexists)
        {
            alert("email already exists!")
            return;
        }

        dispatch(add({id: id++, email, password}))
        nav("/");
     }

  return (
    <div>
      <div className='container'>
        <div className='row d-flex justify-content-center'>
            <div className='col'>
                <div>
                    <h2> Add User Details</h2>
                    <a className='btn btn-warning my-3' href='/'>Go Back</a>
                </div>
                <div>
                    
                    <form className='w-50 text-start m-auto' onSubmit={handleAdd}>
                        <label> E-mail :</label>
                        <input type='email' className='form-control my-2' value={email} onChange={(e)=> {setEmail(e.target.value)}}></input>

                        <label>Password :</label>
                        <input type='text' className='form-control mb-4' value={password} onChange={(e)=> {setPassword(e.target.value)}}></input>

                        <input type='submit'value={"Add"} className='btn btn-primary'></input>
                    </form>
                </div>

            </div>
        </div>
      </div>
    </div>
  )
}

export default Addusers
