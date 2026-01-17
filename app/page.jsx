
import Image from "next/image";
import Seed, { createPost, getPost } from "@/actions"
export default async function Home() {
const posts=await getPost();
const data=posts.data;

  return (
<div className="mx-auto max-w-xl p-6 space-y-6">
  <header className="space-y-2">
    <h1 className="text-2xl font-semibold text-balance">
      Prisma+Next.js(Basic)

    </h1>
    <p className="text-sm text-gray-600">
      Minimal example showing prisma in a Next.js Route Handler with a tiny UI

    </p>

  </header>
  <section className="space-y-3">
    <h2 className="text-lg font-medium ">Add a  Post </h2>
    <form action={createPost}>
    <input type="text" name="title" id="" placeholder="Enter your title" />

<input type="text" name="description" id="" placeholder="Enter description (optional) " />
<button type="submit" className="border rounded-lg px-2 py-1 hover:bg-gray-800 cursor-pointer">Submit</button>
    </form>
  </section>

  <section className="space-y-3">
    {
      data&&data.map((post, index)=>{
      return (
      <div key={post.id} className="bg-gray-400 rounded-lg px-5 py-3 ">
        <h1 className="font-semibold text-lg text-gray-900 text-balance">{post.title}</h1>
        <p className="text-gray-700 font-semibold text-sm">{post.description} </p>

        </div>
      )})
    }

  </section>

</div>
  );
}
