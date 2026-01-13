import { useState } from "react"
import BlogPost, { type BlogPostProps } from "./components/BlogPost" // the ./ says start form current folder
function App() { // The function defines my componenet in react
  
  const [newTitle, setTitle] = useState("");
  const [newContent, setContent] = useState("");
  const [newPost, setPost] = useState<BlogPostProps[]>([]);

  const boxStyle = {
    marginBottom: '20px',
    border: '1px solid blue', 
    padding: '10px'
  }
      const deletePost = (idToDelete: number) => {
        const updatedPosts = newPost.filter(post => post.id !== idToDelete);
        setPost(updatedPosts);
      }
      const submit = () => {
        if(newTitle == "" || newContent == "") {
          return;
        }
        setPost([...newPost, {title: newTitle, content: newContent, id: Date.now(), onDelete: deletePost}]);
        setTitle("");
        setContent("");
      };
return (
  <div style={boxStyle}>
    <h3>Create a new Post</h3>

    <input
    placeholder="Enter Title"
    value={newTitle}
    onChange={(e) => setTitle(e.target.value)}
    />

    <br />

    <textarea
    placeholder = "Enter Content"
    value={newContent}
    onChange={(e)=>setContent(e.target.value)}
    />


    <button onClick={submit}>Click to create new Blog</button>
    {newPost.map((post) => (
      <BlogPost key={post.id} id={post.id} title={post.title} content={post.content} onDelete={post.onDelete} />
    ))}
  </div>
);
}

export default App