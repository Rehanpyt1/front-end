import DashboardLayout from "@/components/layouts/DashboardLayout";
import Transaction from "@/components/views/Mahasiswa/Transaction";

const TransactionMahasiswaPage = () => {
  return (
    <DashboardLayout
      title="Detail Transaksi"
      description="klik tombol actions untuk melihat bukti Pendaftaran"
      type="mahasiswa"
    >
      <Transaction />
    </DashboardLayout>
  );
};

export default TransactionMahasiswaPage;
