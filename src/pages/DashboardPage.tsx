import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  LinearProgress,
  alpha,
} from '@mui/material';
import Chart from 'react-apexcharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import DescriptionIcon from '@mui/icons-material/Description';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// 統計カードコンポーネント
interface StatCardProps {
  title: string;
  value: number;
  trend: number;
  icon: React.ReactNode;
  color: 'primary' | 'warning' | 'info' | 'success';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, icon, color }) => {
  const isPositive = trend >= 0;

  const colorMap = {
    primary: { main: '#00A76F', light: '#C8FAD6', gradient: 'linear-gradient(135deg, #00A76F 0%, #007867 100%)' },
    warning: { main: '#FFAB00', light: '#FFF5CC', gradient: 'linear-gradient(135deg, #FFAB00 0%, #B76E00 100%)' },
    info: { main: '#00B8D9', light: '#CAFDF5', gradient: 'linear-gradient(135deg, #00B8D9 0%, #006C9C 100%)' },
    success: { main: '#22C55E', light: '#D3FCD2', gradient: 'linear-gradient(135deg, #22C55E 0%, #118D57 100%)' },
  };

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
              {value.toLocaleString()}
            </Typography>
            <Stack direction="row" alignItems="center" spacing={0.5}>
              {isPositive ? (
                <TrendingUpIcon sx={{ fontSize: 18, color: 'success.main' }} />
              ) : (
                <TrendingDownIcon sx={{ fontSize: 18, color: 'error.main' }} />
              )}
              <Typography
                variant="subtitle2"
                sx={{ color: isPositive ? 'success.main' : 'error.main' }}
              >
                {isPositive ? '+' : ''}{trend}%
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                先月比
              </Typography>
            </Stack>
          </Box>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 2,
              background: colorMap[color].gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: `0 8px 16px ${alpha(colorMap[color].main, 0.24)}`,
            }}
          >
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

// ダッシュボードページ
const DashboardPage: React.FC = () => {
  // エリアチャートのオプション
  const areaChartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: 'area',
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    colors: ['#00A76F', '#00B8D9'],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    stroke: {
      curve: 'smooth',
      width: 3,
    },
    dataLabels: { enabled: false },
    legend: {
      position: 'top',
      horizontalAlign: 'right',
    },
    xaxis: {
      categories: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        formatter: (value) => `${value}`,
      },
    },
    grid: {
      borderColor: '#F4F6F8',
      strokeDashArray: 3,
    },
    tooltip: {
      x: { show: false },
    },
  };

  const areaChartSeries = [
    { name: '新規', data: [35, 42, 38, 55, 48, 62, 58, 75, 68, 82, 78, 95] },
    { name: '処理済', data: [28, 35, 32, 45, 40, 52, 48, 65, 58, 72, 68, 85] },
  ];

  // ドーナツチャートのオプション
  const donutChartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: 'donut',
    },
    colors: ['#00A76F', '#FFAB00', '#00B8D9', '#8E33FF'],
    labels: ['設計1課', '設計2課', '設計3課', 'その他'],
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
    },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: true,
            total: {
              show: true,
              label: '合計',
              fontSize: '14px',
              fontWeight: 600,
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: 0,
    },
  };

  const donutChartSeries = [45, 30, 20, 15];

  // 最近の設通データ
  const recentSettsu = [
    { no: 'ST-2024-001', title: '新規設計依頼', status: '配信済', date: '2024/01/15' },
    { no: 'ST-2024-002', title: '図面変更通知', status: '未受付', date: '2024/01/16' },
    { no: 'ST-2024-003', title: '寸法変更依頼', status: '作成中', date: '2024/01/17' },
    { no: 'ST-2024-004', title: '仕様変更について', status: '再送済', date: '2024/01/18' },
    { no: 'ST-2024-005', title: '表面処理変更', status: '配信済', date: '2024/01/19' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case '配信済': return 'success';
      case '未受付': return 'warning';
      case '作成中': return 'info';
      case '再送済': return 'secondary';
      default: return 'default';
    }
  };

  // 進捗データ
  const progressData = [
    { label: '設計1課', value: 85, color: '#00A76F' },
    { label: '設計2課', value: 72, color: '#00B8D9' },
    { label: '設計3課', value: 68, color: '#FFAB00' },
    { label: '品質管理課', value: 90, color: '#8E33FF' },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        ダッシュボード
      </Typography>

      {/* 統計カード */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="総設通件数"
            value={1284}
            trend={12.5}
            icon={<DescriptionIcon sx={{ fontSize: 28 }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="未受付"
            value={42}
            trend={-8.3}
            icon={<PendingActionsIcon sx={{ fontSize: 28 }} />}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="配信済"
            value={856}
            trend={15.2}
            icon={<SendIcon sx={{ fontSize: 28 }} />}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="処理完了"
            value={386}
            trend={22.1}
            icon={<CheckCircleIcon sx={{ fontSize: 28 }} />}
            color="success"
          />
        </Grid>
      </Grid>

      {/* チャートエリア */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                月別設通件数推移
              </Typography>
              <Chart
                options={areaChartOptions}
                series={areaChartSeries}
                type="area"
                height={364}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                部門別分布
              </Typography>
              <Chart
                options={donutChartOptions}
                series={donutChartSeries}
                type="donut"
                height={300}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 下部エリア */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                最近の設通
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>設通No.</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>件名</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>ステータス</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>日付</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentSettsu.map((row) => (
                      <TableRow key={row.no} hover>
                        <TableCell>
                          <Typography
                            variant="subtitle2"
                            sx={{ color: 'primary.main', cursor: 'pointer' }}
                          >
                            {row.no}
                          </Typography>
                        </TableCell>
                        <TableCell>{row.title}</TableCell>
                        <TableCell>
                          <Chip
                            label={row.status}
                            size="small"
                            color={getStatusColor(row.status) as any}
                            sx={{ fontWeight: 500 }}
                          />
                        </TableCell>
                        <TableCell sx={{ color: 'text.secondary' }}>{row.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                部門別処理進捗
              </Typography>
              <Stack spacing={3}>
                {progressData.map((item) => (
                  <Box key={item.label}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">{item.label}</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {item.value}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={item.value}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: (theme) => alpha(item.color, 0.16),
                        '& .MuiLinearProgress-bar': {
                          bgcolor: item.color,
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
