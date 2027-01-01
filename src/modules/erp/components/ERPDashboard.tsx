import erpDashboard from  '../../../assets/images/erpDashboard.png'

export function ERPDashboard(){
    return(
        <section className="container-tajin py-20 md:py-28">
        <div className="overflow-hidden rounded-3xl border border-border bg-[#f1f4f7] p-3 shadow-(--shadow-lg) md:p-5">
          <img src={erpDashboard} alt="THIJAR ERP dashboard showing financial summary, sales overview, financial activity, and stock" className="w-full rounded-2xl border border-border object-cover" />
        </div>
        <div className="mt-5 flex flex-col justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <span className="font-mono-brand tracking-[.14em] text-accent">THIJAR ERP / LIVE BUSINESS OVERVIEW</span>
          <span>Accounting, billing, stock, and reporting — together.</span>
        </div>
      </section>
    )
}