
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [ videos , setVideos] = useState([]);
  const [status , setStatus] = useState("loading");

  useEffect(()=>{
    const controller = new AbortController();

    async function loadVideos(){
      try {
        setStatus("loading");
        const response = await fetch('https://api.freeapi.app/api/v1/public/youtube/videos',{signal : controller.signal});
        const data = await response.json();

        const items = data?.data?.data || [];
        setVideos(items);
        setStatus("success");

      } catch (error) {
        if(error.name == "AbortError"){
          console.log("fetch aborted");
        }else{
          console.error(error);
          setStatus("errror")
        }
      }
    }

    loadVideos();

    return (()=>{
      controller.abort();
    })

  
  },[])

  if (status === "loading") {
    return <p className="message">Loading products...</p>;
  }

  if (status === "error") {
    return <p className="message">Something went wrong. Please try again.</p>;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Video Library</h1>
        <p>{videos.length} videos found</p>
      </header>
 
      <main className="videos-grid">
        {videos.map((video) => {
          // Each video object has an "items" key with the actual data
          const snippet = video.items.snippet;
          const statistics = video.items.statistics;
          const videoId = video.items.id;
 
          const thumbnail =
            snippet.thumbnails?.maxres?.url ||
            snippet.thumbnails?.high?.url ||
            snippet.thumbnails?.medium?.url ||
            "";
 
          const publishedAt = new Date(snippet.publishedAt).toDateString();
 
          return (
            <div className="video-card" key={videoId}>
              {/* Thumbnail */}
              <div className="video-thumbnail-wrapper">
                <img
                  src={thumbnail}
                  alt={snippet.title}
                  className="video-thumbnail"
                />
                <span className="play-icon">▶</span>
              </div>
 
              {/* Info */}
              <div className="video-info">
                <h2 className="video-title">{snippet.title}</h2>
                <p className="video-channel">{snippet.channelTitle}</p>
                <p className="video-date">{publishedAt}</p>
                <p className="video-description">{snippet.description}</p>
 
                <div className="video-stats">
                  <span>👁 {Number(statistics.viewCount).toLocaleString()} views</span>
                  <span>👍 {Number(statistics.likeCount).toLocaleString()}</span>
                  <span>💬 {Number(statistics.commentCount).toLocaleString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </main>
    </div>
  )
}

export default App
