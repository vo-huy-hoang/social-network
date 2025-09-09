import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import Swal from "sweetalert2";
import Cookies from "js-cookie";

interface DeletePost {
  params: { id: number; creator: string };
  apiUrl: string;
  refreshPosts: () => void;
}
export default function ThreeDotModal({
  params,
  apiUrl,
  refreshPosts,
}: DeletePost) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleDelete = () => {
  debugger

    async function deleteData() {
      debugger
      try {
        const email = Cookies.get("email");

        // Kiểm tra nếu username không tồn tại hoặc không phải creator
        if (!email || email !== params.creator) {
          Swal.fire({
            title: "Unauthorized",
            text: "You are not allowed to delete this post.",
            icon: "error",
          });
          return;
        }
        await axios.delete(apiUrl);
        console.log("Post ID:", params.id);
        refreshPosts(); // Trigger the post list to reload
      } catch (error) {
        console.error(error);
      }
    }

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteData();
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      }
    });
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  return (
    <div>
      <button className="icon" onClick={openModal}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      {isModalOpen && (
        <div>
          <div className="card">
            <div className="card-content"></div>
            <div className="card-button-wrapper">
              <Link href={`/post/edit/${params.id}`} className="card-button secondary">
                <button className="card-button secondary">Edit</button>
              </Link>
              <button className="card-button primary" onClick={handleDelete}>
                Delete
              </button>
            </div>
            <button className="exit-button" onClick={closeModal}>
              <svg height="20px" viewBox="0 0 384 512">
                <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" />
              </svg>
            </button>
          </div>
        </div>
      )}
      {/* Styles remain unchanged */}

      <style jsx>{`
        .icon {
          display: flex;
          gap: 8px;
          cursor: pointer;
        }
        .icon span {
          width: 8px;
          height: 8px;
          background-color: black;
          border-radius: 50%;
          display: inline-block;
        }
        /* From Uiverse.io by vinodjangid07 */
        .card {
          width: 300px;
          height: fit-content;
          background: rgb(255, 255, 255);
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 20px;
          padding: 30px;
          position: relative;
          box-shadow: 20px 20px 30px rgba(0, 0, 0, 0.068);
        }
        .card-content {
          width: 100%;
          height: fit-content;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .card-heading {
          font-size: 20px;
          font-weight: 700;
          color: rgb(27, 27, 27);
        }
        .card-description {
          font-weight: 100;
          color: rgb(102, 102, 102);
        }
        .card-button-wrapper {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .card-button {
          width: 50%;
          height: 35px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }
        .primary {
          background-color: rgb(255, 114, 109);
          color: white;
        }
        .primary:hover {
          background-color: rgb(255, 73, 66);
        }
        .secondary {
          background-color: #ddd;
        }
        .secondary:hover {
          background-color: rgb(197, 197, 197);
        }
        .exit-button {
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background-color: transparent;
          position: absolute;
          top: 20px;
          right: 20px;
          cursor: pointer;
        }
        .exit-button:hover svg {
          fill: black;
        }
        .exit-button svg {
          fill: rgb(175, 175, 175);
        }
      `}</style>
    </div>
  );
}
