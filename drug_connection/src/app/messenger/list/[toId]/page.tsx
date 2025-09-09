"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { Field, Form, Formik } from "formik";
import SockJS from "sockjs-client";
import Stomp from "stompjs";
import Swal from "sweetalert2";
import { IConversationList } from "@/model/consversationList";

interface ConversationCreation {
  fromId: number | undefined;
  fromUsername: string | undefined;
  toId: number;
  content: string;
}

const ListConversation = ({
  params,
  toUserName,
}: {
  params: { toId: number };
  toUserName: string;
}) => {
  const [conversations, setConversations] = useState<IConversationList[]>([]);
  const [stompClient, setStompClient] = useState<any>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<boolean>(true);

  const fromId = Number(Cookies.get("userId"));
  const fromUsername = Cookies.get("username");

  const initialValues: ConversationCreation = {
    fromId: fromId,
    fromUsername: fromUsername,
    toId: params.toId,
    content: "",
  };

  // Kết nối WebSocket khi component mount
  useEffect(() => {
    const socket = new SockJS("http://localhost:8080/ws");
    // const client = Stomp.over(socket);
    const client = Stomp.over(socket);

    client.connect(
      {
        // Nếu cần, bạn có thể thêm header, ví dụ token xác thực
        headers: {
          Authorization: `Bearer ${Cookies.get("accessToken")}`,
        },
      },
      (frame) => {
        console.log("Connected: " + frame);
        setIsConnected(true);

        setStompClient(client);

        // Đăng ký nhận tin nhắn từ kênh riêng của người dùng
        client.subscribe(
          `/topic/private/${fromId}-${params.toId}`,
          (message) => {
            const receivedMessage = JSON.parse(message.body);

            // Chuyển đổi dữ liệu để thêm `fromUsername`
            const transformedMessage = {
              ...receivedMessage,
              fromUsername: receivedMessage.fromUser?.username || "Unknown",
            };
            setConversations((prevMessages) => [
              ...prevMessages,
              transformedMessage,
            ]);
            console.log("Received message: ", transformedMessage);
          }
        );
        client.subscribe(
          `/topic/private/${params.toId}-${fromId}`,
          (message) => {
            const receivedMessage = JSON.parse(message.body);
            const transformedMessage = {
              ...receivedMessage,
              fromUsername: receivedMessage.fromUser?.username || "Unknown",
            };
            setConversations((prevMessages) => [
              ...prevMessages,
              transformedMessage,
            ]);

            // Chỉ hiển thị toast khi tin nhắn đến từ người khác
            if (transformedMessage.fromId !== fromId) {
              Swal.fire({
                title: "Message Sent",
                html: `<span style="color: red; font-weight: bold;">${toUserName}</span> đã gửi tin nhắn cho bạn`,
                icon: "success",
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
              });
            }
          }
        );
        client.send(
          "/app/chat.private",
          {},
          JSON.stringify({ toUserName: toUserName })
        );
      },
      (error) => {
        console.error("WebSocket connection error:", error);
        setIsConnected(false);
      }
    );

    return () => {
      if (client.connected) {
        client.disconnect(() => {
          console.log("WebSocket disconnected");
        });
      }
    };
  }, [fromId, params.toId]);

  // Lấy danh sách cuộc trò chuyện ban đầu từ server
  useEffect(() => {
    axios
      .get(`http://localhost:8080/messengers/${params.toId}`, {
        headers: {
          Authorization: `Bearer ${Cookies.get("accessToken")}`,
        },
      })
      .then((res) => {
        setConversations(res.data);
      })
      .catch((error) => {
        console.error("Error fetching conversations:", error);
      });
  }, [params.toId, loadingMessage]);

  // Gửi tin nhắn qua WebSocket
  const sendMessage = (content: string) => {
    if (stompClient && stompClient.connected) {
      const conversationUser = {
        fromId: fromId,
        fromUsername: fromUsername,
        toId: params.toId,
        content: content,
      } as IConversationList;
      stompClient.send(
        "/app/chat.sendMessage",
        {},
        JSON.stringify(conversationUser)
      );
      
      console.log("fromUsername: ", fromUsername);
    } else {
      console.error("WebSocket is not connected");
    }
  };
  return (
    <div className="card-users">
      <div>toId: {params.toId}</div>
      <div>User Name: {toUserName}</div>
      <div className="chat-window">
        {conversations.length === 0 ? (
          <div>No conversations yet</div>
        ) : (
          conversations.map((conversation, index) => (
            <div
              key={index}
              className={
                conversation.fromId === fromId
                  ? "message message-sent"
                  : "message message-received"
              }
            >
              <strong>{conversation.fromUsername}: </strong>
              <span>{conversation.content} </span>
              <span>({conversation.createAt})</span>
            </div>
          ))
        )}
      </div>
      {!isConnected && (
        <div className="error">
          WebSocket connection failed. Please refresh the page.
        </div>
      )}
      <Formik
        initialValues={initialValues}
        // enableReinitialize
        onSubmit={async (values, actions) => {
          actions.setSubmitting(true);
          try {
            // actions.preventDefault();
            sendMessage(values.content); // Gửi tin nhắn qua WebSocket
            setLoadingMessage(!loadingMessage);

            // Sau khi gửi tin nhắn thành công, hiển thị toast SweetAlert2
            

            actions.resetForm(); // Đặt lại biểu mẫu sau khi gửi thành công
          } catch (error) {
            console.error("Error sending message:", error);
          } finally {
            actions.setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting, errors }) => (
          <Form>
            <div className="chat-input">
              <Field
                name="content"
                validate={(value: string) => {
                  let error;
                  if (!value || value.trim() === "") {
                    error = "Nội dung không được để trống";
                  }
                  return error;
                }}
              >
                {({ field, meta }: any) => (
                  <>
                    <input
                      type="text"
                      className="message-input"
                      placeholder="Enter your message"
                      {...field}
                      required
                    />
                    {meta.error && meta.touched && (
                      <div className="error">{meta.error}</div>
                    )}
                  </>
                )}
              </Field>

              <button
                type="submit"
                className="send-button"
                disabled={isSubmitting || !!errors.content}
              >
                Send
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ListConversation;
