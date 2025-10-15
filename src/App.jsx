import PostCard from "./components/PostCard";

function App() {

  const randomPosts = [
    {
      title: "Sunset at the Beach",
      likes: 23
    },
    {
      title: "My New Programming Project",
      likes: 47
    },
    {
      title: "Coffee Shop Vibes ☕",
      likes: 15
    },
    {
      title: "Hiking Adventure Photos",
      likes: 89
    },
    {
      title: "Recipe for Perfect Chocolate Chip Cookies",
      likes: 56
    }
  ];

  return (
    <div style={{ display: 'block', margin: 'auto', width: '50%', padding: '20px' }}>
    {randomPosts.map((post, index) => (
      <PostCard
        key={index}
        title={post.title}
        initialLikes={post.likes}
      />
    ))}
  </div>
  )
}

export default App