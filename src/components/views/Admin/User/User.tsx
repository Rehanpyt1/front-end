// src/components/views/Admin/User/User.tsx

import React, { Key, useCallback, useEffect } from "react";
import DataTable from "@/components/ui/DataTable";
import { useRouter } from "next/router";
import useChangeUrl from "@/hooks/useChangeUrl"; // <-- Keep this import!
import { COLUMN_LISTS_USER } from "./User.constants";
import useUser from "./useUser";
import { Chip } from "@heroui/react";

const User = () => {
  const { push, isReady, query } = useRouter();

  // ***** THIS IS THE CRITICAL CHANGE *****
  // Destructure currentSearch directly from useChangeUrl()
  const { setUrl, currentSearch } = useChangeUrl();

  const {
    dataUsers,
    isLoadingUsers,
    isRefetchingUsers,
    // REMOVE 'currentSearch' from this destructuring because useUser() doesn't return it anymore.
    // If you had it here, it MUST be removed.
  } = useUser();

  useEffect(() => {
    if (isReady) {
      setUrl();
    }
  }, [isReady, setUrl]);

  const renderCell = useCallback(
    (user: Record<string, any>, columnKey: Key) => {
      const cellValue = user[columnKey as keyof typeof user];

      switch (columnKey) {
        case "fullName":
          return <p>{user.fullName}</p>;
        case "email":
          return <p>{user.email}</p>;
        case "npm":
          return <p>{user.npm}</p>;
        case "role":
          return (
            <Chip
              color={cellValue === "admin" ? "danger" : "primary"}
              size="sm"
              variant="flat"
            >
              {cellValue as React.ReactNode}
            </Chip>
          );
        default:
          return cellValue as React.ReactNode;
      }
    },
    [],
  );

  return (
    <section>
      {Object.keys(query).length > 0 && (
        <DataTable
          columns={COLUMN_LISTS_USER}
          data={dataUsers?.data || []}
          emptyContent={
            // Use the currentSearch obtained directly from useChangeUrl()
            currentSearch
              ? "No users found with that search term."
              : "No users to display."
          }
          isLoading={isLoadingUsers || isRefetchingUsers}
          renderCell={renderCell}
          totalPages={dataUsers?.pagination.totalPages}
          showSearch={true}
          showLimit={true}
        />
      )}
    </section>
  );
};

export default User;
