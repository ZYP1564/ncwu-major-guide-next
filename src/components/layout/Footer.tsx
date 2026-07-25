import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold text-sm mb-3 text-slate-900 dark:text-slate-100">关于本站</h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><Link href="/" className="hover:text-primary-600">首页</Link></li>
              <li><Link href="/?flagship=1" className="hover:text-primary-600">王牌专业</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-slate-900 dark:text-slate-100">数据来源</h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><a href="https://www.ncwu.edu.cn" target="_blank" rel="noopener" className="hover:text-primary-600">学校官网</a></li>
              <li><a href="https://zhaosheng.ncwu.edu.cn" target="_blank" rel="noopener" className="hover:text-primary-600">招生信息网</a></li>
              <li><a href="https://www.chsi.com.cn" target="_blank" rel="noopener" className="hover:text-primary-600">阳光高考</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-slate-900 dark:text-slate-100">友情链接</h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><a href="https://www.moe.gov.cn" target="_blank" rel="noopener" className="hover:text-primary-600">教育部</a></li>
              <li><a href="https://gaokao.chsi.com.cn" target="_blank" rel="noopener" className="hover:text-primary-600">阳光高考网</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-slate-900 dark:text-slate-100">声明</h4>
            <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
              非官方学生项目<br />数据仅供参考<br />请以学校官方信息为准
            </p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
          <p>© 2026 华水专业指南 · 华水小鹏制作 · 内容仅供参考</p>
        </div>
      </div>
    </footer>
  );
}
