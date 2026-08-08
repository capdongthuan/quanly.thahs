import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { Probationer, UserAccount, CheckInRequest, HandoverRecord, SentenceReductionRecord } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));

// File storage path
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial Database Schema
interface DB {
  users: UserAccount[];
  userPasswords: Record<string, string>; // username -> password
  probationers: Probationer[];
  checkInRequests: CheckInRequest[];
}

const DEFAULT_DB: DB = {
  users: [
    {
      id: 'usr-admin',
      username: 'Admin.THAHS',
      fullName: 'Quản trị viên Hệ thống (Admin)',
      role: 'ADMIN',
      phone: '0900000000',
      unit: 'Phòng Cảnh sát THAHS & HTTP',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'usr-chihuy-1',
      username: '0912345678',
      fullName: 'Nguyễn Văn Hải (Chỉ huy Phường)',
      role: 'CHI_HUY',
      phone: '0912345678',
      unit: 'Công an Phường Đồng Thuận',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'usr-cskv-1',
      username: '0987654321',
      fullName: 'Trịnh Văn Tùng (CSKV TDP 1)',
      role: 'CSKV',
      phone: '0987654321',
      unit: 'Công an Phường Đồng Thuận',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'usr-cskv-2',
      username: '0905112233',
      fullName: 'Lê Minh Tuấn (CSKV TDP 2)',
      role: 'CSKV',
      phone: '0905112233',
      unit: 'Công an Phường Đồng Thuận',
      createdAt: new Date().toISOString(),
    },
  ],
  userPasswords: {
    'Admin.THAHS': 'Dongthuan@123',
    '0912345678': 'Dongthuan@123',
    '0987654321': 'Dongthuan@123',
    '0905112233': 'Dongthuan@123',
  },
  probationers: [
    {
      id: 'dt-001',
      category: 'AN_TREO',
      idCardNumber: '040092001122',
      fullName: 'Trần Văn Minh',
      dob: '1992-05-14',
      gender: 'Nam',
      permanentAddress: 'Số 12 Đường Lê Lợi, TDP 1, Phường Đồng Thuận',
      currentAddress: 'Số 12 Đường Lê Lợi, TDP 1, Phường Đồng Thuận',
      phone: '0934567890',
      fatherName: 'Trần Văn Bình',
      motherName: 'Nguyễn Thị Hoa',
      spouseName: 'Lê Thị Mai',
      dossierNumber: 'HS-2025/AT-01',
      dossierCreatedDate: '2025-01-10',
      dossierRegisteredDate: '2025-01-12',
      judgmentNumber: '45/2024/HS-ST',
      judgmentIssuingAgency: 'Tòa án nhân dân Thành phố',
      decisionNumber: '12/2025/QĐ-THA',
      decisionIssuingAgency: 'Cơ quan THAHS Công an Tỉnh',
      sentenceStartDate: '2025-01-15',
      sentenceEndDate: '2027-01-15',
      sentenceDurationMonths: 24,
      reductionsCount: 1,
      totalReducedMonths: 3,
      managingOfficerId: 'usr-cskv-1',
      managingOfficerName: 'Trịnh Văn Tùng (CSKV TDP 1)',
      residenceLocation: {
        lat: 10.0285,
        lng: 105.7825,
        address: 'Số 12 Đường Lê Lợi, TDP 1, Phường Đồng Thuận',
      },
      evaluations: [
        {
          id: 'ev-1',
          probationerId: 'dt-001',
          monthYear: 'Tháng 06/2026',
          ranking: 'TOT',
          reason: 'Chấp hành nghiêm chỉnh pháp luật, điểm danh đầy đủ, sinh hoạt đúng giờ.',
          evaluatedBy: 'Trịnh Văn Tùng',
          evaluatedAt: '2026-06-30T09:00:00Z',
        },
        {
          id: 'ev-2',
          probationerId: 'dt-001',
          monthYear: 'Tháng 07/2026',
          ranking: 'TOT',
          reason: 'Tích cực tham gia lao động cộng đồng và phong trào tổ dân phố.',
          evaluatedBy: 'Trịnh Văn Tùng',
          evaluatedAt: '2026-07-31T09:00:00Z',
        },
      ],
      rollCalls: [
        {
          id: 'rc-1',
          probationerId: 'dt-001',
          period: 'Tháng 06/2026',
          scheduledDate: '2026-06-15',
          isConfirmed: true,
          confirmedBy: 'Trịnh Văn Tùng',
          confirmedAt: '2026-06-15T14:30:00Z',
          notes: 'Có mặt đúng giờ tại trụ sở Công an Phường.',
        },
        {
          id: 'rc-2',
          probationerId: 'dt-001',
          period: 'Tháng 07/2026',
          scheduledDate: '2026-07-15',
          isConfirmed: true,
          confirmedBy: 'Trịnh Văn Tùng',
          confirmedAt: '2026-07-15T10:15:00Z',
          notes: 'Trình diện đầy đủ.',
        },
        {
          id: 'rc-3',
          probationerId: 'dt-001',
          period: 'Tháng 08/2026',
          scheduledDate: '2026-08-15',
          isConfirmed: false,
          notes: 'Lịch kiểm danh định kỳ sắp tới.',
        },
      ],
      createdAt: '2025-01-12T00:00:00Z',
      updatedAt: '2026-08-01T00:00:00Z',
    },
    {
      id: 'dt-002',
      category: 'CAI_TAO_KHONG_GIAM_GIU',
      idCardNumber: '040088003344',
      fullName: 'Phạm Quốc Hùng',
      dob: '1988-11-20',
      gender: 'Nam',
      permanentAddress: 'Số 88 Đường Nguyễn Trãi, TDP 2, Phường Đồng Thuận',
      currentAddress: 'Số 88 Đường Nguyễn Trãi, TDP 2, Phường Đồng Thuận',
      phone: '0978123456',
      fatherName: 'Phạm Văn Thành',
      motherName: 'Đỗ Thị Huệ',
      spouseName: 'Nguyễn Thị Tuyết',
      dossierNumber: 'HS-2025/CT-05',
      dossierCreatedDate: '2025-03-01',
      dossierRegisteredDate: '2025-03-05',
      judgmentNumber: '112/2025/HS-ST',
      judgmentIssuingAgency: 'Tòa án nhân dân Quận',
      decisionNumber: '34/2025/QĐ-THA',
      decisionIssuingAgency: 'Cơ quan THAHS Công an Tỉnh',
      sentenceStartDate: '2025-03-10',
      sentenceEndDate: '2026-09-10',
      sentenceDurationMonths: 18,
      reductionsCount: 0,
      totalReducedMonths: 0,
      managingOfficerId: 'usr-cskv-2',
      managingOfficerName: 'Lê Minh Tuấn (CSKV TDP 2)',
      residenceLocation: {
        lat: 10.0312,
        lng: 105.7798,
        address: 'Số 88 Đường Nguyễn Trãi, TDP 2, Phường Đồng Thuận',
      },
      evaluations: [
        {
          id: 'ev-3',
          probationerId: 'dt-002',
          monthYear: 'Tháng 07/2026',
          ranking: 'KHA',
          reason: 'Vẫn còn đi làm xa về muộn nhưng có báo cáo cán bộ CSKV.',
          evaluatedBy: 'Lê Minh Tuấn',
          evaluatedAt: '2026-07-31T10:00:00Z',
        },
      ],
      rollCalls: [
        {
          id: 'rc-4',
          probationerId: 'dt-002',
          period: 'Tháng 07/2026',
          scheduledDate: '2026-07-20',
          isConfirmed: true,
          confirmedBy: 'Lê Minh Tuấn',
          confirmedAt: '2026-07-20T16:00:00Z',
        },
        {
          id: 'rc-5',
          probationerId: 'dt-002',
          period: 'Tháng 08/2026',
          scheduledDate: '2026-08-20',
          isConfirmed: false,
        },
      ],
      createdAt: '2025-03-05T00:00:00Z',
      updatedAt: '2026-08-01T00:00:00Z',
    },
  ],
  checkInRequests: [],
};

// Helper to read database
function readDB(): DB {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
      return DEFAULT_DB;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading DB, resetting to default:', err);
    return DEFAULT_DB;
  }
}

// Helper to write database
function writeDB(db: DB) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing DB:', err);
  }
}

// API Routes

// 1. Auth: Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const db = readDB();

  const user = db.users.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({ error: 'Tài khoản đăng nhập không tồn tại!' });
  }

  const expectedPass = db.userPasswords[username] || 'Dongthuan@123';
  if (password !== expectedPass) {
    return res.status(401).json({ error: 'Mật khẩu không chính xác!' });
  }

  res.json({ user });
});

// 2. Auth: Change Password
app.post('/api/auth/change-password', (req, res) => {
  const { username, oldPassword, newPassword } = req.body;
  const db = readDB();

  const currentPass = db.userPasswords[username] || 'Dongthuan@123';
  if (oldPassword !== currentPass) {
    return res.status(400).json({ error: 'Mật khẩu cũ không chính xác!' });
  }

  db.userPasswords[username] = newPassword;
  writeDB(db);

  res.json({ success: true, message: 'Đổi mật khẩu thành công!' });
});

// 3. Auth: Forgot Password (Reset to default)
app.post('/api/auth/forgot-password', (req, res) => {
  const { username, phone } = req.body;
  const db = readDB();

  const user = db.users.find(u => u.username === username || u.phone === phone);
  if (!user) {
    return res.status(404).json({ error: 'Không tìm thấy tài khoản với thông tin đã cung cấp!' });
  }

  // Reset password to default
  db.userPasswords[user.username] = 'Dongthuan@123';
  writeDB(db);

  res.json({
    success: true,
    message: `Đã khôi phục mật khẩu mặc định thành công cho tài khoản ${user.username}! Mật khẩu mới: Dongthuan@123`,
  });
});

// 4. User Accounts Management (Admin only)
app.get('/api/users', (req, res) => {
  const db = readDB();
  res.json(db.users);
});

app.post('/api/users', (req, res) => {
  const { username, fullName, role, commanderTitle, phone, unit, password } = req.body;
  const db = readDB();

  if (db.users.some(u => u.username === username)) {
    return res.status(400).json({ error: 'Tên đăng nhập / Số điện thoại đã được tạo trước đó!' });
  }

  const newUser: UserAccount = {
    id: `usr-${Date.now()}`,
    username,
    fullName,
    role: role || 'CSKV',
    commanderTitle,
    phone: phone || username,
    unit: unit || 'Công an Phường Đồng Thuận',
    createdAt: new Date().toISOString(),
  };

  db.users.push(newUser);
  db.userPasswords[username] = password || 'Dongthuan@123';
  writeDB(db);

  res.json(newUser);
});

app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const { fullName, role, commanderTitle, phone, unit, newPassword } = req.body;
  const db = readDB();

  const idx = db.users.findIndex(u => u.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Không tìm thấy người dùng!' });
  }

  db.users[idx] = {
    ...db.users[idx],
    fullName: fullName ?? db.users[idx].fullName,
    role: role ?? db.users[idx].role,
    commanderTitle: commanderTitle ?? db.users[idx].commanderTitle,
    phone: phone ?? db.users[idx].phone,
    unit: unit ?? db.users[idx].unit,
  };

  if (newPassword) {
    db.userPasswords[db.users[idx].username] = newPassword;
  }

  writeDB(db);
  res.json(db.users[idx]);
});

app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();

  const user = db.users.find(u => u.id === id);
  if (!user) {
    return res.status(404).json({ error: 'Không tìm thấy người dùng!' });
  }

  if (user.username === 'Admin.THAHS') {
    return res.status(400).json({ error: 'Không thể xóa tài khoản Quản trị viên Admin gốc!' });
  }

  db.users = db.users.filter(u => u.id !== id);
  delete db.userPasswords[user.username];

  writeDB(db);
  res.json({ success: true });
});

// 5. Probationers Management
app.get('/api/probationers', (req, res) => {
  const db = readDB();
  res.json(db.probationers);
});

app.get('/api/probationers/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();

  const probationer = db.probationers.find(p => p.id === id);
  if (!probationer) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  res.json(probationer);
});

app.post('/api/probationers', (req, res) => {
  const db = readDB();
  const probationData = req.body;

  const newProbationer: Probationer = {
    ...probationData,
    id: `dt-${Date.now()}`,
    evaluations: probationData.evaluations || [],
    rollCalls: probationData.rollCalls || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.probationers.unshift(newProbationer);
  writeDB(db);

  res.json(newProbationer);
});

app.put('/api/probationers/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();

  const idx = db.probationers.findIndex(p => p.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  db.probationers[idx] = {
    ...db.probationers[idx],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };

  writeDB(db);
  res.json(db.probationers[idx]);
});

app.delete('/api/probationers/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();

  db.probationers = db.probationers.filter(p => p.id !== id);
  writeDB(db);

  res.json({ success: true });
});

// 6. Monthly Evaluation
app.post('/api/probationers/:id/evaluations', (req, res) => {
  const { id } = req.params;
  const { monthYear, ranking, reason, evaluatedBy } = req.body;
  const db = readDB();

  const p = db.probationers.find(x => x.id === id);
  if (!p) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  if (!p.evaluations) p.evaluations = [];

  const newEval = {
    id: `ev-${Date.now()}`,
    probationerId: id,
    monthYear,
    ranking,
    reason,
    evaluatedBy,
    evaluatedAt: new Date().toISOString(),
  };

  p.evaluations.push(newEval);
  p.updatedAt = new Date().toISOString();

  writeDB(db);
  res.json(newEval);
});

// 7. Roll-Call Confirmation
app.post('/api/probationers/:id/roll-calls/:rollCallId/confirm', (req, res) => {
  const { id, rollCallId } = req.params;
  const { confirmedBy, notes } = req.body;
  const db = readDB();

  const p = db.probationers.find(x => x.id === id);
  if (!p) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  const rc = (p.rollCalls || []).find(r => r.id === rollCallId);
  if (!rc) {
    return res.status(404).json({ error: 'Không tìm thấy lịch kiểm danh!' });
  }

  rc.isConfirmed = true;
  rc.confirmedBy = confirmedBy;
  rc.confirmedAt = new Date().toISOString();
  if (notes) rc.notes = notes;

  p.updatedAt = new Date().toISOString();
  writeDB(db);

  res.json(rc);
});

// Create new Roll-Call Schedule
app.post('/api/probationers/:id/roll-calls', (req, res) => {
  const { id } = req.params;
  const { period, scheduledDate, notes } = req.body;
  const db = readDB();

  const p = db.probationers.find(x => x.id === id);
  if (!p) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  if (!p.rollCalls) p.rollCalls = [];

  const newRc = {
    id: `rc-${Date.now()}`,
    probationerId: id,
    period,
    scheduledDate,
    isConfirmed: false,
    notes,
  };

  p.rollCalls.push(newRc);
  p.updatedAt = new Date().toISOString();

  writeDB(db);
  res.json(newRc);
});

// 8. Handover Dossier between 2 managing officers
app.post('/api/probationers/:id/handovers', (req, res) => {
  const { id } = req.params;
  const { fromOfficerId, fromOfficerName, toOfficerId, toOfficerName, handoverDate, reason } = req.body;
  const db = readDB();

  const p = db.probationers.find(x => x.id === id);
  if (!p) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  if (!p.handovers) p.handovers = [];

  const newHandover: HandoverRecord = {
    id: `ho-${Date.now()}`,
    probationerId: id,
    fromOfficerId: fromOfficerId || p.managingOfficerId,
    fromOfficerName: fromOfficerName || p.managingOfficerName,
    toOfficerId,
    toOfficerName,
    handoverDate: handoverDate || new Date().toISOString().split('T')[0],
    reason: reason || 'Bàn giao quản lý địa bàn CSKV',
    createdAt: new Date().toISOString(),
  };

  p.handovers.unshift(newHandover);
  p.managingOfficerId = toOfficerId;
  p.managingOfficerName = toOfficerName;
  p.updatedAt = new Date().toISOString();

  writeDB(db);
  res.json({ probationer: p, handover: newHandover });
});

// 9. Add Sentence Reduction Record
app.post('/api/probationers/:id/reductions', (req, res) => {
  const { id } = req.params;
  const { decisionNumber, decisionDate, reducedMonths, issuingCourt, notes } = req.body;
  const db = readDB();

  const p = db.probationers.find(x => x.id === id);
  if (!p) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  if (!p.sentenceReductions) p.sentenceReductions = [];

  const reductionIndex = p.sentenceReductions.length + 1;

  const newReduction: SentenceReductionRecord = {
    id: `red-${Date.now()}`,
    probationerId: id,
    reductionIndex,
    decisionNumber: decisionNumber || `QĐ-GA-${reductionIndex}/2026`,
    decisionDate: decisionDate || new Date().toISOString().split('T')[0],
    reducedMonths: Number(reducedMonths) || 0,
    issuingCourt: issuingCourt || 'Tòa án nhân dân',
    notes: notes || '',
    createdAt: new Date().toISOString(),
  };

  p.sentenceReductions.unshift(newReduction);
  p.reductionsCount = p.sentenceReductions.length;
  p.totalReducedMonths = p.sentenceReductions.reduce((sum, r) => sum + (r.reducedMonths || 0), 0);
  p.updatedAt = new Date().toISOString();

  writeDB(db);
  res.json({ probationer: p, reduction: newReduction });
});

// 8. Location Check-In Requests (Gửi định vị)
app.post('/api/probationers/:id/check-in-request', (req, res) => {
  const { id } = req.params;
  const { requestedBy } = req.body;
  const db = readDB();

  const p = db.probationers.find(x => x.id === id);
  if (!p) {
    return res.status(404).json({ error: 'Không tìm thấy đối tượng!' });
  }

  const reqObj: CheckInRequest = {
    id: `req-${Date.now()}`,
    probationerId: id,
    probationerName: p.fullName,
    requestedBy,
    requestedAt: new Date().toISOString(),
    status: 'PENDING',
  };

  db.checkInRequests.unshift(reqObj);
  writeDB(db);

  res.json(reqObj);
});

// Respond to location check-in (Simulation or real GPS submission)
app.post('/api/check-in-requests/:reqId/respond', (req, res) => {
  const { reqId } = req.params;
  const { lat, lng, address, deviceInfo } = req.body;
  const db = readDB();

  const request = db.checkInRequests.find(r => r.id === reqId);
  if (!request) {
    return res.status(404).json({ error: 'Không tìm thấy yêu cầu định vị!' });
  }

  const p = db.probationers.find(x => x.id === request.probationerId);

  let distance = 0;
  if (p && p.residenceLocation) {
    // Simple Euclidean distance in meters approximation
    const dLat = (lat - p.residenceLocation.lat) * 111000;
    const dLng = (lng - p.residenceLocation.lng) * 111000 * Math.cos((lat * Math.PI) / 180);
    distance = Math.round(Math.sqrt(dLat * dLat + dLng * dLng));
  }

  request.status = 'RESPONDED';
  request.respondedAt = new Date().toISOString();
  request.reportedLat = lat;
  request.reportedLng = lng;
  request.reportedAddress = address || 'Tọa độ GPS đã gửi';
  request.distanceFromResidenceMeters = distance;
  request.deviceInfo = deviceInfo || 'Trình duyệt Web / Smartphone';

  writeDB(db);
  res.json(request);
});

// Get check-in requests
app.get('/api/check-in-requests', (req, res) => {
  const db = readDB();
  res.json(db.checkInRequests);
});

// Vite & Static file serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Quản lý THAHS đang chạy tại http://localhost:${PORT}`);
  });
}

startServer();
