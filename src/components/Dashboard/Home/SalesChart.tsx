import { Select, SelectItem } from "@heroui/react";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface SalesData {
  date: string;
  sales: number;
}

const data: SalesData[] = [
  { date: "Feb 01", sales: 300 },
  { date: "03", sales: 150 },
  { date: "05", sales: 250 },
  { date: "07", sales: 200 },
  { date: "09", sales: 350 },
  { date: "11", sales: 280 },
  { date: "13", sales: 300 },
  { date: "15", sales: 320 },
  { date: "17", sales: 600 },
  { date: "19", sales: 450 },
  { date: "21", sales: 950 },
  { date: "23", sales: 650 },
  { date: "25", sales: 450 },
  { date: "27", sales: 650 },
  { date: "29", sales: 700 },
  { date: "01", sales: 720 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    dataKey: string;
  }>;
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg">
        <p className="text-gray-600 text-sm">{`Date: ${label}`}</p>
        <p className="text-gray-900 font-semibold">
          {`Sales: ₦${payload[0].value?.toLocaleString()}`}
        </p>
      </div>
    );
  }
  return null;
};

export default function SalesChart() {
  return (
    <div className="bg-white rounded-2xl border border-brand-border p-4 py-6 md:p-6 max-w-4xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <p className="text-lg font-medium">Total Sales</p>
          <div className="w-5 h-5 rounded-full border-2 border-brand-black/20 flex items-center justify-center">
            <span className="text-brand-black/20 text-xs">?</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-black"></div>
            <span className="text-brand-black/70 text-sm">Sales</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full border-2 border-brand-border"></div>
            <span className="text-brand-black/40 text-sm">Profit</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:justify-between mb-4 md:mb-2">
        <div className="flex flex-col lg:flex-row items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold text-gray-900">
            ₦4,320,780 <span className="text-xl text-brand-grey">.34</span>
          </span>

          <div className="flex items-center gap-2">
            <span className="text-green-600 text-sm font-medium">
              ↑ +₦1,568.25
            </span>
            <span className="text-brand-grey text-sm">Since Last Month</span>
          </div>
        </div>
        <Select
          aria-label="Time range"
          defaultSelectedKeys={["month"]}
          className="w-[100px]"
          classNames={{
            trigger:
              "bg-white border hover:bg-brand-grey border-brand-border rounded-md text-sm",
            value: "text-gray-700",
            popoverContent: "bg-white",
          }}
        >
          <SelectItem key="week">Week</SelectItem>
          <SelectItem key="month">Month</SelectItem>
          <SelectItem key="year">Year</SelectItem>
        </Select>
      </div>

      <div className="h-80 -ml-3 md:-ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 20, right: 10, left: 0, bottom: 10 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#D9D9D9"
              horizontal={true}
              vertical={false}
            />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              interval={1}
              dy={12}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              tickFormatter={(value: number) => `₦${value}`}
              domain={[0, 1000]}
              ticks={[0, 200, 400, 600, 800, 1000]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#000000"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, fill: "#000000" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
