import axios from "axios";
import Swal from "sweetalert2";

interface DeleteMessage {
  params: { conversationUserId: number };
  apiUrl: string;
  // loadingMessage: boolean;
  refreshMessage: () => void;
}
const ThreeModalMessage = ({
  params,
  apiUrl,
  // loadingMessage = true,
  refreshMessage,
}: DeleteMessage) => {
  const handleDelete = async () => {
    // event.stopPropagation(); // Ngăn chặn sự kiện click lan truyền
    try {
      await axios.delete(apiUrl).then(function () {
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
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });
          }
        });
      });
      console.log("Deleted comment ID:", params.conversationUserId);
      refreshMessage();
    } catch (error) {
      console.error("Error deleting comment:", error);
    }
  };

  return (
    <div>
      <button onClick={handleDelete}>...</button>
    </div>
  );
};
export default ThreeModalMessage;
