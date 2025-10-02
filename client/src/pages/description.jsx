import { useAtom } from 'jotai';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { cartAtom } from '../jotai/cartAtoms';

const Description = () => {
    const { id } = useParams();
    const [course, setCourses] = useState({});
    const [cart, setCart] = useAtom(cartAtom);

    const fetchCourseById = async () => {
        const res = await fetch(`http://localhost:3000/getCourseById/${id}`);

        const data = await res.json();
        setCourses(data);
    }

    useEffect(() => {
        fetchCourseById();
    }, [])

    const addToCart = () => {
        const exists = cart.find((c) => c.id === course.id);
        if (exists) return alert("Course already exists");
        setCart([...cart, course]);
    }

    return (
        <div className='container mt-5 border p-5 shadow-lg '>
            <h1>{course.title}</h1>
            <p>{course.description}</p>
            <p>{course.price}</p>
            <button className='btn btn-primary' onClick={addToCart}>Add To Cart</button>
        </div>
    )
}

export default Description