
function Profile1({ student }) {
  return (
    <div>
        <img src="./vite.svg" alt="" />
      <h2>Name: {student.name}</h2>
      <p>Course: {student.course}</p>
      <p>Year of Study: {student.year}</p>
      <img src = {student.img}></img>
    </div>
  );
}

export default Profile1;
