import { IPostList } from "@/model/postList";
import axios from "axios";
import { useState } from "react";

interface DeleteComment {
  params: { id: number };
  apiUrl: string;
  // loadingComment: boolean;
  refreshPosts: () => void;
}
const ThreeDotModalComment = ({
  params,
  apiUrl,
  refreshPosts,
}: // loadingComment = true,
DeleteComment) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async (event: React.MouseEvent) => {
    
    event.stopPropagation(); // Ngăn chặn sự kiện click lan truyền
    debugger
    try {
      await axios.delete(apiUrl);
      console.log("Deleted comment ID:", params.id);
      refreshPosts(); // Gọi hàm refreshPosts để làm mới danh sách bình luận
    } catch (error) {
      console.error("Error deleting comment:", error);
    } finally {
      closeModal(); // Đóng modal sau khi xóa
    }
  };

  const openModal = (event: React.MouseEvent) => {
    event.stopPropagation(); // Ngăn chặn sự kiện click lan truyền
    setIsModalOpen(true);
  };

  const closeModal = (event?: React.MouseEvent) => {
    if (event) {
      event.stopPropagation(); // Ngăn chặn sự kiện click lan truyền
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <button className="icon" onClick={openModal}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="card" onClick={(e) => e.stopPropagation()}>
            <div className="card-content">
              <p>Bạn có chắc chắn muốn xóa bình luận này?</p>
            </div>
            <div className="card-button-wrapper">
              <button className="card-button secondary" onClick={closeModal}>
                Hủy
              </button>
              <button className="card-button primary" onClick={handleDelete}>
                Xóa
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
};
export default ThreeDotModalComment;
