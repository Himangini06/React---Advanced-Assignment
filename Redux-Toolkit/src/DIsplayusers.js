import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { deluser } from './reducer'

function DIsplayusers() {
    const allusers = useSelector(state=> state.userdata)
    // console.log(allusers)
    const dispatch = useDispatch();

    const handledelete = (id)=>{
        // alert(id)
        dispatch(deluser({id:id}))
    }
    
  return (
    <div>
      <div className='container'>
        <div className='row'>
            <div className='col'>
                <div>
                    <h2> User Details</h2>
                    <Link  to={'/add'}className='btn btn-warning my-3'>Add users</Link>
                </div>
                <div>
                    <table className='table'>
                        <thead className='table-dark'>
                            <tr>
                                <td>ID</td>
                                <td>Email</td>
                                <td>Password</td>
                                <td>Actions</td>
                            </tr>
                        </thead>
                        <tbody>
                            {allusers.map((user)=>(
                                <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.email}</td>
                                <td>{user.password}</td>
                                        <td>
                                            <Link to={'/edit/'+user.id}className='btn btn-success mx-3'>Edit</Link>
                                            <button onClick = {()=>{handledelete(user.id)}}className='btn btn-danger'>Delete</button>
                                        </td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
      </div>
    </div>
  )
}

export default DIsplayusers
