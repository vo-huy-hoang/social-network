import CommentCreatetion from "@/app/comment/create/[id]/page";
import ThreeDotModal from "@/components/card/threeDot/page";
import { IPostList } from "@/model/postList";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import Swal from "sweetalert2";

function ListPost() {
  const cartStyle = {
    width: "30rem",
  };
  const [posts, setPosts] = useState<IPostList[]>([]);
  const [loadingList, setLoadingList] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8080/posts").then((res) => {
      setPosts(res.data);
    });
  }, [loadingList]);

  // Callback function to refresh the post list
  const refreshPosts = () => setLoadingList(false);

  return (
    <div>
      {posts.map((post, index) => (
        <Card style={cartStyle} key={index}>
          <Card.Body>
            <div className="user-info-container">
              <Link href="/customer/view" className="user-container">
                <div className="user">
                  <div className="user-pic">
                    <svg
                      fill="none"
                      viewBox="0 0 24 24"
                      height={20}
                      width={20}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinejoin="round"
                        fill="#707277"
                        strokeLinecap="round"
                        strokeWidth={2}
                        stroke="#707277"
                        d="M6.57757 15.4816C5.1628 16.324 1.45336 18.0441 3.71266 20.1966C4.81631 21.248 6.04549 22 7.59087 22H16.4091C17.9545 22 19.1837 21.248 20.2873 20.1966C22.5466 18.0441 18.8372 16.324 17.4224 15.4816C14.1048 13.5061 9.89519 13.5061 6.57757 15.4816Z"
                      />
                      <path
                        strokeWidth={2}
                        fill="#707277"
                        stroke="#707277"
                        d="M16.5 6.5C16.5 8.98528 14.4853 11 12 11C9.51472 11 7.5 8.98528 7.5 6.5C7.5 4.01472 9.51472 2 12 2C14.4853 2 16.5 4.01472 16.5 6.5Z"
                      />
                    </svg>
                    <img src={post.avtUrl} />
                  </div>
                  <div className="user-info">
                    <span className="user-info">{post.username}</span>
                  </div>
                </div>
              </Link>
              <div>
                <ThreeDotModal
                  params={{ id: post.id, creator: post.email }}
                  apiUrl={`http://localhost:8080/posts/${post.id}`}
                  refreshPosts={refreshPosts} // Pass the refresh function here
                />
              </div>
              <p className="day">{post.createAt}</p>
            </div>
            <Card.Text>{post.title}</Card.Text>
            <Card.Img variant="top" src={post.img} />
            <br />
            <div>
              <CommentCreatetion params={{ id: post.id }} />
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}
export default ListPost;
