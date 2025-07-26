import { Button, Card, CardBody, Chip, Skeleton } from "@heroui/react";
import useDetailTransaction from "./useDetailTransaction";
import { convertIDR } from "@/utils/currency";
import { QRCodeSVG } from "qrcode.react";
import { convertTime } from "@/utils/date";
import Link from "next/link";
import Script from "next/script";
import environment from "@/config/environment";

const DetailTransaction = () => {
  const { dataTransaction, dataEvent, dataTicket } = useDetailTransaction();
  return (
    <Card className="px-5 py-4">
      <CardBody className="gap-8">
        <div className="flex flex-col gap-2">
          <h4 className="font-bold">Transaction ID:</h4>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div>
              <p className="text-sm font-semibold">Transaction ID:</p>
              <Skeleton
                isLoaded={!!dataTransaction?.orderId}
                className="h-4 rounded-md"
              >
                <p className="text-sm">{dataTransaction?.orderId}</p>
              </Skeleton>
            </div>
            <div>
              <p className="text-sm font-semibold">Course:</p>
              <Skeleton
                isLoaded={!!dataTicket?.name}
                className="h-4 rounded-md"
              >
                <p className="text-sm">{`${dataTicket?.name} (${convertIDR(dataTicket?.price)}) x ${dataTransaction?.quantity}`}</p>
              </Skeleton>
            </div>
            <div>
              <p className="text-sm font-semibold">Total:</p>
              <Skeleton
                isLoaded={!!dataTransaction?.total}
                className="h-4 rounded-md"
              >
                <p className="text-sm">{convertIDR(dataTransaction?.total)}</p>
              </Skeleton>
            </div>
            <div>
              <p className="text-sm font-semibold">Status:</p>
              <Skeleton
                isLoaded={!!dataTransaction?.status}
                className="h-4 rounded-md"
              >
                <Chip
                  className="capitalize"
                  color={
                    dataTransaction?.status === "completed"
                      ? "success"
                      : "warning"
                  }
                  variant="flat"
                  size="sm"
                >
                  {dataTransaction?.status}
                </Chip>
              </Skeleton>
            </div>

            <div>
              <p className="text-sm font-semibold">Id Pengguna:</p>
              <Skeleton
                isLoaded={!!dataTransaction?.createdBy}
                className="h-4 rounded-md"
              >
                <p className="text-sm">{dataTransaction?.createdBy}</p>
              </Skeleton>
            </div>
          </div>
        </div>
        {dataTransaction?.status === "completed" && (
          <div className="flex flex-col gap-2">
            <h4 className="font-bold">Course:</h4>
            <div className="mt-2 flex flex-col gap-4">
              {dataTransaction?.vouchers.map(
                (voucher: { voucherId: string }) => (
                  <Card
                    shadow="sm"
                    className="p-4 pt-6 lg:p-2"
                    key={`voucher-${voucher.voucherId}`}
                  >
                    <CardBody className="gap-8 lg:flex-row">
                      <div className="mx-auto mb-4 w-2/3 lg:m-0 lg:w-1/5">
                        <QRCodeSVG
                          value={voucher.voucherId}
                          className="!h-full !w-full"
                        />
                      </div>
                      <div className="space-y-2">
                        <h2 className="text-2xl font-bold text-danger">
                          {dataEvent?.name}
                        </h2>

                        <div className="mb-4">
                          <p className="font-bold text-foreground-500">
                            Waktu Pelaksanaan
                          </p>
                          <p className="font-bold text-danger">
                            {convertTime(dataEvent?.endDate)}
                          </p>

                          <p className="mt-2 font-bold text-foreground-500">
                            Address
                          </p>
                          <p className="font-bold text-danger">
                            {dataEvent?.location?.address}
                          </p>
                        </div>

                        <div className="mb-4">
                          <p className="font-bold text-foreground-500">
                            Location
                          </p>
                          <p className="font-bold text-danger">
                            {dataEvent?.isOnline ? "Online" : "Offline"}
                          </p>
                        </div>
                        {dataEvent?.isOnline && (
                          <Button
                            as={Link}
                            href={`${dataEvent?.location?.address}`}
                            variant="bordered"
                            color="danger"
                            className="w-fit"
                          >
                            Join Now
                          </Button>
                        )}
                      </div>
                    </CardBody>
                  </Card>
                ),
              )}
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default DetailTransaction;
