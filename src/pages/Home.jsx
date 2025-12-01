import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch"; // <-- TO‘G‘RI IMPORT
import { PulseLoader } from "react-spinners";

function Home() {
  const { data, loading } = useFetch(); // <-- TO‘G‘RI CHAQRILDI

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <PulseLoader color="#5ca5a5" loading={true} size={15} />
      </div>
    );
  }

  return (
    <>
      <div className="container">
        <ul className="flex flex-col gap-4">
          {data &&
            data.map((users) => {
              return (
                <li key={users.id}>
                  <Link
                    className="flex shadow-lg rounded-xl py-4 px-4"
                    to={`/users/${users.id}`}
                  >
                    {users.name}
                  </Link>
                </li>
              );
            })}
        </ul>
      </div>
    </>
  );
}

export default Home;
