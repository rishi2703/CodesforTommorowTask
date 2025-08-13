import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setPosts,
  setLoading,
  setCurrentPage,
  deletePost,
} from "./API/StoreApI";

function App() {
  const dispatch = useDispatch();
  const { allPosts, currentPage, postsPerPage, loading } = useSelector(
    (state) => state.posts
  );

  // Fetch posts with 5-sec delay
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 5000)); // wait 5 sec
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        dispatch(setPosts(data));
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchPosts();
  }, [dispatch]);

  // Pagination logic
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = allPosts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(allPosts.length / postsPerPage);

  return (
    <div style={{ padding: "20px" }}>
      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            {currentPosts.map((post) => (
              <div
                key={post.id}
                style={{
                  border: "2px solid #ccc",
                  padding: "10px",
                  width: "40%",
                  position: "relative",
                }}
              >
                <button
                  onClick={() => dispatch(deletePost(post.id))}
                  style={{
                    position: "absolute",
                    right: "6px",
                    color: "white",
                    background: "red",
                    border: "none",
                    cursor: "pointer",
                    top: "5px",
                  }}
                >
                  X
                </button>
                <p>{post.id}</p>

                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
            <button
              disabled={currentPage === 1}
              onClick={() => dispatch(setCurrentPage(currentPage - 1))}
            >
              prev
            </button>
            {Array.from({ length: totalPages }, (_, idx) => (
              <button
                key={idx + 1}
                onClick={() => dispatch(setCurrentPage(idx + 1))}
                style={{
                  fontWeight: currentPage === idx + 1 ? "bold" : "normal",
                }}
              >
                {idx + 1}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => dispatch(setCurrentPage(currentPage + 1))}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
