import React, { useEffect, useState } from 'react'
import { userlogin } from './AuthContext'
import { useNavigate } from 'react-router-dom'
import { TiDelete } from 'react-icons/ti'


function Register() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [age, setAge] = useState("")
    const [user, setUser] = useState([])
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const nav = useNavigate();

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await fetch("http://localhost:2345/users");

                if (!res.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data = await res.json();
                setUser(data);
            } 
            catch (err) {
                setError(err.message);
            } 
            finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);


    const handlesubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !password) {
            alert("All fields are required");
            return;
        }

        if (Number(age) < 18) {
            setShowModal(true)
            return;
        }

        fetch("http://localhost:2345/users", {
            method: "post",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({ name, email, password, age })
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                nav("/");
            })

    }

    const handleDelete = (id) => {
        fetch(`http://localhost:2345/users/${id}`, {
            method: "DELETE",
        })
            .then(() => {
                setUser(user.filter(u => u.id !== id));
            });
    };

    return (
        <div>
            <div className="container ">
                <div className="row justify-content-center" style={{ backgroundColor: "#f9bf29" }}>
                    <div className="col-lg-10 mt-5">
                        <div className='py-5'>
                            <h2 className="text-center mb-4 pt-5">Register here</h2>

                            <form action="forms/contact.php" method="post" className="php-email-form" onSubmit={handlesubmit}>
                                <div className="row g-3 justify-content-center">
                                    <div className="col-md-4">
                                        <div className="form-group">
                                            <div className="input-with-icon">
                                                <i className="bi bi-person" />
                                                <input type="text" className="form-control" placeholder="Your Name" value={name} onChange={(e) => { setName(e.target.value) }} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row g-3 justify-content-center'>
                                        <div className="col-md-4">
                                            <div className="form-group">
                                                <div className="input-with-icon">
                                                    <i className="bi bi-envelope" />
                                                    <input type="email" className="form-control" placeholder="Email Address" value={email} onChange={(e) => { setEmail(e.target.value) }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row g-3 justify-content-center'>
                                        <div className="col-md-4">
                                            <div className="form-group">
                                                <div className="input-with-icon">
                                                    <i className="bi bi-text-left" />
                                                    <input type="password" className="form-control" placeholder="Set Password" value={password} onChange={(e) => { setPassword(e.target.value) }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row g-3 justify-content-center'>
                                        <div className="col-md-4">
                                            <div className="form-group">
                                                <div className="input-with-icon">
                                                    <i className="bi bi-text-left" />
                                                    <input type="number" className="form-control" placeholder="Your age" value={age} onChange={(e) => { setAge(e.target.value) }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Modal box  */}

                                    {showModal && (
                                        <div style={modalOverlay}>
                                            <div style={modalBox}>
                                                <h4>Access Restricted</h4>
                                                <p>
                                                    You are not eligible to purchase furniture from this site.
                                                    <br />
                                                    <strong>Age must be 18+</strong>
                                                </p>
                                                <button
                                                    className="btn btn-danger mt-2"
                                                    onClick={() => setShowModal(false)}
                                                >
                                                    Close
                                                </button>
                                            </div>
                                        </div>
                                    )}


                                    <div className="col-12 text-center">
                                        <button type="submit" className="btn btn-primary me-2">Register</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <table className="table w-50 border border-5 m-5">
                <thead className='table-dark'>
                    <tr>
                        <th scope="col">id</th>
                        <th scope="col">Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">Password</th>
                        <th scope="col">Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                {user.map((v, id) => {
                    return <tbody key={id}>
                        <tr>
                            <th scope="row">{v.id}</th>
                            <td>{v.name}</td>
                            <td>{v.email}</td>
                            <td>{v.password}</td>
                            <td>{v.age}</td>
                            <td>
                                <div
                                    style={{ fontSize: "35px" }} onClick={() => handleDelete(v.id)}>
                                    <TiDelete />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                })}
            </table>
        </div>
    )
}

const modalOverlay = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
};

const modalBox = {
    background: "#fff",
    padding: "25px",
    borderRadius: "8px",
    textAlign: "center",
    width: "320px"
};

export default Register
