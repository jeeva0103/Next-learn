import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Coursecard from "../components/Coursecard";

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all courses
  const fetchAllCourses = async () => {
    try {
      const res = await fetch("http://localhost:3000/getAllCourses");
      const result = await res.json();
      setCourses(result);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllCourses();
  }, []);

  return (
    <div className="home-container">
    

      {/* Hero Section */}
      <div className="hero-section text-center py-4">
        <h1 className="fw-bold ">Our Courses</h1>
        <p className="text-muted fs-">
          Learn at your own pace with high-quality courses designed for you
        </p>
      </div>

      {/* Course Grid */}
      <div className="container mt-4">
        {loading ? (
          <div className="text-center my-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-3">Loading courses...</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center my-5">
            <h5>No courses available 😢</h5>
          </div>
        ) : (
          <div className="col width-100  p-3 mb-4 ">
            {courses.map((course) => (
              <div className="mb-5 p-4 border rounded shadow-sm  g-4" key={course.id}>
                <Coursecard
                  title={course.title}
                  price={course.price}
                  id={course.id}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
