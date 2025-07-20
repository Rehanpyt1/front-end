import DashboardLayout from "@/components/layouts/DashboardLayout";
import Transaction from "@/components/views/Mahasiswa/Transaction";

const TransactionMahasiswaPage = () => {
  return (
    <DashboardLayout
      title="Detail Transaksi"
      description="Daftar semua transaksi"
      type="mahasiswa"
    >
      <Transaction />
    </DashboardLayout>
  );
};

export default TransactionMahasiswaPage;
