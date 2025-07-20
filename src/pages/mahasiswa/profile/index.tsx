import DashboardLayout from "@/components/layouts/DashboardLayout";
import Profile from "@/components/views/Mahasiswa/Profile";

const ProfileMahasiswaPage = () => {
  return (
    <DashboardLayout
      title="Profile"
      description="Kelola profil dan keamanan data Anda"
      type="mahasiswa"
    >
      <Profile />
    </DashboardLayout>
  );
};

export default ProfileMahasiswaPage;
