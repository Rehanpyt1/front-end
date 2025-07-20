import DashboardLayout from "@/components/layouts/DashboardLayout";
import DetailTransaction from "@/components/views/Mahasiswa/DetailTransaction";

const DetailTransactionMahasiswaPage = () => {
  return (
    <DashboardLayout
      title="Detail Transaksi"
      description="Informasi untuk transaksi khusus"
      type="mahasiswa"
    >
      <DetailTransaction />
    </DashboardLayout>
  );
};

export default DetailTransactionMahasiswaPage;
