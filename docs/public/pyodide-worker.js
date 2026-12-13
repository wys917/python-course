// 在后台线程里运行学生代码，避免死循环卡住页面。
// 主线程如果等不到结果，会直接结束这个 Worker 再新建一个。
// Pyodide 314 只支持模块 Worker，所以主线程用 { type: 'module' } 创建本文件。
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v314.0.7/full/'

let ready = null

function load() {
  if (!ready) {
    ready = (async () => {
      const { loadPyodide } = await import(PYODIDE_URL + 'pyodide.mjs')
      const py = await loadPyodide({ indexURL: PYODIDE_URL })
      py.runPython(`
import sys, io, builtins, traceback

def __run_case(code, stdin):
    lines = stdin.split('\\n')
    if lines and lines[-1] == '':
        lines.pop()
    it = iter(lines)
    def fake_input(prompt=''):
        try:
            return next(it)
        except StopIteration:
            raise EOFError('EOF when reading a line') from None
    out = io.StringIO()
    old_out, old_in = sys.stdout, sys.stdin
    sys.stdout = out
    sys.stdin = io.StringIO(stdin)
    old_input = builtins.input
    builtins.input = fake_input
    error = ''
    try:
        exec(compile(code, '<你的代码>', 'exec'), {'__name__': '__main__'})
    except SystemExit:
        pass
    except BaseException:
        etype, value, tb = sys.exc_info()
        frames = [f for f in traceback.extract_tb(tb) if f.filename == '<你的代码>']
        where = f'第 {frames[-1].lineno} 行：' if frames else ''
        error = where + ''.join(traceback.format_exception_only(etype, value)).strip()
    finally:
        sys.stdout, sys.stdin = old_out, old_in
        builtins.input = old_input
    return out.getvalue(), error
`)
      return py
    })()
    ready.catch(() => { ready = null })
  }
  return ready
}

self.onmessage = async (event) => {
  const { id, type, code, stdin } = event.data
  try {
    const py = await load()
    if (type === 'warmup') {
      self.postMessage({ id, ok: true })
      return
    }
    const run = py.globals.get('__run_case')
    const result = run(code, stdin)
    const [output, error] = result.toJs()
    result.destroy()
    run.destroy()
    self.postMessage({ id, ok: true, output, error })
  } catch (e) {
    self.postMessage({ id, ok: false, error: String(e && e.message || e) })
  }
}
