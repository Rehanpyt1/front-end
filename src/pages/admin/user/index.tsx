import DashboardLayout from "@/components/layouts/DashboardLayout";
import User from "@/components/views/Admin/User";

const UserAdminPage = () => {
  return (
    <DashboardLayout
      title="Detail User"
      description="Daftar semua user"
      type="admin"
    >
      <User />
    </DashboardLayout>
  );
};

export default UserAdminPage;
