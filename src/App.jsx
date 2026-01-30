import Profile1 from "./Profile1";
import react from "./assets/react.svg"

function App() {
  const studentData = {
    name: "Martin Otieno",
    course: "Bachelor of Science in Information Technology",
    year: "3rd Year",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgL5G58RA18xq5Qv0v_l4H8KXFxqxxntAn6g&s"
  };

  return (
    <div>
      <img src={react} alt="loading image"/>      <h1>Student Profile</h1>
      <Profile1 student={studentData} />
    </div>
  );
}

export default App;
