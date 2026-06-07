import useFetch from "../hooks/useFetch";

function Profile() {
  const {
    data: users,
    loading,
  } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <h1>Travelers</h1>

      {users
        .slice(0, 5)
        .map((user) => (
          <div
            key={user.id}
            className="card"
          >
            <h3>
              {user.name}
            </h3>

            <p>
              {user.email}
            </p>
          </div>
        ))}
    </div>
  );
}

export default Profile;