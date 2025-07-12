import DashboardLayout from "@/components/layouts/DashboardLayout";
import Transaction from "@/components/views/Member/Transaction";

const TransactionMemberPage = () => {
  return (
    <DashboardLayout
      title="Detail Transaksi"
      description="Daftar semua transaksi"
      type="member"
    >
      <Transaction />
    </DashboardLayout>
  );
};

export default TransactionMemberPage;
