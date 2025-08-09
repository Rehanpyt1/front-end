import { Button, Card, CardBody, Chip, Skeleton, Divider } from "@heroui/react";
import useDetailTransaction from "./useDetailTransaction";
import { convertIDR } from "@/utils/currency";
import { convertTime } from "@/utils/date";
import Link from "next/link";
import Script from "next/script";
import environment from "@/config/environment";

const DetailTransaction = () => {
  const { dataTransaction, dataEvent, dataTicket } = useDetailTransaction();
  return (
    <div className="w-full space-y-6">
      {/* Transaction Info Card */}
      <Card className="border-0 shadow-lg">
        <CardBody className="p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-800">
            Transaction ID:
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-600">
                Transaction ID:
              </p>
              <Skeleton
                isLoaded={!!dataTransaction?.orderId}
                className="h-5 rounded-md"
              >
                <p className="rounded-md bg-gray-100 px-3 py-2 font-mono text-sm">
                  {dataTransaction?.orderId}
                </p>
              </Skeleton>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-600">Course:</p>
              <Skeleton
                isLoaded={!!dataTicket?.name}
                className="h-5 rounded-md"
              >
                <p className="text-sm font-medium">{`${dataTicket?.name} (${convertIDR(dataTicket?.price)}) x ${dataTransaction?.quantity}`}</p>
              </Skeleton>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-600">Total:</p>
              <Skeleton
                isLoaded={!!dataTransaction?.total}
                className="h-5 rounded-md"
              >
                <p className="text-lg font-bold text-green-600">
                  {convertIDR(dataTransaction?.total)}
                </p>
              </Skeleton>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-600">Status:</p>
              <Skeleton
                isLoaded={!!dataTransaction?.status}
                className="h-6 w-fit rounded-md"
              >
                <Chip
                  className="font-medium capitalize"
                  color={
                    dataTransaction?.status === "completed"
                      ? "success"
                      : "warning"
                  }
                  variant="flat"
                  size="md"
                >
                  {dataTransaction?.status}
                </Chip>
              </Skeleton>
            </div>
          </div>
        </CardBody>
      </Card>
      {/* Course Details Card */}
      {dataTransaction?.status === "completed" && (
        <Card className="border-0 shadow-lg">
          <CardBody className="p-6">
            <h2 className="mb-4 text-lg font-bold text-gray-800">Course:</h2>
            <div className="space-y-4">
              {dataTransaction?.vouchers.map(
                (voucher: { voucherId: string }) => (
                  <Card
                    shadow="sm"
                    className="border border-gray-200 bg-white"
                    key={`voucher-${voucher.voucherId}`}
                  >
                    <CardBody className="p-6">
                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-red-600">
                          {dataEvent?.name}
                        </h3>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm font-semibold text-gray-600">
                                Waktu Pelaksanaan
                              </p>
                              <p className="text-lg font-bold text-red-600">
                                {convertTime(dataEvent?.endDate)}
                              </p>
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-gray-600">
                                Address
                              </p>
                              <p className="font-bold text-red-600">
                                {dataEvent?.location?.address}
                              </p>
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-gray-600">
                                Location
                              </p>
                              <Chip
                                color={
                                  dataEvent?.isOnline ? "primary" : "secondary"
                                }
                                variant="flat"
                                size="md"
                                className="font-bold"
                              >
                                {dataEvent?.isOnline ? "Online" : "Offline"}
                              </Chip>
                            </div>
                          </div>

                          <div className="space-y-3">
                            {dataEvent?.isOnline && (
                              <Button
                                as={Link}
                                href={`${dataEvent?.location?.address}`}
                                color="danger"
                                variant="solid"
                                size="md"
                                className="font-semibold"
                              >
                                Join Now
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                ),
              )}
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
};

export default DetailTransaction;
