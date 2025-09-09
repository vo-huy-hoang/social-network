"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Link from "next/link";
import ListConversation from "@/app/messenger/list/[toId]/page";
import { useImmer } from "use-immer";
import { IUser } from "@/model/user";

const ListConversationUser = () => {
  // const [conversations, setConversations] = useState<IConversationList[]>([]);
  const fromUsername = Cookies.get("username");
  
  
  const [users, setUsers] = useState<IUser[]>([]);
  const [conversationToUser, setConversationToUser] = useImmer<{
    // selectedConversationId: number | null;
    selectedToUserName: string;
    selectedToId: number | null;
  }>({
    // selectedConversationId: null,
    selectedToUserName: "",
    selectedToId: null,
  }); 

  
  useEffect(() => {
    axios
      .get("http://localhost:8080/users/list-user", {
        headers: {
          Authorization: `Bearer ${Cookies.get("accessToken")}`,
        },
      })
      .then((res) => {
        setUsers(res.data);
      });
  }, []);
  return (
    <div className="card-users">
      <div className="list-user">
        {users.map((user, index) => (
          <div key={index}>
            <Link
              href={"/messenger/list_user"}
              onClick={() => {
                setConversationToUser((value) => {
                  // value.selectedConversationId = conversation.conversationId;
                  value.selectedToId = user.id;
                  value.selectedToUserName = user.username;
                })
              }}
            >
              <img src={user.avtUrl} />
              <p>{user.username}</p>
            </Link>
          </div>
        ))}
      </div>
      <div>
        
        {conversationToUser.selectedToId && (
          <ListConversation
            // fromId={fromId}
            params={{toId: conversationToUser.selectedToId}}
            // toId={conversationToUser.selectedToId}
            // fromUsername={fromUsername}
            toUserName={conversationToUser.selectedToUserName}
          />
        )}
      </div>
    </div>
  );
};
export default ListConversationUser;
