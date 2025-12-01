import { useParams } from "react-router-dom";
import usFetch from "../hooks/useFetch";

function Users() {
  const { usersId } = useParams();
  const { data, loading, error } = usFetch(usersId);

  if (loading) return <h2>Yuklanmoqda...</h2>;
  if (error) return <h2>Xatolik: {error}</h2>;
  if (!data) return <h2>Foydalanuvchi topilmadi</h2>;
    
  return (
    <div className="flex flex-col items-center gap-3 pt-4">
      <h1>
        {data?.name} ({data?.username})
      </h1>
      <p>
        <strong>Email:</strong> {data?.email}
      </p>
      <p>
        <strong>Telefon:</strong> {data?.phone}
      </p>
      <p>
        <strong>Website:</strong> {data?.website}
      </p>
      <p>
        <strong>Manzil:</strong> {data?.address?.street}, {data?.address?.city}
      </p>
      <p>
        <strong>Company:</strong> {data?.company?.name}
      </p>
    </div>
  );
}

export default Users;
