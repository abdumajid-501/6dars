import { useEffect, useState } from "react";
import { BASE_URL } from "../api/url";

function usFetch(id) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const response = await fetch(id ? BASE_URL + "/" + id : BASE_URL);

      if (!response.ok) {
        throw new Error("Xatolik bor:" + response.status);
      }

      const result = await response.json();
      setData(result);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  return { loading, error, data };
}

export default usFetch;
