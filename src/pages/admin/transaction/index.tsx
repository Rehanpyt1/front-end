import DashboardLayout from "@/components/layouts/DashboardLayout";
import Transaction from "@/components/views/Admin/Transaction";

const TransactionAdminPage = () => {
  return (
    <DashboardLayout
      title="Detail Transaksi"
      description="Daftar semua transaksi"
      type="admin"
    >
      <Transaction />
    </DashboardLayout>
  );
};

export default TransactionAdminPage;
