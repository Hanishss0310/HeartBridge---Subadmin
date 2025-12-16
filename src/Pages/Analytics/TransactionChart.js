import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", transactions: 240 },
  { month: "Feb", transactions: 360 },
  { month: "Mar", transactions: 500 },
  { month: "Apr", transactions: 300 },
  { month: "May", transactions: 400 },
  { month: "Jun", transactions: 450 },
  { month: "Jul", transactions: 480 },
  { month: "Aug", transactions: 530 },
  { month: "Sep", transactions: 410 },
  { month: "Oct", transactions: 470 },
  { month: "Nov", transactions: 520 },
  { month: "Dec", transactions: 600 },
];

const TransactionChart = () => {
  return (
    <Box sx={{ p: { xs: 2, md: 6 }, minHeight: "100vh" }}>
      <Card
        sx={{
          p: 4,
          borderRadius: 5,
          boxShadow: 10,
          background: "linear-gradient(135deg, #ffffff, #e0f7fa)",
          maxWidth: "1600px", // ✅ much wider
          mx: "auto", // ✅ center horizontally
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            fontWeight="bold"
            textAlign="center"
            color="primary.main"
            mb={5}
          >
            Total Transactions - 12 Months
          </Typography>

          <Box sx={{ width: "100%", height: { xs: 250, md: 320 } }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 50, left: 20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1976d2" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#1976d2" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 14 }} />
                <YAxis tick={{ fontSize: 14 }} />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="transactions"
                  stroke="#1976d2"
                  fillOpacity={1}
                  fill="url(#colorTransactions)"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>

        </CardContent>
      </Card>
    </Box>
  );
};

export default TransactionChart;
