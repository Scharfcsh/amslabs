import Image from "next/image"

const columns = [
  { title: "Product", links: [["Nexus HRCMS", "https://hrcms.amslabs.in"]] },
  {
    title: "Company",
    links: [
      ["About", "#about"],
      ["Services", "#services"],
      ["Work", "#work"],
    ],
  },
  {
    title: "Contact",
    links: [
      ["Email", "mailto:contact@amslabs.in"],
      ["LinkedIn", "https://www.linkedin.com/company/amslabs/"],
    ],
  },
]

export function Footer() {
  return (
    <footer className="py-14 lg:py-16">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-[1fr_auto]">
          <div>
            <Image src="/logo.svg" alt="AMS Labs" width={163} height={40} unoptimized className="h-10 w-auto" />
            <p className="mt-5 max-w-[22rem] text-[15px] leading-relaxed text-muted-foreground">
              Custom software for businesses, and the team behind Nexus.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-10 text-[15px] sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-muted-foreground">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map(([label, href]) => {
                    const external = href.startsWith("http")
                    return (
                      <li key={label}>
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noreferrer" : undefined}
                          className="inline-block py-1.5 font-medium underline-offset-4 hover:underline"
                        >
                          {label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-14 border-t pt-6 text-sm text-muted-foreground">© 2026 AMS Labs</p>
      </div>
    </footer>
  )
}
