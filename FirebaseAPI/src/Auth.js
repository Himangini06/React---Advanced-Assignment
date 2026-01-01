import React, { useState } from 'react'
import { app } from './firebase';
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";


function Auth() {
    const auth = getAuth(app);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const createuser = (e) => {
        e.preventDefault();

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                alert("Account created successfully");
                // ...
            })
            .catch((error) => {
                if (error.code === "auth/email-already-in-use") {
                    alert("This email is already registered.");
                }
                else if (error.code === "auth/weak-password") {
                    alert("Password must be at least 6 characters.");
                }
                else if (error.code === "auth/invalid-email") {
                    alert("Please enter a valid email address.");
                }
                else {
                    alert("Something went wrong. Please try again later.");
                }
            });

    }

    const googleLogin = async()=>{
        try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);

        const user = result.user;
        console.log("Google User:", user);

        alert(`Welcome ${user.displayName}`);
    } catch (error) {
        console.error(error);
        alert("Google sign-in failed");
    }
    }   

    return (
        <div>
            <h1>Auth</h1>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-6 offset-md-3 p-5 border border-2'>
                        <form className='text-start'>
                            <div className="form-group">
                                <label htmlFor="exampleInputEmail1">Email address</label>
                                <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
                                    value={email} onChange={(e) => { setEmail(e.target.value) }} />
                            </div>

                            <div className="form-group">
                                <label htmlFor="exampleInputPassword1">Password</label>
                                <input type="password" className="form-control" id="exampleInputPassword1"
                                    value={password} onChange={(e) => { setPassword(e.target.value) }} />
                            </div>

                            <button type="submit" className="btn btn-primary mt-3" onClick={createuser}>Submit</button>
                            <button
                                type="button"
                                className="btn btn-warning mt-3 w-100"
                                onClick={googleLogin}>
                                Sign in with Google
                            </button>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Auth
