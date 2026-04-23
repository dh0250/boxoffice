import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Link href="/movie" className="content-row">
        박스오피스 영화 순위 보러 가기
      </Link>
    </>
  );
}
