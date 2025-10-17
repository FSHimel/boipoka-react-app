import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {

    const [allBooks, setAllBoks] = useState([])

    // useEffect(()=>{
    //     fetch("booksData.json")
    //     .then(res=>res.json())
    //     .then(data=>{
    //         setAllBoks(data)
    //     })
    // },[])

    // const booksPromise = fetch("./booksData.json"),then(res=> res.json())

    return (
        <div>
            <h1 className='text-4xl font-bold flex justify-center'>Books</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-4'>
                {
                    data.map(book => <Book key={book.bookId} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;