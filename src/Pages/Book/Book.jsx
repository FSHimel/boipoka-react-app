import React, { use } from 'react';
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from 'react-router';


const Book = ({ book }) => {
    // const data = use(booksPromise)
    const { bookName, author, image, rating, category, tags, yearOfPublishing,bookId } = book;
    console.log(book)
    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm p-4 border">
                <figure className='bg-gray-100 p-4 w-2/3 mx-auto'>
                    <img className=' h-[166px]'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div className='mx-auto'>
                        {
                            tags.map(tag => <div className='badge badge-outline mr-2'>{tag}</div>)
                        }
                    </div>
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge badge-secondary">{yearOfPublishing}</div>
                    </h2>
                    <p>By: {author}</p>
                    <div className="flex justify-between">
                        <div className="badge badge-outline">{category} </div>
                        <div className="badge badge-outline">{rating} <FaStarHalfAlt /></div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;