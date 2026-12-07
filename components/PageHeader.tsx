import Link from "next/link";

type Props = { title: string; lede: string; crumb: string };

export default function PageHeader({ title, lede, crumb }: Props) {
  return (
    <header className="page-header">
      <div className="container">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
      </div>
    </header>
  );
}
