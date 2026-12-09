import { jsPDF } from 'jspdf';

export interface ExportQuestionItem {
  index: number;
  question: string;
  lesson: string;
  difficultyLabel: string;
  isCorrect: boolean;
  isTimedOut: boolean;
  durationSec?: number;
  userAnswerText: string;
  correctAnswerText: string;
}

export interface QuizExportSummary {
  grade: number;
  subjectTitle: string;
  scopeLabel: string;
  score: number;
  total: number;
  totalTimeSec: number;
  avgTimeSec: number;
  completedAt: Date;
  items: ExportQuestionItem[];
}

export const formatExportDateTime = (date: Date): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const mins = pad(date.getMinutes());
  return `${day}/${month}/${year} ${hours}:${mins}`;
};

export const formatDurationSummary = (seconds: number): string => {
  const rounded = Math.max(0, Math.round(seconds));
  if (rounded < 60) {
    return `${Number.isInteger(seconds) ? seconds : seconds.toFixed(1)} giây`;
  }
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return secs > 0 ? `${mins} phút ${secs} giây` : `${mins} phút`;
};

const buildExportFilename = (summary: QuizExportSummary, ext: 'pdf' | 'txt'): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  const d = summary.completedAt;
  const datePart = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
  return `ket-qua-lop-${summary.grade}-${datePart}.${ext}`;
};

export const downloadResultAsText = (summary: QuizExportSummary): string => {
  const pct = summary.total > 0 ? Math.round((summary.score / summary.total) * 100) : 0;
  const lines: string[] = [
    'PHIẾU KẾT QUẢ ÔN TẬP TIN HỌC & CÔNG NGHỆ',
    'Bộ sách Kết nối tri thức với cuộc sống',
    '====================================================',
    `Ngày hoàn thành : ${formatExportDateTime(summary.completedAt)}`,
    `Khối / Môn học  : Lớp ${summary.grade} · ${summary.subjectTitle}`,
    `Phạm vi ôn tập  : ${summary.scopeLabel}`,
    `Điểm số         : ${summary.score}/${summary.total} câu đúng (${pct}%)`,
    `Tổng thời gian  : ${formatDurationSummary(summary.totalTimeSec)} (Trung bình ${summary.avgTimeSec.toFixed(1)} giây/câu)`,
    '====================================================',
    '',
    'CHI TIẾT TỪNG CÂU HỎI:',
    '',
  ];

  summary.items.forEach((item) => {
    const status = item.isCorrect ? 'ĐÚNG' : item.isTimedOut ? 'HẾT GIỜ' : 'CHƯA ĐÚNG';
    const timeText = item.isTimedOut
      ? 'Hết giờ'
      : item.durationSec !== undefined
      ? `${item.durationSec.toFixed(1)} giây`
      : '—';
    lines.push(
      `Câu ${item.index + 1} [${status}] (${item.difficultyLabel} · ${item.lesson} · ${timeText})`
    );
    lines.push(`  Câu hỏi      : ${item.question}`);
    lines.push(`  Em trả lời   : ${item.userAnswerText}`);
    if (!item.isCorrect) {
      lines.push(`  Đáp án đúng  : ${item.correctAnswerText}`);
    }
    lines.push('');
  });

  const content = `\uFEFF${lines.join('\n')}`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const filename = buildExportFilename(summary, 'txt');

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  return filename;
};

const wrapCanvasText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] => {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines.length > 0 ? lines : [''];
};

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

export const downloadResultAsPdf = async (summary: QuizExportSummary): Promise<string> => {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system sans font
    }
  }

  const PAGE_W = 1240;
  const PAGE_H = 1754;
  const MARGIN = 72;
  const CONTENT_W = PAGE_W - MARGIN * 2;
  const BOTTOM_LIMIT = PAGE_H - 96;
  const FONT_FAMILY = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';

  const pages: HTMLCanvasElement[] = [];

  const createPage = (): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } => {
    const canvas = document.createElement('canvas');
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    pages.push(canvas);
    return { canvas, ctx };
  };

  let { ctx } = createPage();
  let y = MARGIN;

  // Top Header Banner on Page 1
  ctx.fillStyle = '#4f46e5';
  drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 132, 20);
  ctx.fill();

  ctx.fillStyle = '#e0e7ff';
  ctx.font = `600 20px ${FONT_FAMILY}`;
  ctx.fillText('Bộ sách Kết nối tri thức với cuộc sống · Tiểu học', MARGIN + 36, y + 44);

  ctx.fillStyle = '#ffffff';
  ctx.font = `800 34px ${FONT_FAMILY}`;
  ctx.fillText('PHIẾU KẾT QUẢ ÔN TẬP TIN HỌC & CÔNG NGHỆ', MARGIN + 36, y + 94);

  y += 160;

  // Meta Info Row
  ctx.fillStyle = '#f8fafc';
  drawRoundedRect(ctx, MARGIN, y, CONTENT_W, 112, 16);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = `600 20px ${FONT_FAMILY}`;
  ctx.fillText(`Ngày hoàn thành: ${formatExportDateTime(summary.completedAt)}`, MARGIN + 28, y + 42);

  const scopeWrapped = wrapCanvasText(
    ctx,
    `Lớp ${summary.grade} · ${summary.subjectTitle} · ${summary.scopeLabel}`,
    CONTENT_W - 56
  );
  ctx.fillStyle = '#0f172a';
  ctx.font = `700 22px ${FONT_FAMILY}`;
  ctx.fillText(scopeWrapped[0] ?? '', MARGIN + 28, y + 80);

  y += 136;

  // 3 Summary Metric Cards
  const pct = summary.total > 0 ? Math.round((summary.score / summary.total) * 100) : 0;
  const cardGap = 20;
  const cardW = (CONTENT_W - cardGap * 2) / 3;
  const cards = [
    {
      label: 'ĐIỂM SỐ',
      value: `${summary.score}/${summary.total} câu`,
      sub: `Đạt ${pct}% chính xác`,
      accent: '#4f46e5',
      bg: '#eef2ff',
    },
    {
      label: 'TỔNG THỜI GIAN',
      value: formatDurationSummary(summary.totalTimeSec),
      sub: `Trung bình ${summary.avgTimeSec.toFixed(1)} giây/câu`,
      accent: '#0369a1',
      bg: '#f0f9ff',
    },
    {
      label: 'XẾP LOẠI LƯỢT LÀM',
      value: pct === 100 ? 'Xuất sắc' : pct >= 80 ? 'Tốt' : pct >= 50 ? 'Đạt yêu cầu' : 'Cần ôn thêm',
      sub: `${summary.total - summary.score} câu cần xem lại`,
      accent: pct >= 80 ? '#047857' : '#b45309',
      bg: pct >= 80 ? '#ecfdf5' : '#fffbeb',
    },
  ];

  cards.forEach((card, idx) => {
    const cx = MARGIN + idx * (cardW + cardGap);
    ctx.fillStyle = card.bg;
    drawRoundedRect(ctx, cx, y, cardW, 134, 16);
    ctx.fill();

    ctx.fillStyle = card.accent;
    ctx.font = `700 17px ${FONT_FAMILY}`;
    ctx.fillText(card.label, cx + 24, y + 36);

    ctx.fillStyle = '#0f172a';
    ctx.font = `800 30px ${FONT_FAMILY}`;
    ctx.fillText(card.value, cx + 24, y + 80);

    ctx.fillStyle = '#475569';
    ctx.font = `500 18px ${FONT_FAMILY}`;
    ctx.fillText(card.sub, cx + 24, y + 112);
  });

  y += 168;

  // Section Header
  ctx.fillStyle = '#1e1b4b';
  ctx.font = `800 24px ${FONT_FAMILY}`;
  ctx.fillText('Chi tiết bài làm', MARGIN, y);
  y += 18;

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(MARGIN, y);
  ctx.lineTo(MARGIN + CONTENT_W, y);
  ctx.stroke();
  y += 24;

  for (const item of summary.items) {
    ctx.font = `700 20px ${FONT_FAMILY}`;
    const qLines = wrapCanvasText(ctx, `Câu ${item.index + 1}: ${item.question}`, CONTENT_W - 48);

    ctx.font = `500 18px ${FONT_FAMILY}`;
    const userLines = wrapCanvasText(ctx, `Em trả lời: ${item.userAnswerText}`, CONTENT_W - 48);
    const correctLines = item.isCorrect
      ? []
      : wrapCanvasText(ctx, `Đáp án đúng: ${item.correctAnswerText}`, CONTENT_W - 48);

    const boxHeight =
      36 +
      28 +
      qLines.length * 28 +
      10 +
      userLines.length * 25 +
      (correctLines.length > 0 ? 6 + correctLines.length * 25 : 0) +
      22;

    if (y + boxHeight > BOTTOM_LIMIT) {
      ({ ctx } = createPage());
      y = MARGIN;
      ctx.fillStyle = '#64748b';
      ctx.font = `600 18px ${FONT_FAMILY}`;
      ctx.fillText(
        `Phiếu kết quả · Lớp ${summary.grade} · ${summary.subjectTitle} (${formatExportDateTime(summary.completedAt)})`,
        MARGIN,
        y
      );
      y += 32;
    }

    ctx.fillStyle = item.isCorrect ? '#f0fdf4' : '#fef2f2';
    drawRoundedRect(ctx, MARGIN, y, CONTENT_W, boxHeight, 14);
    ctx.fill();
    ctx.strokeStyle = item.isCorrect ? '#bbf7d0' : '#fecaca';
    ctx.lineWidth = 2;
    ctx.stroke();

    const statusLabel = item.isCorrect ? 'Đúng' : item.isTimedOut ? 'Hết giờ' : 'Chưa đúng';
    const timeLabel = item.isTimedOut
      ? 'Hết giờ'
      : item.durationSec !== undefined
      ? `${item.durationSec.toFixed(1)}s`
      : '';
    const metaText = `${statusLabel} · ${item.difficultyLabel} · ${item.lesson}${timeLabel ? ` · ${timeLabel}` : ''}`;

    ctx.fillStyle = item.isCorrect ? '#15803d' : '#b91c1c';
    ctx.font = `700 17px ${FONT_FAMILY}`;
    const metaLines = wrapCanvasText(ctx, metaText, CONTENT_W - 48);
    ctx.fillText(metaLines[0] ?? metaText, MARGIN + 24, y + 34);

    let lineY = y + 66;
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 20px ${FONT_FAMILY}`;
    for (const line of qLines) {
      ctx.fillText(line, MARGIN + 24, lineY);
      lineY += 28;
    }

    lineY += 6;
    ctx.fillStyle = '#334155';
    ctx.font = `500 18px ${FONT_FAMILY}`;
    for (const line of userLines) {
      ctx.fillText(line, MARGIN + 24, lineY);
      lineY += 25;
    }

    if (correctLines.length > 0) {
      lineY += 4;
      ctx.fillStyle = '#15803d';
      ctx.font = `700 18px ${FONT_FAMILY}`;
      for (const line of correctLines) {
        ctx.fillText(line, MARGIN + 24, lineY);
        lineY += 25;
      }
    }

    y += boxHeight + 16;
  }

  // Page footers
  pages.forEach((canvas, idx) => {
    const pCtx = canvas.getContext('2d');
    if (!pCtx) return;
    pCtx.fillStyle = '#94a3b8';
    pCtx.font = `500 16px ${FONT_FAMILY}`;
    pCtx.fillText(`Trang ${idx + 1}/${pages.length}`, MARGIN, PAGE_H - 42);
  });

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  pages.forEach((canvas, idx) => {
    if (idx > 0) doc.addPage();
    const imgData = canvas.toDataURL('image/png');
    doc.addImage(imgData, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  });

  const filename = buildExportFilename(summary, 'pdf');
  doc.save(filename);
  return filename;
};
