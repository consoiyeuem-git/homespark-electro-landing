export default function Home() {
  const highlights = [
    "Giao nhanh 2h tai noi thanh",
    "Bao hanh dien tu minh bach",
    "Dong bo nha bep den phong khach",
  ];

  const categories = [
    {
      name: "Nha bep thong minh",
      description: "Noi chien, may xay, bep tu va combo tiet kiem dien cho can ho hien dai.",
      accent: "Tu 899K",
    },
    {
      name: "Cham soc khong gian song",
      description: "May hut am, robot hut bui, quat dieu hoa va may loc khong khi ban chay.",
      accent: "Sale den 35%",
    },
    {
      name: "Do dien cham soc ca nhan",
      description: "May say toc, ban ui hoi nuoc, may rua mat va cac set qua tang gia dinh.",
      accent: "Tra gop 0%",
    },
  ];

  const stats = [
    { value: "12.500+", label: "Don hang giao thanh cong moi thang" },
    { value: "4.9/5", label: "Danh gia trung binh tu khach mua that" },
    { value: "36h", label: "Cam ket doi moi neu loi ky thuat" },
  ];

  const deals = [
    {
      title: "Combo bep thong minh",
      price: "4.290.000d",
      oldPrice: "6.150.000d",
      badge: "Tiet kiem 30%",
      features: ["Noi chien 8L", "May xay da nang", "Bao hanh 24 thang"],
    },
    {
      title: "Goi song xanh cho can ho",
      price: "5.490.000d",
      oldPrice: "7.890.000d",
      badge: "Qua tang lap dat",
      features: ["May loc khong khi", "Quat doi luu", "Cam bien PM2.5"],
    },
  ];

  const reasons = [
    {
      title: "Tu van dung nhu cau",
      copy: "Loc san pham theo dien tich, so thanh vien va ngan sach, giup mua dung ngay tu lan dau.",
    },
    {
      title: "Bao hanh de theo doi",
      copy: "Moi don hang deu co ma bao hanh, lich su giao hang va huong dan su dung ro rang.",
    },
    {
      title: "Uu dai theo mua",
      copy: "Combo tiet kiem, qua tang lap dat va nhac lai deal theo tung dip cao diem mua sam.",
    },
  ];

  const testimonials = [
    {
      name: "Chi Van Anh",
      role: "Me 2 be, Thu Duc",
      quote:
        "Mua combo nha bep xong thay nha gon hon han. Giao nhanh, nhan vien huong dan su dung rat de hieu.",
    },
    {
      name: "Anh Minh Khoa",
      role: "Chu can ho cho thue, Da Nang",
      quote:
        "Mua theo goi nen de dong bo thiet bi, gia tot hon mua le va rat de quan ly bao hanh.",
    },
  ];

  return (
    <main className="relative isolate overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.18),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.16),transparent_22%)]" />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 shadow-[0_12px_48px_rgba(8,15,30,0.22)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#22c55e,#f59e0b)] text-lg font-extrabold text-slate-950">
              HS
            </div>
            <div>
              <p className="font-heading text-lg font-bold text-white">HomeSpark</p>
              <p className="text-sm text-slate-300">Deal dien gia dung cho gia dinh hien dai</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
            <a className="rounded-full px-3 py-2 hover:bg-white/6" href="#danh-muc">
              Danh muc
            </a>
            <a className="rounded-full px-3 py-2 hover:bg-white/6" href="#uu-dai">
              Uu dai
            </a>
            <a className="rounded-full px-3 py-2 hover:bg-white/6" href="#danh-gia">
              Danh gia
            </a>
            <a
              className="rounded-full bg-[var(--color-accent)] px-4 py-2 font-bold text-slate-950 shadow-[0_12px_24px_rgba(34,197,94,0.28)] hover:-translate-y-0.5 hover:bg-[var(--color-accent-strong)]"
              href="#mua-ngay"
            >
              Nhan bao gia nhanh
            </a>
          </nav>
        </header>

        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200">
              Dot sale thang 7 | Giam toi 35% cho combo dien gia dung
            </div>

            <div className="space-y-5">
              <h1 className="font-heading text-balance text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-7xl">
                Sam do dien, gia dung thong minh de nha dep hon va song nhe hon.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--color-copy)] sm:text-xl">
                Chon nhanh cac goi san pham da duoc phoi san cho nha bep, phong khach
                va khu vuc cham soc ca nhan. De mua, de dung, de bao hanh.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                className="flex min-h-12 items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-3 text-base font-extrabold text-slate-950 shadow-[0_14px_30px_rgba(34,197,94,0.28)] hover:-translate-y-0.5 hover:bg-[var(--color-accent-strong)]"
                href="#uu-dai"
              >
                Xem deal hot hom nay
              </a>
              <a
                className="flex min-h-12 items-center justify-center rounded-full border border-white/14 bg-white/6 px-6 py-3 text-base font-bold text-white hover:-translate-y-0.5 hover:bg-white/10"
                href="#mua-ngay"
              >
                Nhan tu van theo ngan sach
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-white/10 bg-white/6 px-4 py-4 text-sm font-semibold text-slate-100 shadow-[var(--shadow-panel)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 top-8 h-24 w-24 rounded-full bg-amber-400/20 blur-2xl" />
            <div className="absolute -left-5 bottom-6 h-24 w-24 rounded-full bg-emerald-400/20 blur-2xl" />

            <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(30,41,59,0.96),rgba(12,19,36,0.98))] p-5 shadow-[var(--shadow-panel)]">
              <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[28px] bg-[linear-gradient(145deg,#f8fafc,#dbeafe)] p-5 text-slate-900">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
                        Combo noi bat
                      </p>
                      <h2 className="mt-3 font-heading text-2xl font-extrabold">
                        Bep dep don gian
                      </h2>
                    </div>
                    <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-extrabold text-white">
                      -30%
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-3xl bg-white p-4 shadow-lg">
                      <p className="text-sm text-slate-500">Noi chien 8L</p>
                      <p className="mt-8 font-heading text-xl font-extrabold">2.390.000d</p>
                    </div>
                    <div className="rounded-3xl bg-slate-900 p-4 text-white shadow-lg">
                      <p className="text-sm text-slate-300">May xay da nang</p>
                      <p className="mt-8 font-heading text-xl font-extrabold">1.490.000d</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-3xl bg-slate-950 px-4 py-4 text-white">
                    <p className="text-sm text-slate-300">Qua tang hom nay</p>
                    <p className="mt-1 font-bold">Tang bo hop dung do an + freeship noi thanh</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 rounded-[28px] bg-white/6 p-4">
                  <div className="rounded-[24px] border border-white/10 bg-white/8 p-4">
                    <p className="text-sm text-slate-300">Danh gia mua that</p>
                    <p className="mt-2 font-heading text-4xl font-extrabold text-white">4.9/5</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      92% khach quay lai de mua them combo ho tro phong khach va phong ngu.
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-amber-300/20 bg-amber-300/10 p-4 text-amber-50">
                    <p className="text-sm font-bold uppercase tracking-[0.16em]">Flash deal</p>
                    <p className="mt-2 font-heading text-2xl font-extrabold">02:14:18</p>
                    <p className="mt-2 text-sm text-amber-100/90">
                      Gia dac biet cho 50 don dau tien trong hom nay.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/8 bg-white/5">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-8 sm:px-8 lg:grid-cols-3 lg:px-10">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[28px] border border-white/8 bg-slate-950/35 px-5 py-5">
              <p className="font-heading text-3xl font-extrabold text-white">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="danh-muc"
        className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="flex flex-col gap-4 lg:max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">
            Danh muc mua nhanh
          </p>
          <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Nhieu goi san pham da duoc chon san theo nhu cau thuc te cua gia dinh.
          </h2>
          <p className="text-lg leading-8 text-slate-300">
            Khong can tu ghep tung mon. Mua theo bo de dong bo mau sac, tinh nang va muc
            chi phi ngay tu dau.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {categories.map((category, index) => (
            <article
              key={category.name}
              className="group rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(17,28,52,0.9),rgba(9,15,28,0.96))] p-6 shadow-[var(--shadow-panel)]"
            >
              <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 font-heading text-lg font-extrabold text-white">
                0{index + 1}
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">{category.name}</h3>
              <p className="mt-4 text-base leading-7 text-slate-300">{category.description}</p>
              <div className="mt-8 flex items-center justify-between">
                <span className="rounded-full bg-emerald-400/12 px-3 py-2 text-sm font-bold text-emerald-200">
                  {category.accent}
                </span>
                <a
                  className="rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-white hover:-translate-y-0.5 hover:bg-white/8"
                  href="#mua-ngay"
                >
                  Chon goi
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="uu-dai"
        className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-300">
              Uu dai hom nay
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
              Hai goi ban chay giup khach ra quyet dinh nhanh hon.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-300">
            Bo tri theo kieu review + trust badge de nguoi xem thay ngay gia tri, khuyen
            mai va quyen loi sau mua.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {deals.map((deal, index) => (
            <article
              key={deal.title}
              className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-[var(--shadow-panel)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-emerald-400/12 px-3 py-2 text-sm font-bold text-emerald-200">
                  {deal.badge}
                </span>
                <span className="text-sm font-semibold text-slate-300">Ma deal HS-0{index + 1}</span>
              </div>
              <h3 className="mt-5 font-heading text-3xl font-extrabold text-white">{deal.title}</h3>
              <div className="mt-5 flex items-end gap-3">
                <p className="font-heading text-4xl font-extrabold text-white">{deal.price}</p>
                <p className="pb-1 text-base font-semibold text-slate-400 line-through">
                  {deal.oldPrice}
                </p>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {deal.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 rounded-2xl border border-white/8 bg-slate-950/30 px-4 py-3"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  className="flex min-h-12 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-extrabold text-slate-950 hover:-translate-y-0.5 hover:bg-slate-100"
                  href="#mua-ngay"
                >
                  Nhan tu van combo
                </a>
                <a
                  className="flex min-h-12 items-center justify-center rounded-full border border-white/10 px-5 py-3 text-sm font-bold text-white hover:-translate-y-0.5 hover:bg-white/8"
                  href="#danh-gia"
                >
                  Xem review khach mua
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,17,31,0.98),rgba(18,29,50,0.95))] p-6 shadow-[var(--shadow-panel)]">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">
            Vi sao de chot don
          </p>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-white">
            Nguoi mua thay loi ich ro rang chi sau vai giay.
          </h2>
          <div className="mt-6 space-y-4">
            {reasons.map((reason) => (
              <div key={reason.title} className="rounded-[26px] border border-white/8 bg-white/5 p-5">
                <h3 className="font-heading text-xl font-bold text-white">{reason.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-300">{reason.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/6 p-6 shadow-[var(--shadow-panel)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-300">
                Quy trinh 3 buoc
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold text-white">
                Tu xem deal den giao hang rat gon.
              </h2>
            </div>
            <span className="rounded-full bg-white/8 px-4 py-2 text-sm font-semibold text-slate-200">
              Mua nhanh hon, hoi it hon
            </span>
          </div>

          <div className="mt-8 grid gap-4">
            {[
              {
                step: "01",
                title: "Chon khu vuc can nang cap",
                copy: "Nha bep, phong khach hay cham soc ca nhan. Moi khu vuc deu co goi goi y san.",
              },
              {
                step: "02",
                title: "Chon muc ngan sach",
                copy: "He thong chot nhanh cac combo phu hop va hien ro giam gia, qua tang va phi van chuyen.",
              },
              {
                step: "03",
                title: "Nhan xac nhan va lich giao",
                copy: "Tu van vien lien he lai de chot don, xac nhan ton kho va hen khung gio giao hang.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="grid gap-4 rounded-[26px] border border-white/8 bg-slate-950/30 p-5 sm:grid-cols-[84px_1fr]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 font-heading text-2xl font-extrabold text-white">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-base leading-7 text-slate-300">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="danh-gia"
        className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">
            Khach mua noi gi
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Social proof duoc dat truoc CTA de tang do tin cay.
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-[var(--shadow-panel)]"
              >
                <p className="text-lg leading-8 text-slate-100">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="mt-6">
                  <p className="font-heading text-xl font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-300">{testimonial.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="rounded-[30px] border border-emerald-400/20 bg-emerald-400/10 p-6 shadow-[var(--shadow-panel)]">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-100">
              Trust badge
            </p>
            <h3 className="mt-4 font-heading text-3xl font-extrabold text-white">
              100% hang chinh hang, doi moi nhanh neu loi ky thuat.
            </h3>
            <ul className="mt-6 space-y-3 text-base leading-7 text-emerald-50/90">
              <li>Tem bao hanh dien tu va thong tin nha phan phoi ro rang.</li>
              <li>Ho tro huong dan su dung video sau khi giao hang.</li>
              <li>Hoan tien neu giao sai san pham hoac tre hen qua muc cam ket.</li>
            </ul>
          </div>
        </div>
      </section>

      <section
        id="mua-ngay"
        className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(34,197,94,0.18),rgba(245,158,11,0.14),rgba(15,23,42,0.96))] p-6 shadow-[var(--shadow-panel)] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-100">
                Chot nhu cau trong 30 giay
              </p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                De lai nhu cau, doi ngu goi lai tu van combo phu hop trong 15 phut.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-100/86">
                Mau form duoc giu gon, chi hoi thong tin can thiet de giam ma sat va tang
                ti le de lai lead.
              </p>
            </div>

            <form className="grid gap-4 rounded-[30px] border border-white/10 bg-slate-950/40 p-5 backdrop-blur">
              <label className="grid gap-2 text-sm font-semibold text-slate-100">
                Ten cua ban
                <input
                  className="min-h-12 rounded-2xl border border-white/10 bg-white/8 px-4 text-base text-white placeholder:text-slate-400"
                  type="text"
                  placeholder="Vi du: Nguyen Minh"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-100">
                So dien thoai
                <input
                  className="min-h-12 rounded-2xl border border-white/10 bg-white/8 px-4 text-base text-white placeholder:text-slate-400"
                  type="tel"
                  placeholder="Vi du: 09xx xxx xxx"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-100">
                Nhu cau chinh
                <select className="min-h-12 rounded-2xl border border-white/10 bg-slate-900 px-4 text-base text-white">
                  <option>Nha bep thong minh</option>
                  <option>Khong gian song sach va mat</option>
                  <option>Do dien cham soc ca nhan</option>
                  <option>Can tu van theo ngan sach</option>
                </select>
              </label>
              <button
                className="mt-2 flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-white px-5 py-3 text-base font-extrabold text-slate-950 hover:-translate-y-0.5 hover:bg-slate-100"
                type="button"
              >
                Nhan tu van ngay
              </button>
              <p className="text-xs leading-6 text-slate-300">
                Bam gui la dong y de HomeSpark lien he xac nhan nhu cau va uu dai hien co.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
