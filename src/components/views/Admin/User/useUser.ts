// src/User/useUser.ts
import useChangeUrl from "@/hooks/useChangeUrl";
import userServices from "@/services/user.service";
import { useQuery } from "@tanstack/react-query"; // Import useQuery
import { useRouter } from "next/router"; // Import useRouter
// Removed: useState, useMemo - useQuery handles these internally

const useUser = () => {
  const router = useRouter(); // Initialize useRouter
  const { currentLimit, currentPage, currentSearch } = useChangeUrl();

  // No longer needed if delete/post are not allowed
  // const [selectedId, setSelectedId] = useState<string | null>(null);

  const getUsersData = async () => {
    // Construct params string exactly as in useTransaction
    let params = `limit=${currentLimit}&page=${currentPage}&search=${currentSearch}`;
    const res = await userServices.getUsers(params);
    const { data } = res; // Assuming the structure is { data: { users: [], pagination: {} } }
    return data;
  };

  const {
    data: dataUsers, // Renamed to dataUsers for consistency with dataTransactions
    isLoading: isLoadingUsers, // Renamed for consistency
    isRefetching: isRefetchingUsers, // Renamed for consistency
    refetch: refetchUsers, // Renamed for consistency
  } = useQuery({
    queryKey: ["AdminUserList", currentPage, currentLimit, currentSearch], // Unique query key for user data
    queryFn: () => getUsersData(),
    // Only enable the query when router is ready and essential params are available
    enabled: router.isReady && !!currentPage && !!currentLimit,
  });

  return {
    dataUsers,
    isLoadingUsers,
    isRefetchingUsers,
    refetchUsers,
    // Removed: selectedId, setSelectedId as per your requirement of GET only
  };
};

export default useUser;
