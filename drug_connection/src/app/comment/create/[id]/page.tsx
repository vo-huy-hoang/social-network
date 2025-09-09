"use client";
import ListComment from "@/app/comment/list/[id]/page";
import axios from "axios";
import { Field, Formik, Form } from "formik";
import Cookies from "js-cookie";
import { useState } from "react";

interface IComment {
  content: string;
  postId: number;
}

const CommentCreation = ({ params }: { params: { id: number } }) => {
  const [loadComment, setLoadComment] = useState<boolean>(true);

  const initialValues: IComment = { content: "", postId: params.id };
  

  return (
    <Formik
      initialValues={initialValues}

      onSubmit={async (values, actions) => {
        console.log("Biểu mẫu đã được gửi với các giá trị:", values); // Ghi nhật ký để kiểm tra

        // Ngăn chặn việc gửi mặc định
        actions.setSubmitting(true); // Đặt trạng thái đang gửi thành true
        try {
          const response = await axios.post(
            `http://localhost:8080/comments/${values.postId}`,
            values,
            {
              headers: {
                Authorization: `Bearer ${Cookies.get("accessToken")}`,
              },
            }
          );

          console.log("Phản hồi từ API:", response); // Ghi nhật ký để kiểm tra
          actions.resetForm(); // Đặt lại biểu mẫu sau khi gửi thành công
          setLoadComment(!loadComment); // flzs
        } catch (error: any) {
          console.log(error);
        } finally {
          actions.setSubmitting(false); // Đảm bảo điều này được gọi
        }
      }}
    >
      {({ isSubmitting }) => (
        <div>
          <ListComment
            params={{ id: initialValues.postId }}
            apiUrl={`http://localhost:8080/comments/${params.id}`}
            loadingComment={loadComment}
          />
          <Form>
            <div className="card">
              <div className="text-box">
                <div className="box-container">
                  <Field name="content">
                    {({ field }: any) => (
                      <textarea {...field} placeholder="Trả lời" required />
                    )}
                  </Field>

                  <div>
                    <div className="formatting">
                      <button
                        type="submit" // Đảm bảo điều này được đặt
                        className="send"
                        title="send"
                        disabled={isSubmitting}
                      >
                        <svg
                          fill="none"
                          viewBox="0 0 24 24"
                          height="18"
                          width="18"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            stroke="#ffffff"
                            d="M12 5L12 20"
                          ></path>
                          <path
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            stroke="#ffffff"
                            d="M7 9L11.2929 4.70711C11.6262 4.37377 11.7929 4.20711 12 4.20711C12.2071 4.20711 12.3738 4.37377 12.7071 4.70711L17 9"
                          ></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default CommentCreation;
