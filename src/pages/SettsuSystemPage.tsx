import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  RadioGroup,
  FormControlLabel,
  Radio,
  IconButton,
  alpha,
  Divider,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import LastPageIcon from '@mui/icons-material/LastPage';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { executeButtonAction } from '../api';

// テーブルデータ型
interface SettsuData {
  id: number;
  settsuNo: string;
  status: string;
  haichiCode: string;
  urgentMark: string;
  dataFlag: string;
  drawingCount: number;
  attachmentCount: number;
  largeAttachment: number;
  handler: string;
  title: string;
  designDept: string;
  designer: string;
  tel: string;
  currentHandler: string;
  result: string;
  memo: string;
  releaseDate: string;
  receptionDate: string;
  deliveryDate: string;
  resendDate: string;
  processDateTime: string;
  version: string;
}

// サンプルデータ
const sampleData: SettsuData[] = [
  {
    id: 1,
    settsuNo: 'ST-2024-001',
    status: '配信済',
    haichiCode: 'A001',
    urgentMark: '★',
    dataFlag: '有',
    drawingCount: 5,
    attachmentCount: 2,
    largeAttachment: 1,
    handler: '山田太郎',
    title: '新規設計依頼',
    designDept: '設計1課',
    designer: '田中一郎',
    tel: '1234',
    currentHandler: '山田太郎',
    result: '完了',
    memo: '',
    releaseDate: '2024/01/15',
    receptionDate: '2024/01/16',
    deliveryDate: '2024/01/17',
    resendDate: '',
    processDateTime: '2024/01/17 10:30',
    version: 'A',
  },
  {
    id: 2,
    settsuNo: 'ST-2024-002',
    status: '未受付',
    haichiCode: 'B002',
    urgentMark: '',
    dataFlag: '有',
    drawingCount: 3,
    attachmentCount: 1,
    largeAttachment: 0,
    handler: '佐藤花子',
    title: '図面変更通知',
    designDept: '設計2課',
    designer: '鈴木二郎',
    tel: '2345',
    currentHandler: '佐藤花子',
    result: '',
    memo: '要確認',
    releaseDate: '2024/01/18',
    receptionDate: '',
    deliveryDate: '',
    resendDate: '',
    processDateTime: '',
    version: '',
  },
  {
    id: 3,
    settsuNo: 'ST-2024-003',
    status: '作成中',
    haichiCode: 'C003',
    urgentMark: '★★',
    dataFlag: '無',
    drawingCount: 8,
    attachmentCount: 3,
    largeAttachment: 2,
    handler: '伊藤健二',
    title: '寸法変更依頼',
    designDept: '設計1課',
    designer: '渡辺直樹',
    tel: '3456',
    currentHandler: '伊藤健二',
    result: '',
    memo: '確認中',
    releaseDate: '2024/01/22',
    receptionDate: '2024/01/23',
    deliveryDate: '',
    resendDate: '',
    processDateTime: '',
    version: '',
  },
  {
    id: 4,
    settsuNo: 'ST-2024-004',
    status: '再送済',
    haichiCode: 'D004',
    urgentMark: '',
    dataFlag: '有',
    drawingCount: 2,
    attachmentCount: 0,
    largeAttachment: 0,
    handler: '木村浩一',
    title: '仕様変更について',
    designDept: '設計3課',
    designer: '松本誠',
    tel: '4567',
    currentHandler: '加藤雄二',
    result: '差戻し',
    memo: '再確認要',
    releaseDate: '2024/01/25',
    receptionDate: '2024/01/26',
    deliveryDate: '2024/01/27',
    resendDate: '2024/01/28',
    processDateTime: '2024/01/28 14:20',
    version: 'B',
  },
  {
    id: 5,
    settsuNo: 'ST-2024-005',
    status: '配信済',
    haichiCode: 'E005',
    urgentMark: '',
    dataFlag: '有',
    drawingCount: 6,
    attachmentCount: 2,
    largeAttachment: 1,
    handler: '中村誠一',
    title: '表面処理変更',
    designDept: '設計2課',
    designer: '小林由美',
    tel: '5678',
    currentHandler: '中村誠一',
    result: '完了',
    memo: '',
    releaseDate: '2024/02/01',
    receptionDate: '2024/02/02',
    deliveryDate: '2024/02/03',
    resendDate: '',
    processDateTime: '2024/02/03 09:15',
    version: 'A',
  },
];

const SettsuSystemPage: React.FC = () => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [displayTarget, setDisplayTarget] = useState('all');
  const [displayRange, setDisplayRange] = useState('own');
  const [displayCount, setDisplayCount] = useState('50');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');

  // ステータスカラー
  const getStatusColor = (status: string) => {
    switch (status) {
      case '配信済': return 'success';
      case '未受付': return 'warning';
      case '作成中': return 'info';
      case '再送済': return 'secondary';
      default: return 'default';
    }
  };

  // 共通のボタン押下ダイアログ表示
  const showActionDialog = async (result: { message: string }) => {
    setDialogMessage(result.message);
    setDialogOpen(true);
  };

  // ===== 各ボタンの独立イベントハンドラー =====

  // Q&Aボタン
  const handleQA = async () => {
    const result = await executeButtonAction('qa');
    showActionDialog(result);
  };

  // 受付ボタン
  const handleUketsuke = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('uketsuke');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 手配起動ボタン
  const handleHaichiKido = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('haichi_kido');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 2次配伝ボタン
  const handleNijiHaiden = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('niji_haiden');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 作業指示ボタン
  const handleSagyoShiji = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('sagyo_shiji');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 配信ボタン
  const handleHaishin = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('haishin');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 転送ボタン
  const handleTensou = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('tensou');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 再送ボタン
  const handleSaisou = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('saisou');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 同一設通ボタン
  const handleDouitsuSettsu = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('処理対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('douitsu_settsu');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 印刷画面ボタン
  const handleInsatsu = async () => {
    const result = await executeButtonAction('insatsu');
    showActionDialog(result);
  };

  // 増成ボタン
  const handleZousei = async () => {
    const result = await executeButtonAction('zousei');
    showActionDialog(result);
  };

  // 複写ボタン
  const handleFukusha = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('複写対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('fukusha');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 移動ボタン
  const handleIdou = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('移動対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('idou');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // キャンセルボタン
  const handleCancel = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('キャンセル対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('cancel');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 削除ボタン
  const handleSakujo = async () => {
    if (selectedRows.length === 0) {
      setDialogMessage('削除対象を選択してください');
      setDialogOpen(true);
      return;
    }
    const result = await executeButtonAction('sakujo');
    setDialogMessage(`${result.message}\n選択件数: ${selectedRows.length}件`);
    setDialogOpen(true);
  };

  // 表示更新ボタン
  const handleHyoujiKoushin = async () => {
    const result = await executeButtonAction('hyouji_koushin');
    showActionDialog(result);
  };

  // チェッククリアボタン
  const handleCheckClear = async () => {
    setSelectedRows([]);
    const result = await executeButtonAction('check_clear');
    showActionDialog(result);
  };

  // 最初のページボタン
  const handleFirstPage = async () => {
    setDialogMessage('最初のページが押下されました');
    setDialogOpen(true);
  };

  // 前へボタン
  const handlePrevPage = async () => {
    setDialogMessage('前へが押下されました');
    setDialogOpen(true);
  };

  // 後へボタン
  const handleNextPage = async () => {
    setDialogMessage('後へが押下されました');
    setDialogOpen(true);
  };

  // 最後のページボタン
  const handleLastPage = async () => {
    setDialogMessage('最後のページが押下されました');
    setDialogOpen(true);
  };

  // 設通No.クリック
  const handleSettsuNoClick = (settsuNo: string) => {
    setDialogMessage(`設通No.「${settsuNo}」がクリックされました`);
    setDialogOpen(true);
  };

  // 行選択
  const handleRowSelect = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  // 全選択
  const handleSelectAll = () => {
    if (selectedRows.length === sampleData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(sampleData.map((row) => row.id));
    }
  };

  // ボタンスタイル
  const buttonStyle = {
    fontSize: '0.75rem',
    px: 1.5,
    py: 0.75,
    minWidth: 'auto',
    fontWeight: 600,
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    bgcolor: 'primary.main',
    color: '#fff',
    '&:hover': { bgcolor: 'primary.dark' },
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    bgcolor: (theme: any) => alpha(theme.palette.grey[500], 0.08),
    color: 'text.primary',
    '&:hover': { bgcolor: (theme: any) => alpha(theme.palette.grey[500], 0.16) },
  };

  const warningButtonStyle = {
    ...buttonStyle,
    bgcolor: 'warning.main',
    color: 'warning.contrastText',
    '&:hover': { bgcolor: 'warning.dark' },
  };

  const errorButtonStyle = {
    ...buttonStyle,
    bgcolor: 'error.main',
    color: '#fff',
    '&:hover': { bgcolor: 'error.dark' },
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, height: 'calc(100vh - 140px)' }}>
      {/* 左側パネル - 検索条件 */}
      <Card sx={{ width: 260, flexShrink: 0, overflow: 'auto' }}>
        <CardContent sx={{ p: 2 }}>
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700 }}>
            検索条件
          </Typography>

          <Stack spacing={2}>
            <FormControl size="small" fullWidth>
              <InputLabel>表示対象</InputLabel>
              <Select
                value={displayTarget}
                label="表示対象"
                onChange={(e) => setDisplayTarget(e.target.value)}
              >
                <MenuItem value="all">全て</MenuItem>
                <MenuItem value="unprocessed">未処理</MenuItem>
                <MenuItem value="processed">処理済</MenuItem>
              </Select>
            </FormControl>

            <FormControl component="fieldset">
              <Typography variant="caption" sx={{ mb: 0.5, color: 'text.secondary' }}>
                表示範囲
              </Typography>
              <RadioGroup
                value={displayRange}
                onChange={(e) => setDisplayRange(e.target.value)}
              >
                <FormControlLabel
                  value="own"
                  control={<Radio size="small" />}
                  label={<Typography variant="body2">自課</Typography>}
                />
                <FormControlLabel
                  value="all"
                  control={<Radio size="small" />}
                  label={<Typography variant="body2">全課</Typography>}
                />
              </RadioGroup>
            </FormControl>

            <FormControl component="fieldset">
              <Typography variant="caption" sx={{ mb: 0.5, color: 'text.secondary' }}>
                表示件数
              </Typography>
              <RadioGroup
                value={displayCount}
                onChange={(e) => setDisplayCount(e.target.value)}
              >
                <FormControlLabel
                  value="50"
                  control={<Radio size="small" />}
                  label={<Typography variant="body2">50件</Typography>}
                />
                <FormControlLabel
                  value="100"
                  control={<Radio size="small" />}
                  label={<Typography variant="body2">100件</Typography>}
                />
              </RadioGroup>
            </FormControl>

            <Button
              variant="contained"
              startIcon={<RefreshIcon />}
              onClick={handleHyoujiKoushin}
              sx={primaryButtonStyle}
              fullWidth
            >
              表示更新
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* 右側パネル - メインコンテンツ */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* ヘッダー */}
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
            {/* タイトル行 */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                試作設通電子化システム
              </Typography>
              <Button
                variant="outlined"
                size="small"
                startIcon={<HelpOutlineIcon />}
                onClick={handleQA}
                sx={{ borderRadius: 1.5 }}
              >
                Q&A
              </Button>
            </Stack>

            {/* 機能ボタン第1行 */}
            <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap', gap: 1 }}>
              <Button onClick={handleUketsuke} sx={primaryButtonStyle}>受付</Button>
              <Button onClick={handleHaichiKido} sx={primaryButtonStyle}>手配起動</Button>
              <Button onClick={handleNijiHaiden} sx={primaryButtonStyle}>2次配伝</Button>
              <Button onClick={handleSagyoShiji} sx={primaryButtonStyle}>作業指示</Button>
              <Button onClick={handleHaishin} sx={primaryButtonStyle}>配信</Button>
              <Button onClick={handleTensou} sx={secondaryButtonStyle}>転送</Button>
              <Button onClick={handleSaisou} sx={secondaryButtonStyle}>再送</Button>
              <Button onClick={handleDouitsuSettsu} sx={secondaryButtonStyle}>同一設通</Button>
              <Button onClick={handleInsatsu} sx={secondaryButtonStyle}>印刷画面</Button>
            </Stack>

            {/* 機能ボタン第2行 */}
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
              <Button onClick={handleZousei} sx={secondaryButtonStyle}>増成</Button>
              <Button onClick={handleFukusha} sx={secondaryButtonStyle}>複写</Button>
              <Button onClick={handleIdou} sx={secondaryButtonStyle}>移動</Button>
              <Button onClick={handleCancel} sx={warningButtonStyle}>キャンセル</Button>
              <Button onClick={handleSakujo} sx={errorButtonStyle}>削除</Button>
            </Stack>
          </CardContent>
        </Card>

        {/* テーブル */}
        <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <TableContainer sx={{ flex: 1, overflow: 'auto' }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell
                    padding="checkbox"
                    sx={{
                      position: 'sticky',
                      left: 0,
                      zIndex: 3,
                      bgcolor: 'grey.200',
                    }}
                  >
                    <Checkbox
                      size="small"
                      checked={selectedRows.length === sampleData.length}
                      indeterminate={selectedRows.length > 0 && selectedRows.length < sampleData.length}
                      onChange={handleSelectAll}
                    />
                  </TableCell>
                  <TableCell sx={{ position: 'sticky', left: 48, zIndex: 3, bgcolor: 'grey.200', minWidth: 60 }}>項番</TableCell>
                  <TableCell sx={{ position: 'sticky', left: 108, zIndex: 3, bgcolor: 'grey.200', minWidth: 120 }}>設通No.</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>ステータス</TableCell>
                  <TableCell sx={{ minWidth: 90 }}>手配コード</TableCell>
                  <TableCell sx={{ minWidth: 60 }}>緊急</TableCell>
                  <TableCell sx={{ minWidth: 60 }}>データ</TableCell>
                  <TableCell sx={{ minWidth: 60 }} align="center">図面</TableCell>
                  <TableCell sx={{ minWidth: 60 }} align="center">別紙</TableCell>
                  <TableCell sx={{ minWidth: 60 }} align="center">大判</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>手配担当</TableCell>
                  <TableCell sx={{ minWidth: 180 }}>件名</TableCell>
                  <TableCell sx={{ minWidth: 80 }}>設担課</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>設計担当</TableCell>
                  <TableCell sx={{ minWidth: 60 }}>TEL</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>現担当</TableCell>
                  <TableCell sx={{ minWidth: 70 }}>結果</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>メモ</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>リリース日</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>受付日</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>配信日</TableCell>
                  <TableCell sx={{ minWidth: 100 }}>再送日</TableCell>
                  <TableCell sx={{ minWidth: 130 }}>処理日時</TableCell>
                  <TableCell sx={{ minWidth: 50 }}>版</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sampleData.map((row, index) => (
                  <TableRow
                    key={row.id}
                    hover
                    selected={selectedRows.includes(row.id)}
                    sx={{
                      '&:nth-of-type(odd)': { bgcolor: 'grey.50' },
                      '&.Mui-selected': {
                        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                        '&:hover': { bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12) },
                      },
                    }}
                  >
                    <TableCell
                      padding="checkbox"
                      sx={{
                        position: 'sticky',
                        left: 0,
                        bgcolor: selectedRows.includes(row.id) 
                          ? (theme) => alpha(theme.palette.primary.main, 0.08)
                          : index % 2 === 0 ? 'grey.50' : 'background.paper',
                      }}
                    >
                      <Checkbox
                        size="small"
                        checked={selectedRows.includes(row.id)}
                        onChange={() => handleRowSelect(row.id)}
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        position: 'sticky',
                        left: 48,
                        bgcolor: selectedRows.includes(row.id) 
                          ? (theme) => alpha(theme.palette.primary.main, 0.08)
                          : index % 2 === 0 ? 'grey.50' : 'background.paper',
                      }}
                    >
                      {index + 1}
                    </TableCell>
                    <TableCell
                      sx={{
                        position: 'sticky',
                        left: 108,
                        bgcolor: selectedRows.includes(row.id) 
                          ? (theme) => alpha(theme.palette.primary.main, 0.08)
                          : index % 2 === 0 ? 'grey.50' : 'background.paper',
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 600,
                          cursor: 'pointer',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                        onClick={() => handleSettsuNoClick(row.settsuNo)}
                      >
                        {row.settsuNo}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={row.status}
                        size="small"
                        color={getStatusColor(row.status) as any}
                        sx={{ fontWeight: 500, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    <TableCell>{row.haichiCode}</TableCell>
                    <TableCell sx={{ color: 'error.main', fontWeight: 600 }}>{row.urgentMark}</TableCell>
                    <TableCell>{row.dataFlag}</TableCell>
                    <TableCell align="center">{row.drawingCount}</TableCell>
                    <TableCell align="center">{row.attachmentCount}</TableCell>
                    <TableCell align="center">{row.largeAttachment}</TableCell>
                    <TableCell>{row.handler}</TableCell>
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.designDept}</TableCell>
                    <TableCell>{row.designer}</TableCell>
                    <TableCell>{row.tel}</TableCell>
                    <TableCell>{row.currentHandler}</TableCell>
                    <TableCell>{row.result}</TableCell>
                    <TableCell>{row.memo}</TableCell>
                    <TableCell>{row.releaseDate}</TableCell>
                    <TableCell>{row.receptionDate}</TableCell>
                    <TableCell>{row.deliveryDate}</TableCell>
                    <TableCell>{row.resendDate}</TableCell>
                    <TableCell>{row.processDateTime}</TableCell>
                    <TableCell>{row.version}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* ページネーション */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 2,
              py: 1.5,
              borderTop: 1,
              borderColor: 'divider',
            }}
          >
            <Stack direction="row" spacing={1}>
              <Button
                size="small"
                startIcon={<FirstPageIcon />}
                onClick={handleFirstPage}
                sx={secondaryButtonStyle}
              >
                最初
              </Button>
              <Button
                size="small"
                startIcon={<NavigateBeforeIcon />}
                onClick={handlePrevPage}
                sx={secondaryButtonStyle}
              >
                前へ
              </Button>
              <Button
                size="small"
                endIcon={<NavigateNextIcon />}
                onClick={handleNextPage}
                sx={secondaryButtonStyle}
              >
                後へ
              </Button>
              <Button
                size="small"
                endIcon={<LastPageIcon />}
                onClick={handleLastPage}
                sx={secondaryButtonStyle}
              >
                最後
              </Button>
            </Stack>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {selectedRows.length > 0 && `${selectedRows.length}件選択 / `}
              全{sampleData.length}件
            </Typography>

            <Button
              size="small"
              startIcon={<ClearAllIcon />}
              onClick={handleCheckClear}
              sx={secondaryButtonStyle}
            >
              チェッククリア
            </Button>
          </Box>
        </Card>
      </Box>

      {/* 確認ダイアログ */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        PaperProps={{
          sx: { borderRadius: 2, minWidth: 320 },
        }}
      >
        <DialogTitle sx={{ fontWeight: 600 }}>操作通知</DialogTitle>
        <DialogContent>
          <Typography sx={{ whiteSpace: 'pre-line' }}>{dialogMessage}</Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button
            onClick={() => setDialogOpen(false)}
            variant="contained"
            sx={{ borderRadius: 1.5 }}
          >
            確認
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SettsuSystemPage;
