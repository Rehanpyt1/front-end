import DashboardLayout from "@/components/layouts/DashboardLayout";
import Event from "@/components/views/Admin/Event";

const AdminEventPage = () => {
  return (
    <DashboardLayout
      title="Detail Course"
      description="Menambahakan Informasi Detail Keterangan Kursus Dan Workshop."
      type="admin"
    >
      <Event />
    </DashboardLayout>
  );
};

export default AdminEventPage;
