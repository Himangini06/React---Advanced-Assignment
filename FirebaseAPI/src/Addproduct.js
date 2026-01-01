import React, { useState } from 'react'
import { getDatabase, set, ref, push } from "firebase/database";
import { app } from './firebase'

function Addproduct() {
    const db = getDatabase(app)

    const [products, setProducts] = useState({
        name: "",
        category: "",
        price: "",
        status: ""
    })

    const handleadd = (e) => {
        setProducts({
            ...products,
            [e.target.name]: e.target.value
        });
    };

    const addproduct = (e) => {
        e.preventDefault();
        push(ref(db, 'addproducts'), {
            Productname: products.name,
            Category: products.category,
            Price: products.price,
            Status: products.status
        })
            .then(() => {
                alert("Data added successfully");
            })
            .catch((error) => {
                console.error("DB error:", error);
            });

        setProducts({
            name: "",
            category: "",
            price: "",
            status: ""
        })

    }
    return (
        <div>
            <h1>Realtime database</h1>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-6 offset-md-3 p-5 border border-2'>
                        <form className='text-start'>

                            <div className="form-group">
                                <label htmlFor="exampleInputProductname">Product Name</label>
                                <input type="text" className="form-control" id="exampleInputprodctname" name="name"
                                    value={products.name} onChange={handleadd} />
                            </div>

                            <div className="form-group">
                                <label htmlFor="exampleInputCategory">Category</label>
                                <input type="text" className="form-control" id="exampleInputCategory" name="category"
                                    value={products.category} onChange={handleadd} />
                            </div>

                            <div className="form-group">
                                <label htmlFor="exampleInputPrice">Price</label>
                                <input type="text" className="form-control" id="exampleInputPrice" name="price"
                                    value={products.price} onChange={handleadd} />
                            </div>

                            <div className="form-group">
                                <label htmlFor="exampleInputstatus">Status</label>
                                <input type="text" className="form-control" id="exampleInputstatus" name="status"
                                    value={products.status} onChange={handleadd} />
                            </div>

                            <button type="submit" className="btn btn-primary mt-3" onClick={addproduct}>Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Addproduct
