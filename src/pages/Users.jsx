import { useParams, useNavigate } from "react-router-dom";
import usFetch from "../hooks/useFetch";

function Users() {
  const { usersId } = useParams();
  const navigate = useNavigate();

  const { data, loading, error } = usFetch(usersId);

  if (loading) return <h2>Yuklanmoqda...</h2>;
  if (error) return <h2>Xatolik: {error}</h2>;
  if (!data) return <h2>Foydalanuvchi topilmadi</h2>;

  return (
    <div className="relative flex flex-col items-center gap-4 pt-10 w-full">
      
      <button
        onClick={() => navigate(-1)}
        className="absolute right-7 top-2 px-3 py-1.5
                   border border-gray-500 rounded-lg
                   text-gray-700 hover:bg-gray-200
                   transition select-none"
      >
        ⬅ Ortga
      </button>

      <h1 className="text-xl font-semibold">
        {data?.name} ({data?.username})
      </h1>

      <p><strong>Email:</strong> {data?.email}</p>
      <p><strong>Telefon:</strong> {data?.phone}</p>
      <p><strong>Website:</strong> {data?.website}</p>
      <p>
        <strong>Manzil:</strong> {data?.address?.street}, {data?.address?.city}
      </p>
      <p><strong>Company:</strong> {data?.company?.name}</p>
    </div>
  );
}

export default Users;
