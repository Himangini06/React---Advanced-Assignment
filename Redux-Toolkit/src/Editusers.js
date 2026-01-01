import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { update } from './reducer';
import { useNavigate, useParams } from 'react-router-dom';


function Editusers() {
     const [email, setEmail] = useState("")
     const [password, setPassword] = useState("")
     const d = useDispatch();
     const {id}= useParams();
     const nav = useNavigate();
     const allusers = useSelector(state=> state.userdata)

    useEffect(()=>{
        const users = allusers.find(u => u.id ==id);
        if(users){
            setEmail(users.email);
            setPassword(users.password)
        }
    }, [])

    const handleEdit= (e)=>{
        e.preventDefault();
        d(update({id:id, email, password}))
        nav('/')

    }

  return (
    <div>
         <div className='container'>
        <div className='row d-flex justify-content-center'>
            <div className='col'>
                <div>
                    <h2> Edit User Details</h2>
                    <a className='btn btn-warning my-3' href='/'>Go Back</a>
                </div>
                <div>
                    <form className='w-50 text-start m-auto' onSubmit={handleEdit}>
                        <label> E-mail :</label>
                        <input type='email' className='form-control my-2' value={email} onChange={(e)=> {setEmail(e.target.value)}}></input>

                        <label>Password :</label>
                        <input type='text' className='form-control mb-4' value={password} onChange={(e)=> {setPassword(e.target.value)}}></input>

                        <input type='submit'value={"Update"} className='btn btn-primary'></input>
                    </form>
                </div>

            </div>
        </div>
      </div>
      
    </div>
  )
}

export default Editusers
