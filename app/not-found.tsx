import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <p className="section-kicker">404 / Not found</p>
      <h1>这里还没有内容。</h1>
      <p>页面可能已移动，也可能尚未开始构建。</p>
      <Link className="button button-primary" href="/">返回首页 ↗</Link>
    </div>
  );
}
