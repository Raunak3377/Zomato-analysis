import { useEffect, useState } from 'react';
import { subscribeCollection } from '../lib/firestore';
import { useAuth } from './useAuth';

export function useUserCollection(collectionName) {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeCollection(user.uid, collectionName, (items) => {
      setRows(items);
      setLoading(false);
    });
    return unsubscribe;
  }, [collectionName, user]);

  return { rows, loading };
}
