"use client";
import ListPost from "@/components/card/page";
import ShowUsername from "@/components/username/page";

export default function Home() {
  return (
    <div>
      <ShowUsername/>
      <ListPost />
    </div>
  );
}
