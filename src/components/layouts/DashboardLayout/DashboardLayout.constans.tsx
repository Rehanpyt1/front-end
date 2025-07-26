import {
  CiBookmark,
  CiShoppingTag,
  CiUser,
  CiViewList,
  CiWallet,
} from "react-icons/ci";

const SIDEBAR_ADMIN = [
  {
    key: "category",
    label: "Category",
    href: "/admin/category",
    icon: <CiShoppingTag />,
  },
  {
    key: "event",
    label: "Detail Course",
    href: "/admin/event",
    icon: <CiViewList />,
  },

  {
    key: "banner",
    label: "Banner",
    href: "/admin/banner",
    icon: <CiBookmark />,
  },
  {
    key: "user",
    label: "User",
    href: "/admin/user",
    icon: <CiUser />,
  },

  {
    key: "transaction",
    label: "Transaction",
    href: "/admin/transaction",
    icon: <CiWallet />,
  },
];

const SIDEBAR_MAHASISWA = [
  {
    key: "transaction",
    label: "Detail Transaksi",
    href: "/mahasiswa/transaction",
    icon: <CiWallet />,
  },
  {
    key: "profile",
    label: "Edit Profile",
    href: "/mahasiswa/profile",
    icon: <CiUser />,
  },
];

export { SIDEBAR_ADMIN, SIDEBAR_MAHASISWA };
