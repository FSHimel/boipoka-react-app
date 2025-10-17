import React from 'react';
import { GiConsoleController } from 'react-icons/gi';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
    const { id } = useParams();
    const bookID = parseInt(id);
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === bookID);
    // console.log(singleBook)
    // console.log(bookID)
    const { bookName, image } = singleBook;
    return (
        <div className='w-2/3 mx-auto my-6 p-6'>
            <img className=' w-48 ' src={image} alt="" />
            <h5 >{bookName}</h5>
            <button className="btn btn-soft btn-secondary m-2">Read</button>
            <button className="btn btn-soft btn-accent m-2">WishList</button>
        </div>
    );
};

export default BookDetails;