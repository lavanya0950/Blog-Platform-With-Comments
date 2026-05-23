import { useState } from "react";

function App() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [blogs, setBlogs] = useState([]);

  const [comment, setComment] = useState("");

  const addBlog = () => {

    const newBlog = {
      title,
      content,
      likes: 0,
      comments: []
    };

    setBlogs([...blogs, newBlog]);

    setTitle("");
    setContent("");
  };

  const deleteBlog = (index) => {

    const updatedBlogs = blogs.filter(
      (blog, i) => i !== index
    );

    setBlogs(updatedBlogs);
  };

  const likeBlog = (index) => {

    const updatedBlogs = [...blogs];

    updatedBlogs[index].likes += 1;

    setBlogs(updatedBlogs);
  };

  const addComment = (index) => {

    if (comment === "") {
      return;
    }

    const updatedBlogs = [...blogs];

    updatedBlogs[index].comments.push(comment);

    setBlogs(updatedBlogs);

    setComment("");
  };

  return (

    <div
      style={{
        backgroundColor: "#f0f4f8",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial"
      }}
    >

      {/* Navbar */}

      <div
        style={{
          backgroundColor: "#222",
          color: "white",
          padding: "15px",
          marginBottom: "30px",
          borderRadius: "10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >

        <h2>Blog Platform</h2>

        <div>

          <button
            style={{
              marginRight: "10px",
              padding: "8px",
              cursor: "pointer"
            }}
          >
            Home
          </button>

          <button
            style={{
              padding: "8px",
              cursor: "pointer"
            }}
          >
            Login
          </button>

        </div>

      </div>

      {/* Blog Form */}

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          width: "320px",
          margin: "auto",
          borderRadius: "10px",
          boxShadow: "0px 0px 10px gray"
        }}
      >

        <input
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px"
          }}
        />

        <textarea
          placeholder="Enter blog content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{
            width: "100%",
            height: "80px",
            padding: "10px"
          }}
        />

        <br />
        <br />

        <button
          onClick={addBlog}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Add Blog
        </button>

      </div>

      {/* Blog Cards */}

      {
        blogs.map((blog, index) => (

          <div
            key={index}
            style={{
              backgroundColor: "white",
              width: "320px",
              margin: "20px auto",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 0px 10px gray"
            }}
          >

            <h2>{blog.title}</h2>

            <p>{blog.content}</p>

            {/* Like Button */}

            <button
              onClick={() => likeBlog(index)}
              style={{
                backgroundColor: "pink",
                border: "none",
                padding: "8px",
                cursor: "pointer"
              }}
            >
              ❤️ {blog.likes}
            </button>

            {/* Delete Button */}

            <button
              onClick={() => deleteBlog(index)}
              style={{
                marginLeft: "10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "8px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>

            <br />
            <br />

            {/* Comment Input */}

            <input
              type="text"
              placeholder="Write comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{
                padding: "8px",
                width: "200px"
              }}
            />

            <button
              onClick={() => addComment(index)}
              style={{
                marginLeft: "10px",
                padding: "8px",
                cursor: "pointer"
              }}
            >
              Add Comment
            </button>

            {/* Comments */}

            <div style={{ marginTop: "15px" }}>

              {
                blog.comments.map((cmt, i) => (
                  <p key={i}>
                    💬 {cmt}
                  </p>
                ))
              }

            </div>

          </div>
        ))
      }

    </div>
  );
}

export default App;