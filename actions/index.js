"use server"
import { prisma } from "../lib/db"

// export default async function Seed() {
//   await prisma.post.createMany({
//     data: [
//       { title: "Hello Prisma", description: "First post" },
//       { title: "Next.js + Prisma", description: "Easy" }
//     ]
//   })
//   console.log("Seed created successfully")
// }




export async function createPost(formData) {
  const title = formData.get("title")
  const description = formData.get("description")

  const post=await prisma.post.create({
    data: {
      title: String(title),
      description: String(description),
    },
  })
  console.log("post created successfully")
  return {
    success:true, 
    data: post
  }
}
export const getPost=async()=>{
  const posts=await prisma.post.findMany({})
if(posts){
  console.log("Data fetch successfully ")
}
  return {
    success:true, 
    data:posts, 
  }
}
