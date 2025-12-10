import { useEffect, useState } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/courses") // ✅ Ensure API endpoint is correct
      .then((res) => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
        setError("Failed to load courses");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading courses...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div>
      <h1>Courses</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {courses.length > 0 ? (
          courses.map((course) => (
            <div
              key={course._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                width: "300px",
                textAlign: "center",
              }}
            >
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              {course.videoUrl.includes("youtube.com") ? (
                <iframe
                width="100%"
                height="200"
                src={course.videoUrl} 
                title={course.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              
              ) : (
                <video width="100%" controls>
                  <source src={course.videoUrl} type="video/mp4" />
                </video>
              )}
            </div>
          ))
        ) : (
          <h3>No courses available</h3>
        )}
      </div>
    </div>
  );
}

export default Courses;
