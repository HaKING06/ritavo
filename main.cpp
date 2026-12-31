#define NOMINMAX
#include <windows.h>
#include <iterator>
#include "lang.h"
#include <algorithm>
#include <atomic>
#include <cmath>
#include <commdlg.h>
#include <dwmapi.h>
#include <filesystem>
#include <fstream>
#include <gdiplus.h>
#include <shlobj.h>
#include <string>
#include <thread>
#include <vector>

#include <windowsx.h>
using namespace Gdiplus;
using namespace std;
namespace fs = std::filesystem;
struct Step {
  int ms, x, y, msg, data;
};
struct Profile {
  int gap = 100, button = 0, type = 0, reps = 0, speed = 2, pause = 500,
      delay = 0, limit = 0;
  vector<POINT> points;
  vector<Step> steps;
} p;
int lang = 0, dark = 1, key = VK_F9, mods = 0, lastTab = 0, tab = 0, mode = 0,
    notice = -1, hover = -1, focus = -1, edit = -1;
bool binding = false;
bool pick = false, hot = false, recordHot = false, testing = false;
wstring buffer;
HWND win;
void minimize() { ShowWindow(win, SW_MINIMIZE); }
void restore() {
  ShowWindow(win, SW_RESTORE);
  SetForegroundWindow(win);
}
HHOOK hook;
HANDLE cancel;
thread worker;
int simDown = 0, simUp = 0;
atomic_int countDone = 0;
ULONGLONG startTime;
fs::path dir;
float scale = 1;
constexpr int W = 496, H = 666;
constexpr int rates[] = {25, 50, 100, 150, 200, 300, 400};
constexpr UINT done = WM_APP + 1;
wstring T(int i) { return words[i][lang]; }
wstring num(int n) { return to_wstring(n); }
void paint() {
  if (win)
    InvalidateRect(win, nullptr, FALSE);
}
void tell(int n) {
  notice = n;
  SetTimer(win, 2, 3500, nullptr);
  paint();
}
bool validMsg(int m) {
  switch (m) {
  case WM_MOUSEMOVE:
  case WM_LBUTTONDOWN:
  case WM_RBUTTONDOWN:
  case WM_MBUTTONDOWN:
  case WM_LBUTTONUP:
  case WM_RBUTTONUP:
  case WM_MBUTTONUP:
  case WM_MOUSEWHEEL:
  case WM_MOUSEHWHEEL:
  case WM_XBUTTONDOWN:
  case WM_XBUTTONUP:
    return true;
  }
  return false;
}
bool save(const fs::path &path) {
  auto tmp = path;
  tmp += L".tmp";
  ofstream f(tmp);
  f << "RITAVO1 " << p.gap << " " << p.button << " " << p.type << " " << p.reps
    << " " << p.speed << " " << p.pause << " " << p.delay << " " << p.limit
    << " " << p.points.size() << " " << p.steps.size() << "\n";
  for (auto a : p.points)
    f << a.x << " " << a.y << "\n";
  for (auto a : p.steps)
    f << a.ms << " " << a.x << " " << a.y << " " << a.msg << " " << a.data
      << "\n";
  f.close();
  return f.good() &&
         MoveFileExW(tmp.c_str(), path.c_str(),
                     MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH);
}
bool load(const fs::path &path) {
  Profile q;
  error_code err;
  if (!fs::is_regular_file(path, err) ||
      fs::file_size(path, err) > 12 * 1024 * 1024 || err)
    return false;
  ifstream f(path);
  string tag;
  unsigned n, m;
  if (!(f >> tag >> q.gap >> q.button >> q.type >> q.reps >> q.speed >>
        q.pause >> q.delay >> q.limit >> n >> m) ||
      (tag != "RITAVO1" && tag != "VELLUNE1") ||
      unsigned(q.gap - 1LL) >= 60000 || unsigned(q.button) > 2 ||
      unsigned(q.type) > 2 || unsigned(q.reps) > 999999 ||
      unsigned(q.speed) > 6 || unsigned(q.pause) > 60000 ||
      unsigned(q.delay) > 60 || unsigned(q.limit) > 86400 || n > 256 ||
      m > 150000)
    return false;
  q.points.resize(n);
  q.steps.resize(m);
  auto ok = [](int x) { return x >= -100000 && x <= 100000; };
  for (auto &a : q.points)
    if (!(f >> a.x >> a.y) || !ok(a.x) || !ok(a.y))
      return false;
  int prev = 0;
  for (auto &a : q.steps) {
    if (!(f >> a.ms >> a.x >> a.y >> a.msg >> a.data) || a.ms < prev ||
        a.ms > 900000 || !validMsg(a.msg) || !ok(a.x) || !ok(a.y) ||
        !ok(a.data))
      return false;
    if ((a.msg == WM_XBUTTONDOWN || a.msg == WM_XBUTTONUP) && a.data != 1 &&
        a.data != 2)
      return false;
    prev = a.ms;
  }
  f >> ws;
  if (!f.eof())
    return false;
  p = move(q);
  return true;
}
struct Screen {
  int x = GetSystemMetrics(SM_XVIRTUALSCREEN),
      y = GetSystemMetrics(SM_YVIRTUALSCREEN),
      w = GetSystemMetrics(SM_CXVIRTUALSCREEN),
      h = GetSystemMetrics(SM_CYVIRTUALSCREEN);
  INPUT moveTo(int a, int b) {
    INPUT i{};
    i.type = INPUT_MOUSE;
    i.mi.dwFlags =
        MOUSEEVENTF_ABSOLUTE | MOUSEEVENTF_MOVE | MOUSEEVENTF_VIRTUALDESK;
    i.mi.dx = LONG(((long long)a - x) * 65536 / w + 32768 / w);
    i.mi.dy = LONG(((long long)b - y) * 65536 / h + 32768 / h);
    return i;
  }
};
DWORD flags[] = {2, 4, 8, 16, 32, 64, 128, 256};
INPUT mouse(DWORD flag, int data = 0) {
  INPUT i{};
  i.type = INPUT_MOUSE;
  i.mi.dwFlags = flag;
  i.mi.mouseData = data;
  return i;
}
void run(bool macro) {
  Screen screen;
  bool held[5] = {};
  int err = 51;
  HANDLE timer = CreateWaitableTimerExW(nullptr, nullptr, 2, TIMER_ALL_ACCESS);
  if (!timer)
    timer = CreateWaitableTimerW(nullptr, FALSE, nullptr);
  HANDLE events[] = {cancel, timer};
  using namespace chrono;
  auto now = []() {
    return duration_cast<microseconds>(steady_clock::now().time_since_epoch())
        .count();
  };
  auto base = now() + p.delay * 1000000LL,
       end = p.limit ? base + p.limit * 1000000LL : LLONG_MAX;
  auto wait = [&](long long t) {
    if (WaitForSingleObject(cancel, 0) != WAIT_TIMEOUT)
      return false;
    auto delta = min(t, end) - now();
    if (delta > 0) {
      LARGE_INTEGER due;
      due.QuadPart = -10 * delta;
      if (!timer ||
          !SetWaitableTimer(timer, &due, 0, nullptr, nullptr, FALSE)) {
        err = 52;
        return false;
      }
      if (WaitForMultipleObjects(2, events, FALSE, INFINITE) !=
          WAIT_OBJECT_0 + 1)
        return false;
    }
    return now() < end;
  };
  auto send = [&](INPUT *a, UINT n) {
    if (testing) {
      for (UINT i = 0; i < n; i++)
        if (a[i].mi.dwFlags & (2 | 8 | 32))
          simDown++;
        else if (a[i].mi.dwFlags & (4 | 16 | 64))
          simUp++;
      return true;
    }
    if (SendInput(n, a, sizeof(INPUT)) != n) {
      err = 52;
      return false;
    }
    return true;
  };
  auto release = [&]() {
    for (int j = 0; j < 5; j++)
      if (held[j]) {
        auto i = mouse(flags[min(j, 3) * 2 + 1], j >= 3 ? j - 2 : 0);
        send(&i, 1);
        held[j] = false;
      }
  };
  for (unsigned cycle = 0; (!p.reps || cycle < unsigned(p.reps)) && wait(base);
       cycle++) {
    if (!macro) {
      if (!testing && IsWindowVisible(win) && !IsIconic(win)) {
        POINT pt;
        if (p.points.empty())
          GetCursorPos(&pt);
        else
          pt = p.points[cycle % p.points.size()];
        if (WindowFromPoint(pt) == win) {
          if (!p.points.empty()) {
            err = 76;
            break;
          }
          base = now() + 50000;
          cycle--;
          continue;
        }
      }
      INPUT a[7];
      int n = 0;
      if (!p.points.empty()) {
        auto pt = p.points[cycle % p.points.size()];
        a[n++] = screen.moveTo(pt.x, pt.y);
      }
      for (int j = 0; j <= p.type; j++) {
        a[n++] = mouse(flags[2 * p.button]);
        a[n++] = mouse(flags[2 * p.button + 1]);
      }
      if (!send(a, n)) {
        auto i = mouse(flags[2 * p.button + 1]);
        send(&i, 1);
        break;
      }
      countDone += p.type + 1;
      base += p.gap * 1000LL;
      if (base < now())
        base = now() + p.gap * 1000LL;
    } else {
      for (auto &s : p.steps) {
        if (!wait(base + s.ms * 100000LL / rates[p.speed]))
          goto finish;
        INPUT a[2] = {screen.moveTo(s.x, s.y)};
        int n = 1;
        int j = -1;
        bool down = false;
        if (s.msg == WM_MOUSEWHEEL || s.msg == WM_MOUSEHWHEEL)
          a[n++] = mouse(s.msg == WM_MOUSEWHEEL ? MOUSEEVENTF_WHEEL
                                                : MOUSEEVENTF_HWHEEL,
                         s.data);
        else if (s.msg != WM_MOUSEMOVE) {
          j = s.msg >= WM_XBUTTONDOWN
                  ? 2 + s.data
                  : (s.msg >= WM_MBUTTONDOWN
                         ? 2
                         : (s.msg >= WM_RBUTTONDOWN ? 1 : 0));
          down = s.msg == WM_LBUTTONDOWN || s.msg == WM_RBUTTONDOWN ||
                 s.msg == WM_MBUTTONDOWN || s.msg == WM_XBUTTONDOWN;
          a[n++] = mouse(flags[min(j, 3) * 2 + !down], j >= 3 ? s.data : 0);
        }
        if (!testing && IsWindowVisible(win) && !IsIconic(win) &&
            WindowFromPoint(POINT{s.x, s.y}) == win && s.msg != WM_MOUSEMOVE) {
          err = 76;
          goto finish;
        }
        if (!send(a, n))
          goto finish;
        if (j >= 0)
          held[j] = down;
      }
      release();
      countDone++;
      base = now() + max(1, p.pause) * 1000LL;
    }
  }
finish:
  release();
  if (timer)
    CloseHandle(timer);
  if (win)
    PostMessage(win, done, err, 0);
}
LRESULT CALLBACK capture(int code, WPARAM msg, LPARAM lp) {
  if (code == HC_ACTION && mode == 2 && validMsg((int)msg)) {
    auto &s = *(MSLLHOOKSTRUCT *)lp;
    int ms = int(GetTickCount64() - startTime);
    if (ms >= 900000 || p.steps.size() >= 150000)
      PostMessage(win, done, 54, 0);
    else if (!(s.flags & LLMHF_INJECTED) &&
             (msg != WM_MOUSEMOVE || p.steps.empty() ||
              ms - p.steps.back().ms >= 8))
      p.steps.push_back(
          {ms, s.pt.x, s.pt.y, int(msg), short(HIWORD(s.mouseData))});
  }
  return CallNextHookEx(nullptr, code, msg, lp);
}
void stop() {
  MSG pending;
  while (PeekMessage(&pending, win, done, done, PM_REMOVE)) {
  };
  if (mode == 2) {
    UnhookWindowsHookEx(hook);
    hook = nullptr;
    if (!p.steps.empty()) {
      int t = p.steps.front().ms;
      for (auto &a : p.steps)
        a.ms -= t;
    }
  }
  if (worker.joinable()) {
    SetEvent(cancel);
    worker.join();
    while (PeekMessage(&pending, win, done, done, PM_REMOVE)) {
    }
  }
  mode = 0;
  pick = false;
  KillTimer(win, 1);
  UnregisterHotKey(win, 3);
  UnregisterHotKey(win, 4);
  paint();
}
void start(bool rec) {
  if (mode || pick) {
    stop();
    return;
  }
  if (!rec && tab == 1 && p.steps.empty()) {
    tell(45);
    return;
  }
  if (!testing && !rec) {
    auto outside = [](int x, int y) {
      return !MonitorFromPoint({x, y}, MONITOR_DEFAULTTONULL);
    };
    if (tab == 1) {
      for (const auto &a : p.steps)
        if (outside(a.x, a.y)) {
          tell(82);
          return;
        }
    } else
      for (auto pt : p.points)
        if (outside(pt.x, pt.y)) {
          tell(82);
          return;
        }
  }
  if (rec && !p.steps.empty() &&
      MessageBox(win, T(53).c_str(), L"Ritavo", MB_YESNO | MB_DEFBUTTON2) !=
          IDYES)
    return;
  if (!RegisterHotKey(win, 3, MOD_NOREPEAT, VK_ESCAPE)) {
    tell(44);
    return;
  }
  notice = -1;
  countDone = 0;
  startTime = GetTickCount64();
  if (rec) {
    lastTab = 1;
    tab = 1;
    hook = SetWindowsHookEx(WH_MOUSE_LL, capture, GetModuleHandle(nullptr), 0);
    if (!hook) {
      stop();
      tell(52);
      return;
    }
    p.steps.clear();
    mode = 2;
  } else {
    ResetEvent(cancel);
    mode = 1;
    try {
      worker = thread(run, tab == 1);
    } catch (...) {
      stop();
      tell(52);
      return;
    }
  }
  SetTimer(win, 1, 125, nullptr);
  paint();
}
wstring keyName() {
  wstring name;
  if (mods & MOD_CONTROL)
    name += L"Ctrl+";
  if (mods & MOD_ALT)
    name += L"Alt+";
  if (mods & MOD_SHIFT)
    name += L"Shift+";
  if (key >= VK_F1 && key <= VK_F24)
    return name + L"F" + num(key - VK_F1 + 1);
  if ((key >= 'A' && key <= 'Z') || (key >= '0' && key <= '9'))
    return name + wchar_t(key);
  UINT sc = MapVirtualKey(key, MAPVK_VK_TO_VSC_EX);
  wchar_t label[64] = {};
  if (GetKeyNameTextW(((sc & 255) << 16) | ((sc & 0xff00) ? 1 << 24 : 0), label,
                      64))
    return name + label;
  return name + L"VK " + num(key);
}
bool allowed(int k, int m) {
  return k >= 8 && k < 255 && !(m & ~7) && k != VK_ESCAPE && k != VK_F12 &&
         k != VK_LWIN && k != VK_RWIN && k != VK_CONTROL && k != VK_SHIFT &&
         k != VK_MENU && !(k >= VK_LSHIFT && k <= VK_RMENU) &&
         !(m == 0 && (k == VK_F7 || k == VK_F8)) &&
         !(m == MOD_ALT && (k == VK_F4 || k == VK_TAB)) && k != VK_PROCESSKEY &&
         k != VK_PACKET;
}
struct Hit {
  int id, x, y, w, h;
};
vector<Hit> hits;
int hit(int x, int y) {
  for (auto a : hits)
    if (x >= a.x && y >= a.y && x < a.x + a.w && y < a.y + a.h)
      return a.id;
  return -1;
}
wstring decimal(double n) {
  wchar_t b[40];
  swprintf_s(b, L"%.2f", n);
  wstring s = b;
  while (s.back() == L'0')
    s.pop_back();
  if (s.back() == L'.')
    s.pop_back();
  if (lang == 0)
    replace(s.begin(), s.end(), L'.', L',');
  return s;
}
void draw(Graphics &g) {
  hits.clear();
  g.ScaleTransform(scale, scale);
  g.SetSmoothingMode(SmoothingModeAntiAlias);
  g.SetTextRenderingHint(TextRenderingHintClearTypeGridFit);
  int bg = dark ? 0x121211 : 0xf2f0eb, card = dark ? 0x20201f : 0xfffefa,
      ink = dark ? 0xf5f3ee : 0x181817, muted = dark ? 0xbdbbb5 : 0x605e59,
      chip = dark ? 0x30302e : 0xeeece7, accent = dark ? 0xf7f5ee : 0x191917,
      line = dark ? 0x41413d : 0xdedbd4;
  auto C = [](int c) {
    return Color(255, (c >> 16) & 255, (c >> 8) & 255, c & 255);
  };
  g.Clear(C(bg));
  auto box = [&](int x, int y, int w, int h, int r, int c, int other = -1,
                 bool outline = false) {
    GraphicsPath path;
    int d = r * 2;
    path.AddArc(x, y, d, d, 180, 90);
    path.AddArc(x + w - d, y, d, d, 270, 90);
    path.AddArc(x + w - d, y + h - d, d, d, 0, 90);
    path.AddArc(x, y + h - d, d, d, 90, 90);
    path.CloseFigure();
    if (outline) {
      Pen pen(C(c), 2);
      g.DrawPath(&pen, &path);
    } else if (other >= 0) {
      LinearGradientBrush b(Point(x, y), Point(x + w, y + h), C(c), C(other));
      g.FillPath(&b, &path);
    } else {
      SolidBrush b(C(c));
      g.FillPath(&b, &path);
    }
  };
  auto txt = [&](wstring s, int x, int y, int w, int h, int size, int color,
                 int align = 0, bool bold = false, bool icon = false) {
    Font f(icon   ? L"Segoe MDL2 Assets"
           : bold ? L"Segoe UI Semibold"
                  : L"Segoe UI",
           float(size), FontStyleRegular, UnitPixel);
    StringFormat sf;
    sf.SetAlignment(StringAlignment(align));
    sf.SetLineAlignment(StringAlignmentCenter);
    sf.SetFormatFlags(StringFormatFlagsNoWrap);
    sf.SetTrimming(StringTrimmingEllipsisCharacter);
    SolidBrush b(C(color));
    g.DrawString(s.c_str(), -1, &f,
                 RectF(float(x), float(y), float(w), float(h)), &sf, &b);
  };
  auto active = [&](int id) {
    return (!mode && !pick) || id == 90 || id >= 95;
  };
  auto add = [&](int id, int x, int y, int w, int h) {
    if (active(id)) {
      hits.push_back({id, x, y, w, h});
      if (focus == id)
        box(x - 2, y - 2, w + 4, h + 4, 12, accent, -1, true);
    }
  };
  auto btn = [&](int id, int x, int y, int w, int h, wstring s,
                 bool icon = false, bool sel = false) {
    box(x, y, w, h, min(13, h / 2),
        sel                         ? (dark ? 0xeeece4 : 0x252524)
        : hover == id && active(id) ? line
                                    : chip);
    txt(s, x, y, w, h, icon ? 16 : 14, sel ? bg : ink, 1, true, icon);
    add(id, x, y, w, h);
  };
  auto value = [&](int id, wstring s) {
    return edit == id ? buffer + L"|" : s;
  };
  auto row = [&](int y, int label) {
    txt(T(label), 42, y, 202, 56, 15, ink, 0, true);
    if (y != 478 && y != 257 && y != 441) {
      Pen pen(C(line), 1);
      g.DrawLine(&pen, 42, y + 56, 454, y + 56);
    }
  };
  auto field = [&](int id, int y, wstring s) {
    btn(id, 253, y + 9, 201, 38, value(id, s), false, edit == id);
  };
  auto options = [&](int id, int y, int name, int selected) {
    for (int i = 0; i < 3; i++)
      btn(id + i, 253 + i * 68, y + 9, 64, 38, T(name + i), false,
          i == selected);
  };
  auto group = [&](int y, int h) { box(24, y, 448, h, 22, card); };
  box(24, 19, 40, 40, 11, 0x1b1b1b);
  box(24, 19, 40, 40, 11, 0x454543, -1, true);
  SolidBrush dot(C(0xf5f3ee));
  g.FillEllipse(&dot, 41, 36, 6, 6);
  Pen ring(C(0xf5f3ee), 1.6f);
  ring.SetLineCap(LineCapRound, LineCapRound, DashCapRound);
  for (int k = 0; k < 3; k++)
    for (int i = 0; i < 4; i++) {
      float r = 6.2f + 3.7f * k, a = i % 2 ? float(15 + 7 * k) : 39.f;
      g.DrawArc(&ring, 44.f - r, 39.f - r, 2 * r, 2 * r, 90.f * i - a, 2 * a);
    }
  txt(L"Ritavo", 74, 15, 130, 46, 24, ink, 0, true);
  int state =
      mode == 2 ? 5
      : mode == 1
          ? (GetTickCount64() - startTime < ULONGLONG(p.delay) * 1000 ? 72 : 4)
          : 3;
  int tint = mode == 2 ? 0xc88876 : dark ? 0xc7c3b8 : 0x58554d;
  box(209, 23, 143, 32, 16, card);
  box(222, 35, 8, 8, 4, tint);
  txt(T(state), 237, 23, 110, 32, 13, tint, 0, true);
  txt(L"\xE921", 377, 18, 44, 40, 14, muted, 1, false, true);
  add(95, 377, 18, 44, 40);
  if (hover == 96)
    box(425, 18, 46, 40, 12, 0x87493e);
  txt(L"\xE8BB", 425, 18, 46, 40, 14, hover == 96 ? 0xfffefa : muted, 1, false,
      true);
  add(96, 425, 18, 46, 40);
  box(24, 77, 448, 50, 18, card);
  for (int i = 0; i < 3; i++) {
    int x = 29 + i * 147;
    if (i == tab || hover == i)
      box(x, 82, 144, 40, 14, i == tab ? chip : line);
    txt(i == 0   ? L"\xE962"
        : i == 1 ? L"\xE768"
                 : L"\xE713",
        x + 12, 82, 30, 40, 16, i == tab ? accent : muted, 1, false, true);
    txt(T(i), x + 43, 82, 99, 40, 15, i == tab ? ink : muted, 0, true);
    add(i, x, 82, 144, 40);
  }
  if (tab < 2) {
    box(24, 145, 448, 150, 24, 0x292927, 0x383835);
    txt(T(tab ? 27 : 6), 44, 155, 250, 32, 15, 0xdedbd3, 0, true);
    if (tab == 1 && !p.steps.empty() && !mode) {
      txt(L"\xE74D", 412, 149, 46, 42, 16, 0xfffefa, 1, false, true);
      add(33, 412, 149, 46, 42);
    }
    if (!tab) {
      txt(value(10, num(p.gap)) + L" ms", 41, 182, 271, 63, 39, 0xfffefa, 0,
          true);
      add(10, 42, 186, 255, 56);
      txt(mode
              ? num(countDone) + L" " + T(59)
              : T(7) + L"  " + decimal(1000.0 * (1 + p.type) / p.gap) + L" CPS",
          45, 246, 270, 32, 14, 0xdedbd3);
      for (int i = 0; i < 2; i++) {
        int x = 338 + 56 * i;
        box(x, 193, 48, 48, 24, hover == 11 + i ? 0x66655f : 0x4a4a46);
        txt(i ? L"+" : L"−", x, 190, 48, 50, 26, 0xfffefa, 1);
        add(11 + i, x, 193, 48, 48);
      }
    } else {
      int ms = mode == 2         ? int(GetTickCount64() - startTime)
               : p.steps.empty() ? 0
                                 : p.steps.back().ms;
      txt(decimal(ms / 1000.) + L" " + T(61), 41, 182, 243, 60, 35, 0xfffefa, 0,
          true);
      txt(p.steps.empty() ? T(67) : num(int(p.steps.size())) + L" " + T(47), 45,
          244, 236, 32, 14, 0xdedbd3);
      for (int j = 0; j < 32; j++) {
        int h = 5;
        if (!p.steps.empty()) {
          auto a = p.steps[j * p.steps.size() / 32];
          h += abs(a.x % 31 + a.y % 29) % 52;
        }
        box(283 + 5 * j, 217 - h / 2, 3, h, 1, 0xd2cfc5);
      }
    }
    group(310, 224);
    if (!tab) {
      row(310, 8);
      options(20, 310, 9, p.button);
      row(366, 12);
      options(23, 366, 13, p.type);
      row(422, 16);
      field(26, 422, p.reps ? num(p.reps) : T(17));
      row(478, 18);
      txt(p.points.empty() ? T(19) : num(int(p.points.size())) + L" " + T(48),
          113, 478, 125, 56, 13, muted);
      btn(27, 253, 487, 151, 38, L"+  " + T(20));
      btn(28, 411, 487, 43, 38, L"\xE74D", true);
    } else {
      row(310, 27);
      btn(30, 253, 319, 201, 38, L"●   " + T(29), false, true);
      row(366, 31);
      field(31, 366, decimal(rates[p.speed] / 100.) + L" ×");
      row(422, 16);
      field(26, 422, p.reps ? num(p.reps) : T(17));
      row(478, 32);
      field(32, 478, num(p.pause) + L" ms");
    }
  } else {
    group(145, 168);
    row(145, 34);
    field(40, 145, wstring(languages[lang]) + L"   ▾");
    row(201, 35);
    btn(41, 253, 210, 97, 38, T(36), false, dark);
    btn(42, 357, 210, 97, 38, T(37), false, !dark);
    row(257, 38);
    field(43, 257, binding ? T(78) : keyName() + (hot ? L"" : L"  !"));
    group(329, 168);
    row(329, 50);
    txt(recordHot ? L"F7" : T(44), 245, 329, 200, 56, 15, muted, 2, true);
    row(385, 39);
    field(44, 385, num(p.delay) + L" " + T(61));
    row(441, 40);
    field(45, 441, p.limit ? num(p.limit) + L" " + T(61) : T(41));
    txt(L"Ritavo    1.3.1", 24, 501, 448, 38, 13, muted, 1);
  }
  if (tab == 2 && !mode) {
    btn(51, 24, 555, 217, 56, T(42) + L"  ·  " + T(26));
    btn(52, 255, 555, 217, 56, T(42) + L"  ·  " + T(25), false, true);
  } else {
    bool on = mode || pick;
    int fg = on ? 0xfffefa : bg;
    box(24, 555, 448, 56, 20,
        on            ? 0x80463c
        : hover == 90 ? (dark ? 0xd7d4cb : 0x393935)
                      : ink);
    txt(on ? L"\xE71A" : L"\xE768", 50, 555, 38, 56, 18, fg, 1, false, true);
    txt(T(pick        ? 49
          : mode == 2 ? 30
          : mode      ? 23
          : tab       ? 33
                      : 22),
        146, 555, 180, 56, 18, fg, 1, true);
    int kw = binding || keyName().size() > 7 ? 134
             : keyName().size() > 3          ? 92
                                             : 62;
    if (!on) {
      box(460 - kw, 565, kw, 36, 11,
          hover == 43 ? (dark ? 0xd1cdc3 : 0x55554f)
                      : (dark ? 0xe0ddd5 : 0x3b3b38));
      add(43, 460 - kw, 565, kw, 36);
    }
    txt(binding     ? T(78)
        : pick      ? L"Esc"
        : mode == 2 ? (recordHot ? L"F7" : L"Esc")
        : hot       ? keyName()
                    : L"",
        on ? 327 : 460 - kw, 555, on ? 134 : kw, 56, 13, fg, 1, true);
    add(90, 24, 555, 448, 56);
  }
  wstring hint = binding       ? T(79)
                 : pick        ? T(43)
                 : notice >= 0 ? T(notice)
                 : edit == 26  ? T(60)
                 : edit == 45  ? L"0 = " + T(41)
                 : edit >= 0   ? L"Enter   /   Esc"
                 : mode        ? T(24) + L"  ·  Esc"
                 : tab == 1    ? T(71) + (recordHot ? L"  ·  F7" : L"")
                 : tab == 2    ? T(24) + L"  ·  Esc"
                               : T(75);
  if (mode == 1 && tab == 1)
    hint = num(countDone) + L"  ·  " + T(16) + L"     /     Esc  ·  " + T(23);
  txt(hint, 12, 617, 472, 39, 13, notice >= 0 || pick ? accent : muted, 1);
}
void hotkeys() {
  UnregisterHotKey(win, 1);
  hot = !!RegisterHotKey(win, 1, MOD_NOREPEAT | mods, key);
  if (!hot)
    tell(73);
}
void endBinding(int k = 0, int m = 0) {
  if (!binding)
    return;
  binding = false;
  if (k && allowed(k, m) && RegisterHotKey(win, 1, MOD_NOREPEAT | m, k)) {
    key = k;
    mods = m;
    hot = true;
    tell(80);
  } else {
    hotkeys();
    if (k)
      tell(81);
  }
  paint();
}
void commit() {
  if (edit >= 0 && !buffer.empty()) {
    int n = _wtoi(buffer.c_str());
    switch (edit) {
    case 10:
      p.gap = clamp(n, 1, 60000);
      break;
    case 26:
      p.reps = min(n, 999999);
      break;
    case 32:
      p.pause = min(n, 60000);
      break;
    case 44:
      p.delay = min(n, 60);
      break;
    case 45:
      p.limit = min(n, 86400);
      break;
    }
  }
  edit = -1;
  buffer.clear();
  paint();
}
int menu(vector<wstring> items, int sel) {
  HMENU m = CreatePopupMenu();
  int i = 0;
  for (auto &s : items) {
    AppendMenu(m, i == sel ? MF_CHECKED : 0, i + 1, s.c_str());
    i++;
  }
  POINT pt;
  GetCursorPos(&pt);
  int v = TrackPopupMenu(m, TPM_RETURNCMD, pt.x, pt.y, 0, win, nullptr);
  DestroyMenu(m);
  return v - 1;
}
bool modal = false;
void file(bool writing) {
  wchar_t name[MAX_PATH] = L"";
  OPENFILENAME o{sizeof(o)};
  o.hwndOwner = win;
  o.lpstrFilter = !writing
                      ? L"Ritavo (*.ritavo; *.vellune)\0*.ritavo;*.vellune\0"
                      : L"Ritavo (*.ritavo)\0*.ritavo\0";
  o.lpstrDefExt = L"ritavo";
  o.lpstrFile = name;
  o.nMaxFile = MAX_PATH;
  o.Flags = OFN_NOCHANGEDIR | OFN_PATHMUSTEXIST |
            (writing ? OFN_OVERWRITEPROMPT : OFN_FILEMUSTEXIST);
  if (writing) {
    if (GetSaveFileName(&o))
      tell(_wcsicmp(fs::path(name).extension().c_str(), L".ritavo") == 0 &&
                   save(name)
               ? 55
               : 46);
  } else if (GetOpenFileName(&o) &&
             (p.steps.empty() || MessageBox(win, T(70).c_str(), L"Ritavo",
                                            MB_YESNO | MB_DEFBUTTON2) == IDYES))
    tell(load(name) ? 56 : 46);
}
void action(int id) {
  if (modal)
    return;
  if (binding) {
    endBinding();
    if (id < 95)
      return;
  }
  modal = true;
  commit();
  notice = -1;
  if (id == 95)
    minimize();
  else if (id == 96)
    PostMessage(win, WM_CLOSE, 0, 0);
  else if (id == 90) {
    if (mode || pick)
      stop();
    else if (tab != 2)
      start(false);
  } else if (id == 30) {
    if (mode == 2)
      stop();
    else if (!mode && !pick)
      start(true);
  } else if (!mode && !pick) {
    if (id >= 0 && id < 3) {
      tab = id;
      if (id < 2)
        lastTab = id;
      focus = -1;
    }
    if (id == 10 || id == 26 || id == 32 || id == 44 || id == 45)
      edit = id;
    if (id == 11 || id == 12)
      p.gap = clamp(p.gap + (id == 11 ? -1 : 1), 1, 60000);
    if (id >= 20 && id < 23)
      p.button = id - 20;
    if (id >= 23 && id < 26)
      p.type = id - 23;
    if (id == 27 && p.points.size() >= 256)
      tell(74);
    else if (id == 27) {
      if (RegisterHotKey(win, 4, MOD_NOREPEAT, VK_F8) &&
          RegisterHotKey(win, 3, MOD_NOREPEAT, VK_ESCAPE))
        pick = true;
      else {
        stop();
        tell(44);
      }
    }
    if (id == 28 && !p.points.empty()) {
      int n = menu({T(66), T(21)}, -1);
      if (n == 0)
        p.points.pop_back();
      if (n == 1)
        p.points.clear();
    }
    if (id == 33 && MessageBox(win, T(77).c_str(), L"Ritavo",
                               MB_YESNO | MB_DEFBUTTON2) == IDYES)
      p.steps.clear();
    if (id == 31) {
      vector<wstring> a;
      for (int v : rates)
        a.push_back(decimal(v / 100.) + L" ×");
      int n = menu(a, p.speed);
      if (n >= 0)
        p.speed = n;
    }
    if (id == 40) {
      int n = menu(vector<wstring>(begin(languages), end(languages)), lang);
      if (n >= 0)
        lang = n;
    }
    if (id == 41 || id == 42)
      dark = id == 41;
    if (id == 43) {
      binding = true;
      UnregisterHotKey(win, 1);
      hot = false;
    }
    if (id == 51 || id == 52)
      file(id == 52);
  }
  modal = false;
  paint();
}
void sizeWindow(int x, int y, UINT dpi) {
  RECT work;
  MONITORINFO mi{sizeof(mi)};
  GetMonitorInfo(MonitorFromPoint({x, y}, MONITOR_DEFAULTTONEAREST), &mi);
  work = mi.rcWork;
  scale = min(dpi / 96.f, min((work.bottom - work.top - 12.f) / H,
                              (work.right - work.left - 12.f) / W));
  int w = lround(W * scale), h = lround(H * scale);
  if (x == 0 && y == 0) {
    x = (work.left + work.right - w) / 2;
    y = (work.top + work.bottom - h) / 2;
  }
  SetWindowPos(win, nullptr, x, y, w, h, SWP_NOZORDER | SWP_NOACTIVATE);
}
LRESULT CALLBACK proc(HWND h, UINT msg, WPARAM wp, LPARAM lp) {
  auto target = [&]() {
    return hit(int(GET_X_LPARAM(lp) / scale), int(GET_Y_LPARAM(lp) / scale));
  };
  switch (msg) {
  case WM_DPICHANGED:
    if (win) {
      auto r = (RECT *)lp;
      sizeWindow(r->left, r->top, HIWORD(wp));
    }
    return 0;
  case WM_ERASEBKGND:
    return 1;
  case WM_PAINT: {
    PAINTSTRUCT ps;
    HDC dc = BeginPaint(h, &ps);
    if (!IsIconic(h)) {
      Bitmap b(int(W * scale) + 1, int(H * scale) + 1, PixelFormat32bppRGB);
      {
        Graphics g(&b);
        draw(g);
      }
      Graphics out(dc);
      out.DrawImage(&b, 0, 0);
    }
    EndPaint(h, &ps);
    return 0;
  }
  case WM_MOUSEMOVE: {
    int n = target();
    if (n != hover) {
      hover = n;
      paint();
    }
    SetCursor(LoadCursor(nullptr, n >= 0 ? IDC_HAND : IDC_ARROW));
    TRACKMOUSEEVENT e{sizeof(e), TME_LEAVE, h, 0};
    TrackMouseEvent(&e);
    return 0;
  }
  case WM_MOUSELEAVE:
    hover = -1;
    paint();
    return 0;
  case WM_LBUTTONDOWN: {
    int id = target();
    focus = -1;
    if (id < 0 && GET_Y_LPARAM(lp) < 70 * scale) {
      SendMessage(h, WM_NCLBUTTONDOWN, HTCAPTION, lp);
      return 0;
    }
    if (mode == 2 && id == 90 && !p.steps.empty() &&
        p.steps.back().msg == WM_LBUTTONDOWN)
      p.steps.pop_back();
    action(id);
    return 0;
  }
  case WM_KILLFOCUS:
    if (binding)
      endBinding();
    return 0;
  case WM_SYSKEYDOWN:
  case WM_KEYDOWN:
    if (binding) {
      if (lp & (1LL << 30))
        return 0;
      if (wp == VK_ESCAPE) {
        endBinding();
        return 0;
      }
      if (wp == VK_CONTROL || wp == VK_SHIFT || wp == VK_MENU ||
          wp == VK_LWIN || wp == VK_RWIN)
        return 0;
      if (wp == VK_F4 && msg == WM_SYSKEYDOWN)
        return DefWindowProc(h, msg, wp, lp);
      int m = (GetKeyState(VK_CONTROL) < 0 ? MOD_CONTROL : 0) |
              (GetKeyState(VK_SHIFT) < 0 ? MOD_SHIFT : 0) |
              (GetKeyState(VK_MENU) < 0 ? MOD_ALT : 0);
      endBinding(int(wp), m);
      return 0;
    }
    if (msg == WM_SYSKEYDOWN)
      return DefWindowProc(h, msg, wp, lp);
    goto normalKey;
  case WM_CHAR:
    if (edit >= 0 && wp >= '0' && wp <= '9' && buffer.size() < 6) {
      buffer += wchar_t(wp);
      paint();
    }
    return 0;
  normalKey:
    if (wp == VK_ESCAPE) {
      edit = -1;
      buffer.clear();
      stop();
    }
    if (wp == VK_BACK && edit >= 0 && !buffer.empty()) {
      buffer.pop_back();
      paint();
    }
    if (wp == VK_RETURN || wp == VK_SPACE) {
      if (edit >= 0)
        commit();
      else if (focus >= 0 && !(lp & (1LL << 30)))
        action(focus);
    }
    if (wp == VK_TAB && !hits.empty()) {
      commit();
      int i = 0, n = int(hits.size());
      while (i < n && hits[i].id != focus)
        i++;
      focus =
          hits[i == n
                   ? 0
                   : (i + ((GetKeyState(VK_SHIFT) & 0x8000) ? n - 1 : 1)) % n]
              .id;
      paint();
    }
    return 0;
  case WM_HOTKEY:
    if (binding) {
      endBinding(-1);
      return 0;
    }
    if (modal)
      return 0;
    if (wp == 3)
      stop();
    else if (wp == 4 && pick) {
      POINT a;
      GetCursorPos(&a);
      p.points.push_back(a);
      stop();
    } else if (wp == 2)
      action(30);
    else if (wp == 1 && hot) {
      if (tab == 2 && !mode)
        tab = lastTab;
      action(90);
    }
    return 0;
  case WM_TIMER:
    if (mode == 2 && GetTickCount64() - startTime >= 900000) {
      stop();
      tell(54);
    }
    if (wp == 2) {
      notice = -1;
      KillTimer(h, 2);
    }
    if (IsWindowVisible(h) && !IsIconic(h))
      paint();
    return 0;
  case done:
    if (mode) {
      stop();
      tell(int(wp));
    }
    return 0;
  case WM_CLOSE:
    binding = false;
    UnregisterHotKey(win, 1);
    UnregisterHotKey(win, 2);
    stop();
    commit();
    if (!testing) {
      ofstream(dir / L"prefs.txt")
          << lang << " " << dark << " " << key << " " << mods;
      if (!save(dir / L"last.ritavo"))
        MessageBox(h, T(46).c_str(), L"Ritavo", MB_OK);
    }
    DestroyWindow(h);
    return 0;
  case WM_APP + 5:
    restore();
    return 0;
  case WM_DESTROY:
    for (int i = 1; i <= 4; i++)
      UnregisterHotKey(win, i);
    PostQuitMessage(0);
    return 0;
  }
  return DefWindowProc(h, msg, wp, lp);
}
#ifdef RITAVO_TEST
int test() {
  testing = true;
  scale = 1;
  hot = recordHot = true;
  CLSID png = {
      0x557cf406, 0x1a04, 0x11d3, {0x9a, 0x73, 0, 0, 0xf8, 0x1e, 0xf3, 0x2e}};
  for (int i = 0; i < 12; i++) {
    tab = i % 3;
    dark = i % 6 < 3;
    lang = (i / 3) % 2 ^ (i >= 6);
    Bitmap b(W, H, PixelFormat32bppRGB);
    {
      Graphics g(&b);
      draw(g);
    }
    if (b.Save((num(i) + L".png").c_str(), &png) != Ok)
      return 2;
    if (tab < 2 && hit(430, 583) != 43)
      return 27;
    if (hit(200, 584) != (tab == 2 ? 51 : 90))
      return 3;
  }
  action(0);
  action(21);
  action(24);
  action(10);
  buffer = L"2";
  commit();
  p.reps = 3;
  p.points.push_back({10, 10});
  p.steps = {{0, 10, 10, WM_LBUTTONDOWN, 0},
             {8, 22, 22, WM_MOUSEMOVE, 0},
             {18, 22, 22, WM_LBUTTONUP, 0}};
  if (!save(L"test.ritavo"))
    return 4;
  ofstream(L"legacy.vellune") << "VELLUNE1 75 0 0 5 2 500 0 0 0 0\n";
  if (!load(L"legacy.vellune") || p.gap != 75 || p.reps != 5)
    return 28;
  p = {};
  if (!load(L"test.ritavo") || p.button != 1 || p.steps.size() != 3 ||
      p.gap != 2)
    return 5;
  run(false);
  if (countDone != 6 || simDown != 6 || simUp != 6)
    return 6;
  countDone = 0;
  p.pause = 1;
  run(true);
  if (countDone != 3 || simDown != 9 || simUp != 9)
    return 7;
  SetEvent(cancel);
  run(true);
  if (countDone != 3)
    return 8;
  ofstream(L"bad.ritavo") << "RITAVO1 0";
  ofstream(L"oversize.ritavo") << "RITAVO1 100 0 0 1 2 500 0 0 0 150001";
  if (load(L"oversize.ritavo"))
    return 29;
  ofstream(L"trailing.ritavo") << "RITAVO1 100 0 0 1 2 500 0 0 0 0 junk";
  if (load(L"trailing.ritavo"))
    return 30;
  if (load(L"bad.ritavo"))
    return 9;
  return 0;
}
#endif
int WINAPI wWinMain(HINSTANCE instance, HINSTANCE, LPWSTR args, int) {
  SetDefaultDllDirectories(LOAD_LIBRARY_SEARCH_SYSTEM32);
  SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);
  ULONG_PTR token;
  GdiplusStartupInput input;
  if (GdiplusStartup(&token, &input, nullptr) != Ok)
    return 1;
  cancel = CreateEvent(nullptr, TRUE, FALSE, nullptr);
#ifdef RITAVO_TEST
  if (wstring(args) == L"--self-test")
    return test();
  testing = wstring(args) == L"--window-test";
#endif
  HANDLE lock = CreateMutex(nullptr, FALSE, L"Local\\RitavoApp1");
  if (GetLastError() == ERROR_ALREADY_EXISTS) {
    HWND a = FindWindow(L"RitavoWindow", nullptr);
    if (a) {
      PostMessage(a, WM_APP + 5, 0, 0);
    }
    return 0;
  }
  wchar_t path[MAX_PATH];
  if (FAILED(SHGetFolderPath(nullptr, CSIDL_LOCAL_APPDATA, nullptr, 0, path)))
    return 1;
  dir = fs::path(path) / L"Ritavo";
  error_code ec;
  fs::create_directories(dir, ec);
  auto detect = [](LANGID id) {
    for (int i = 0; i < int(size(languageIds)); i++)
      if (languageIds[i] == PRIMARYLANGID(id))
        return i;
    return 1;
  };
  lang = detect(GetUserDefaultUILanguage());
  if (!testing) {
    auto oldDir = fs::path(path) / L"Vellune";
    if (!fs::exists(dir / L"prefs.txt", ec)) {
      fs::copy_file(oldDir / L"prefs.txt", dir / L"prefs.txt",
                    fs::copy_options::none, ec);
      fs::copy_file(oldDir / L"last.vellune", dir / L"last.ritavo",
                    fs::copy_options::none, ec);
    }
    ifstream prefs(dir / L"prefs.txt");
    if (prefs >> lang >> dark >> key) {
      if (!(prefs >> mods)) {
        key = (key >= 1 && key <= 11) ? VK_F1 + key - 1 : VK_F9;
        mods = 0;
      }
    }
    if (unsigned(lang) >= size(languages))
      lang = detect(GetUserDefaultUILanguage());
    if (!allowed(key, mods)) {
      key = VK_F9;
      mods = 0;
    }
  }
  if (!testing)
    load(dir / L"last.ritavo");
  WNDCLASS wc{};
  wc.lpszClassName = L"RitavoWindow";
  wc.hInstance = instance;
  wc.lpfnWndProc = proc;
  wc.hCursor = LoadCursor(nullptr, IDC_ARROW);
  wc.hIcon = LoadIcon(instance, MAKEINTRESOURCE(1));
  RegisterClass(&wc);
  win = CreateWindowEx(WS_EX_APPWINDOW, wc.lpszClassName, L"Ritavo",
                       WS_POPUP | WS_MINIMIZEBOX | WS_SYSMENU, 0, 0, W, H,
                       nullptr, nullptr, instance, nullptr);
  if (!win)
    return 1;
  sizeWindow(0, 0, GetDpiForWindow(win));
  int round = 2;
  DwmSetWindowAttribute(win, 33, &round, sizeof(round));
  hotkeys();
  recordHot = !!RegisterHotKey(win, 2, MOD_NOREPEAT, VK_F7);
  ShowWindow(win, testing ? SW_SHOWNOACTIVATE : SW_SHOW);
  MSG m;
#ifdef RITAVO_TEST
  if (testing) {
    UpdateWindow(win);
    if (!hot)
      return 11;
    p.reps = 3;
    p.gap = 5;
    for (int i = 0; i < 2; i++) {
      SendMessage(win, WM_HOTKEY, 1, 0);
      if (mode != 1)
        return 12;
      while (mode && GetMessage(&m, nullptr, 0, 0) > 0)
        DispatchMessage(&m);
      if (countDone != 3)
        return 13;
    }
    SendMessage(win, WM_HOTKEY, 2, 0);
    if (mode != 2)
      return 14;
    SendMessage(win, WM_HOTKEY, 3, 0);
    if (mode != 0 || hook)
      return 15;
    action(27);
    if (!pick)
      return 16;
    SendMessage(win, WM_HOTKEY, 4, 0);
    if (p.points.size() != 1)
      return 17;
    action(95);
    if (!IsIconic(win) || !IsWindowVisible(win) ||
        !(GetWindowLongPtr(win, GWL_EXSTYLE) & WS_EX_APPWINDOW))
      return 18;
    restore();
    if (IsIconic(win) || !IsWindowVisible(win))
      return 19;
    action(2);
    action(43);
    SendMessage(win, WM_KEYDOWN, VK_F10, 0);
    if (binding || key != VK_F10 || !hot)
      return 20;
    if (RegisterHotKey(nullptr, 101, MOD_NOREPEAT, VK_F10))
      return 21;
    action(43);
    SendMessage(win, WM_KEYDOWN, VK_ESCAPE, 0);
    if (key != VK_F10 || !hot)
      return 22;
    action(43);
    endBinding(VK_F7, 0);
    if (key != VK_F10 || !hot)
      return 23;
    action(43);
    endBinding('J', MOD_CONTROL | MOD_SHIFT);
    if (key != 'J' || !hot || mods != (MOD_CONTROL | MOD_SHIFT))
      return 24;

    SendMessage(win, WM_CLOSE, 0, 0);
    if (!RegisterHotKey(nullptr, 102, MOD_NOREPEAT | mods, key))
      return 25;
    UnregisterHotKey(nullptr, 102);
  }
#endif
  while (GetMessage(&m, nullptr, 0, 0) > 0) {
    TranslateMessage(&m);
    DispatchMessage(&m);
  }
  CloseHandle(cancel);
  CloseHandle(lock);
  GdiplusShutdown(token);
  return 0;
}
