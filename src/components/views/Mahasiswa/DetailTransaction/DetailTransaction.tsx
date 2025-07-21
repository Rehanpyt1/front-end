import { Button, Card, CardBody, Chip, Skeleton } from "@heroui/react";
import useDetailTransaction from "./useDetailTransaction";
import { convertIDR } from "@/utils/currency";
// import { QRCodeSVG } from "qrcode.react"; // TIDAK DIGUNAKAN LAGI UNTUK QR CODE DINAMIS
import { convertTime } from "@/utils/date";
import Link from "next/link";
import Script from "next/script";
import environment from "@/config/environment";
import Image from "next/image"; // Import komponen Image dari Next.js

const DetailTransaction = () => {
  const { dataTransaction, dataEvent, dataTicket } = useDetailTransaction();

  // Tautan WhatsApp komunitas Anda (HARDCODED)
  const whatsappCommunityLink =
    "https://chat.whatsapp.com/IvBufSZfBas7Lh2HZ9elZC";
  const whatsappQrPath = "/images/QRcode/qr-code.png"; // Path ke gambar QR WhatsApp komunitas Anda

  return (
    <Card className="px-5 py-4">
      <Script
        src={environment.MIDTRANS_SNAP_URL}
        data-client-key={environment.MIDTRANS_CLIENT_KEY}
        strategy="lazyOnload"
      />
      <CardBody className="gap-8">
        <div className="flex flex-col gap-2">
          <h4 className="font-bold">Transaction:</h4>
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
          </div>
        </div>
        {dataTransaction?.status === "completed" && (
          <div className="flex flex-col gap-2">
            {/* Heading tetap mengacu pada QR untuk bergabung grup WhatsApp */}
            <h4 className="font-bold">Scan QR untuk bergabung grup WhatsApp</h4>

            <div className="mt-2 flex flex-col gap-4">
              {dataTransaction?.vouchers.map(
                (voucher: { voucherId: string }) => (
                  <Card
                    shadow="sm"
                    className="p-4 pt-6 lg:p-2"
                    key={`voucher-${voucher.voucherId}`}
                  >
                    <CardBody className="gap-8 lg:flex-row">
                      {/* BARCODE QR VOUCHER ASLI DIHAPUS, DIGANTI DENGAN QR WHATSAPP */}
                      <div className="mx-auto mb-4 flex w-2/3 items-center justify-center lg:m-0 lg:w-1/5">
                        <Image
                          src={whatsappQrPath} // Path ke gambar QR WhatsApp komunitas Anda
                          alt="WhatsApp Community QR Code"
                          width={150} // Sesuaikan ukuran
                          height={150} // Sesuaikan ukuran
                          quality={100}
                        />
                      </div>
                      <div className="space-y-2">
                        <h2 className="text-2xl font-bold text-danger">
                          {dataEvent?.name}
                        </h2>
                        <div className="font-bold">
                          <p className="text-foreground-500">Date</p>
                          <p className="text-danger">
                            {`${convertTime(dataEvent?.startDate)} - ${convertTime(dataEvent?.endDate)}`}
                          </p>
                        </div>
                        <div className="font-bold">
                          <p className="text-foreground-500">Location</p>
                          <p className="text-danger">
                            {dataEvent?.isOnline ? "Online" : "Offline"}
                          </p>
                        </div>
                        {/* Tampilkan Alamat jika Offline */}
                        {!dataEvent?.isOnline &&
                          dataEvent?.location?.address && (
                            <div className="font-bold">
                              <p className="text-foreground-500">Address</p>
                              <p className="text-danger">
                                {dataEvent.location.address}
                              </p>
                            </div>
                          )}
                        {/* Tombol "Join Now" untuk online ATAU offline (mengarah ke WA link) */}
                        {/* Kondisi untuk menampilkan tombol Join Now */}
                        {(dataEvent?.isOnline &&
                          dataEvent?.location?.address) ||
                        (!dataEvent?.isOnline && whatsappCommunityLink) ? (
                          <Button
                            as={Link}
                            // Jika online, gunakan alamat event. Jika offline, gunakan link WA komunitas.
                            href={
                              dataEvent?.isOnline
                                ? `${dataEvent?.location?.address}`
                                : whatsappCommunityLink
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="bordered"
                            color="danger"
                            className="w-fit"
                          >
                            Join Now
                          </Button>
                        ) : null}
                      </div>
                    </CardBody>
                  </Card>
                ),
              )}
            </div>
          </div>
        )}
        {dataTransaction?.status === "pending" && (
          <Button
            color="danger"
            className="w-fit"
            onPress={() =>
              (window as any).snap.pay(dataTransaction?.payment?.token)
            }
          >
            Pay Now
          </Button>
        )}
      </CardBody>
    </Card>
  );
};

export default DetailTransaction;
