import Link from "next/link";
import { Globe2, Mail, MapPin, PhoneCall, ShieldCheck, Truck, Wallet } from "lucide-react";

export function Footer({
  hotline,
  email,
  address,
}: {
  hotline: string;
  email: string;
  address: string;
}) {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="rounded-[28px] bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-emerald-300" />
            <p className="font-heading text-xl font-bold text-white">Chính hãng minh bạch</p>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Kích hoạt bảo hành điện tử, đồng kiểm trước khi thanh toán và đổi mới nhanh nếu
            có lỗi kỹ thuật trong thời gian cam kết.
          </p>
        </div>
        <div className="rounded-[28px] bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <Truck className="h-6 w-6 text-amber-300" />
            <p className="font-heading text-xl font-bold text-white">Giao nhanh & lắp đặt</p>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Giao nhanh nội thành, hỗ trợ lắp đặt, hướng dẫn sử dụng và nhắc lịch thay lõi,
            thay màng lọc khi cần.
          </p>
        </div>
        <div className="rounded-[28px] bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <Wallet className="h-6 w-6 text-rose-300" />
            <p className="font-heading text-xl font-bold text-white">Thanh toán linh hoạt</p>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Hỗ trợ COD, chuyển khoản, VNPay, Momo và trả góp 0% cho nhiều nhóm sản phẩm.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_0.9fr_1fr] lg:px-8">
        <div>
          <h3 className="font-heading text-2xl font-extrabold text-white">ĐIỆN MÁY THỦY ĐẠM</h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Website thương mại điện tử điện máy và gia dụng hiện đại, tối ưu trải nghiệm
            tìm kiếm, mua sắm và quản trị nội dung bằng Sanity CMS.
          </p>
          <div className="mt-5 space-y-3 text-sm text-slate-300">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-rose-400" />
              <span>{address}</span>
            </p>
            <p className="flex items-center gap-3">
              <PhoneCall className="h-4 w-4 text-rose-400" />
              <span>{hotline}</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-rose-400" />
              <span>{email}</span>
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold text-white">Danh mục nổi bật</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <Link href="/danh-muc/noi-com-dien" className="block hover:text-white">
              Nồi cơm điện
            </Link>
            <Link href="/danh-muc/bep-tu" className="block hover:text-white">
              Bếp từ
            </Link>
            <Link href="/danh-muc/may-loc-khong-khi" className="block hover:text-white">
              Máy lọc không khí
            </Link>
            <Link href="/danh-muc/may-hut-bui" className="block hover:text-white">
              Máy hút bụi
            </Link>
            <Link href="/danh-muc/do-gia-dung-thong-minh" className="block hover:text-white">
              Đồ gia dụng thông minh
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold text-white">Hỗ trợ khách hàng</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <Link href="/blog/chinh-sach-giao-hang-lap-dat" className="block hover:text-white">
              Giao hàng & lắp đặt
            </Link>
            <Link href="/gio-hang" className="block hover:text-white">
              Giỏ hàng & thanh toán
            </Link>
            <Link href="/tai-khoan" className="block hover:text-white">
              Tài khoản khách hàng
            </Link>
            <Link href="/admin" className="block hover:text-white">
              Dashboard quản trị
            </Link>
            <Link href="/studio" className="block hover:text-white">
              Sanity CMS
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold text-white">Kết nối & nội dung</h4>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <Link href="/tin-tuc" className="block hover:text-white">
              Tin tức khuyến mãi
            </Link>
            <Link href="/blog" className="block hover:text-white">
              Blog mẹo sử dụng
            </Link>
            <Link href="/wishlist" className="block hover:text-white">
              Danh sách yêu thích
            </Link>
            <a href="https://facebook.com" className="inline-flex items-center gap-2 hover:text-white">
              <Globe2 className="h-4 w-4" />
              Kenh social thuong hieu
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-400">
        © 2026 Điện Máy Thủy Đạm. Website demo thương mại điện tử bằng Next.js 15, Sanity
        CMS và Tailwind CSS.
      </div>
    </footer>
  );
}
