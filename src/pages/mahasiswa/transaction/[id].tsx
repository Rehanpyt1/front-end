import DashboardLayout from "@/components/layouts/DashboardLayout";
import DetailTransaction from "@/components/views/Mahasiswa/DetailTransaction";

const DetailTransactionMahasiswaPage = () => {
  return (
    <DashboardLayout
      title="Bukti Pembayaran"
      description="Informasi Bukti Pembayaran Mahasiswa"
      type="mahasiswa"
    >
      <DetailTransaction />
    </DashboardLayout>
  );
};

export default DetailTransactionMahasiswaPage;
