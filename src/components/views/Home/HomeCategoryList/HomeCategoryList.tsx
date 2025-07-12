import { ICategory } from "@/types/Category";
import { Card, CardBody, CardHeader, Skeleton } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

interface PropTypes {
  categories: ICategory[];
  isLoading: boolean;
}

const HomeCategoryList = (props: PropTypes) => {
  const { categories, isLoading } = props;
  return (
    <Card className="mx-6 mb-8 p-8 lg:mx-0">
      <CardHeader className="p-0">
        <h1 className="text-2xl font-bold text-danger">
          Kategori kursus dan workshop
        </h1>
      </CardHeader>
      <CardBody className="mt-4 p-0">
        {/* Mengubah grid menjadi flexbox agar lebih mudah diatur rata tengah */}
        <div className="flex flex-wrap justify-center gap-4">
          {!isLoading
            ? categories?.map((category) => (
                <Link
                  href={`/event?category=${category._id}`}
                  key={`category-${category._id}`}
                  className="flex aspect-square w-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-4" // Menambahkan w-32 untuk lebar tetap
                >
                  <Image
                    src={`${category.icon}`}
                    alt={`${category.name}`}
                    width={100}
                    height={100}
                    className="1/2"
                  />
                  <p className="text-md text-center font-bold">
                    {category.name}
                  </p>{" "}
                  {/* Menambahkan text-center */}
                </Link>
              ))
            : Array.from({ length: 8 }).map((_, i) => (
                <Skeleton
                  key={`list-category-skeleton-${i}`}
                  className="aspect-square w-32 rounded-xl" // Menambahkan w-32 agar ukuran skeleton sama
                />
              ))}
        </div>
      </CardBody>
    </Card>
  );
};

export default HomeCategoryList;
