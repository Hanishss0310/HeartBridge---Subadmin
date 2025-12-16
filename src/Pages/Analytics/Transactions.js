import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Example Data (Date-wise Transaction Count)
const data = [
  { date: "2025-04-01", users: 50 },
  { date: "2025-04-02", users: 65 },
  { date: "2025-04-03", users: 40 },
  { date: "2025-04-04", users: 80 },
  { date: "2025-04-05", users: 90 },
  { date: "2025-04-06", users: 75 },
  { date: "2025-04-07", users: 110 },
  { date: "2025-04-08", users: 95 },
  { date: "2025-04-09", users: 120 },
  { date: "2025-04-10", users: 85 },
];

const DailyTransactionChart = () => {
  return (

    <div className="-mt-[15rem]">
          <Box sx={{ p: { xs: 2, md: 6 }, minHeight: "100vh" }}>
      <Card
        sx={{
          p: 4,
          borderRadius: 5,
          boxShadow: 10,
          background: "linear-gradient(135deg, #ffffff, #e0f2f1)",
          maxWidth: "1600px",
          mx: "auto",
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
            Daily User Transactions - April 2025
          </Typography>

          <Box sx={{ width: "100%", height: { xs: 250, md: 320 } }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 20, right: 40, left: 20, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#1976d2"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>

        </CardContent>
      </Card>
    </Box>
    </div>
  
  );
};

export default DailyTransactionChart;
