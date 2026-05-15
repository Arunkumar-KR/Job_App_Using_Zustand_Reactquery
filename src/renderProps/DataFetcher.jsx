import { useQuery } from "@tanstack/react-query";

const DataFetcher = ({ queryKey, queryFn, children }) => {

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKey,
    queryFn: queryFn,
  });

  // ✅ Pass everything to children (Render Props)
  return children({
    data,
    isLoading,
    isError,
    refetch
  });
};

export default DataFetcher;