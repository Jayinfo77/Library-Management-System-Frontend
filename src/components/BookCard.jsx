import React, { useState } from "react";
import Card from "./common/Card";
import { FiEdit2, FiTrash } from "react-icons/fi";
import useAuth from "../hooks/useAuth";

const BookCard = ({ book, handleBookClick, handleEditBookClick, handleDeleteBookClick }) => {
  const { user } = useAuth();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const confirmDelete = () => {
    handleDeleteBookClick(book);
    setShowDeleteModal(false);
  };

  return (
    <>
      {/* Book Card */}
      <Card
        onClick={() => handleBookClick(book)}
        customClass="w-auto !px-3 !py-3 bg-white border border-gray-300 !rounded-xl shadow"
      >
        <div className="flex items-center gap-6 mb-4">
          <h4 className="text-md min-w-[120px] font-bold">{book?.title}</h4>
          <div
            className={`border ${
              book?.availability
                ? "border-green-200 bg-green-100"
                : "border-red-200 bg-red-100"
            } px-4 py-1 text-center rounded-3xl`}
          >
            <p className="text-xs font-bold text-black">
              {book?.availability ? "Available" : "Borrowed"}
            </p>
          </div>
        </div>

        <p className="mb-2 text-sm font-medium">{book?.author}</p>
        <p className="mb-2 text-sm text-gray-500 font-medium">
          ISBN: {book?.isbn}
        </p>

        <div className="flex items-center justify-between mt-4">
          <div className="px-4 text-center border border-gray-200 rounded-3xl">
            <p className="text-sm">{book?.genre}</p>
          </div>

          <p className="text-xs m-0">
            {new Date(book?.publicationDate).getFullYear()}
          </p>

          {/* Admin-only icons */}
          {user?.role === "Admin" && (
            <div className="flex items-center gap-2">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditBookClick(book);
                }}
                className="hover:bg-green-100 p-1 rounded-lg text-green-500"
                title="Edit Book"
              >
                <FiEdit2 size={14} />
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDeleteModal(true);
                }}
                className="hover:bg-red-100 p-1 rounded-lg text-red-500"
                title="Delete Book"
              >
                <FiTrash size={14} />
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg p-6 shadow-lg w-[90%] max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete <strong>{book?.title}</strong>?
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 text-sm rounded bg-gray-100 hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm rounded bg-red-500 text-white hover:bg-red-600"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BookCard;
