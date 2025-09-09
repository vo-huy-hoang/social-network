import { IUser } from "@/model/user";

export interface IConversationList {
    conversationUserId: number;
    content: string;
    createAt: string;
    fromId: number;
    fromAvtUrl: string;
    // fromUser: IUser;
    fromUsername: string;
    toId: number;
    toAvtUrl: string;
    toUserName: string;
}