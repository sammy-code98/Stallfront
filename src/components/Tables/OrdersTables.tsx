import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Checkbox,
  Chip,
  Image,
} from "@heroui/react";
import noOrderImg from "@/assets/dashboard/no-order.png";
import { BsArrowDown } from "react-icons/bs";
import ReactCountryFlag from "react-country-flag";
import { mockOrders } from "@/components/data/dashboard";

export default function DesktopOrdersTable() {
  return (
    <div
      className={`${
        mockOrders.length && "space-y-5"
      } rounded-2xl border border-brand-border overflow-hidden p-4`}
    >
      <p className="text-lg font-medium">Orders</p>

      <div className="overflow-x-auto">
        <Table
          aria-label="Orders table"
          removeWrapper
          classNames={{
            th: `${
              mockOrders.length
                ? "bg-white border-t border-b text-sm font-medium text-brand-black py-4"
                : "hidden"
            }`,
            td: "text-sm text-brand-black py-4 border-b border-brand-border",
          }}
        >
          <TableHeader>
            <TableColumn>
              <Checkbox aria-label="Select all" />
            </TableColumn>
            <TableColumn>Customer</TableColumn>
            <TableColumn>Order No</TableColumn>
            <TableColumn>Date</TableColumn>
            <TableColumn>
              <div className="flex items-center gap-1">
                Status
                <BsArrowDown className="w-4 h-4" />
              </div>
            </TableColumn>
            <TableColumn>Location</TableColumn>
            <TableColumn>Total</TableColumn>
          </TableHeader>

          <TableBody
            emptyContent={
              <div className="h-56 rounded-xl mt-4 flex items-center justify-center bg-brand-white-400 border border-brand-border flex-col">
                <Image src={noOrderImg} alt="no order yet" />
                <p className="font-medium text-lg text-black">No Orders yet</p>
                <p className="text-brand-grey">You have no orders yet</p>
              </div>
            }
          >
            {mockOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <Checkbox aria-label={`Select order ${order.orderNo}`} />
                </TableCell>

                <TableCell>
                  <div>
                    <p className="whitespace-nowrap">{order.customer}</p>
                    <p className="text-xs text-brand-grey/70">
                      {order.items} items
                    </p>
                  </div>
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  {order.orderNo}
                </TableCell>

                <TableCell className="whitespace-nowrap ">
                  {order.date}
                </TableCell>

                <TableCell>
                  <Chip
                    size="sm"
                    variant="flat"
                    color={
                      order.status === "Completed"
                        ? "success"
                        : order.status === "Ongoing"
                          ? "warning"
                          : "danger"
                    }
                  >
                    {order.status}
                  </Chip>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2 whitespace-nowrap ">
                    <ReactCountryFlag
                      countryCode={order.location.code}
                      svg
                      style={{
                        width: "1.5em",
                        height: "1.5em",
                        borderRadius: "100%",
                      }}
                    />
                    <span>{order.location.country}</span>
                  </div>
                </TableCell>

                <TableCell className="text-right">
                  ₦{order.total.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
