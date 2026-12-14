import { useCallback, useEffect, useState } from "react";
import { productApi } from "../api/services";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await productApi.list();
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  // Backend doesn't return the saved document on create/update, so we reload after each write.
  const create = async (data) => { await productApi.create(data); await load(); };
  const update = async (id, data) => { await productApi.update(id, data); await load(); };
  const remove = async (id) => { await productApi.remove(id); await load(); };

  return { products, loading, error, reload: load, create, update, remove };
}
