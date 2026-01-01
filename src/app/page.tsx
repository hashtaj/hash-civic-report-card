import Link from "next/link";



export default function Home() {
  return (
    <div className="container mx-auto w-full flex flex-col pb-24 md:pb-8">
      {/* Hero */}
      <div className="px-4 pt-6 pb-2 md:text-center md:py-12">
        <h1 className="tracking-tight text-3xl md:text-5xl font-extrabold leading-tight text-left md:text-center">
          Governance by <br className="md:hidden" />
          <span className="text-primary"> The Numbers</span>
        </h1>
        <p className="text-muted-foreground mt-2 text-sm md:text-lg font-medium">
          Track real-time performance of global leaders.
        </p>
      </div>

      {/* Search */}
      <div className="px-4 py-4 md:max-w-xl md:mx-auto w-full">
        <label className="relative flex flex-col w-full group">
          <div className="flex w-full items-center rounded-2xl h-12 bg-card shadow-sm border border-border focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all overflow-hidden">
            <div className="text-muted-foreground flex items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="flex w-full min-w-0 flex-1 resize-none bg-transparent border-none focus:outline-0 focus:ring-0 h-full placeholder:text-muted-foreground px-3 text-base font-normal text-foreground"
              placeholder="Search leaders, countries..."
            />
            <div className="pr-4 text-muted-foreground">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "20px" }}
              >
                mic
              </span>
            </div>
          </div>
        </label>
      </div>

      {/* Toggles */}
      <div className="px-4 pb-6 md:max-w-md md:mx-auto w-full">
        <div className="flex h-12 w-full items-center justify-center rounded-xl bg-card p-1 border border-border">
          <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-primary has-[:checked]:shadow-md has-[:checked]:text-white text-muted-foreground transition-all duration-200">
            <span className="text-sm font-semibold truncate">Countries</span>
            <input
              className="invisible w-0 absolute"
              name="view_toggle"
              type="radio"
              value="Countries"
              defaultChecked
            />
          </label>
          <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-primary has-[:checked]:shadow-md has-[:checked]:text-white text-muted-foreground transition-all duration-200">
            <span className="text-sm font-semibold truncate">Leaders</span>
            <input
              className="invisible w-0 absolute"
              name="view_toggle"
              type="radio"
              value="Leaders"
            />
          </label>
        </div>
      </div>

      {/* Trending Reports */}
      <div className="flex flex-col gap-2 pb-6 md:pb-12">
        <div className="flex items-center justify-between px-4">
          <h3 className="text-lg font-bold leading-tight tracking-tight">
            Trending Reports
          </h3>
          <Link href="/compare" className="text-primary text-sm font-bold">
            View All
          </Link>
        </div>
        {/* Responsive Grid/Scroll */}
        <div className="flex overflow-x-auto gap-4 px-4 pb-2 no-scrollbar snap-x snap-mandatory md:grid md:grid-cols-3 lg:grid-cols-4 md:snap-none md:overflow-visible">
          {/* Card 1: USA */}
          <Link href="/country/usa" className="contents">
            <div className="snap-center shrink-0 w-[260px] md:w-full h-[340px] relative rounded-2xl overflow-hidden group cursor-pointer shadow-lg bg-card">
              <img
                alt="United States Capitol"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtt0aMo98STGcDPRlP0cXmXnqVA-2o0HtgViinjN1_7Az0JYZ0DHrIHN_5f3zuNR0sofL6HPNtCkigagxzrBaZqzJaYVa_SPcXsxf5_JdC_YRRAvGTNxN_wZlQweH-0HX4_5hXnX79v8JS6dUph9kwxXpO9VveEL3aZeG238ever8HAaaoM5HyIZG6xx-Yvh0yjU9w7kOzBijNbqUiEfJdltpLBNZlokbl--QO60MMHAkAO-94op9Eo9O52z4EzK6tI96XTBihPMTg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-2 py-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-green-400 text-sm">
                  trending_up
                </span>
                <span className="text-white text-xs font-bold">+2.4%</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <img
                    alt="USA Flag"
                    className="w-6 h-4 rounded-sm object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuABu0nbJXkV1sKFLK5UuV530OUWVB7yVjRn6hRy9aplMVQzCdPLEuPorzSEpHfMzI8F7P5con_LgUMwkyAwGF-ei4YRRJr-DrznV2pMjPsQPLrzDJi-gFx5ItH0e_KhxhirBgS4Pt0I5oFcCQYRDE8Jl7lwQ2vqwGrRhTyWn9FlkXAX0ifZxqaJW44b1dRedQbtJ2toWxpRjfR0CEYf_j9jVw89rXChQ-6yCl6yOZeN1aQEsjCyt3vJ8nZghsy0-WuenH2xrtsWFHjv"
                  />
                  <span className="text-sm font-medium opacity-90">
                    United States
                  </span>
                </div>
                <h4 className="text-2xl font-bold mb-3">Economic Score</h4>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-extrabold text-primary">
                    8.2
                  </span>
                  <span className="text-lg text-slate-300 mb-1">/ 10</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-1.5 mt-4 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full"
                    style={{ width: "82%" }}
                  ></div>
                </div>
              </div>
            </div>
          </Link>

          {/* Card 2: India */}
          <Link href="/leader/modi" className="contents">
            <div className="snap-center shrink-0 w-[260px] md:w-full h-[340px] relative rounded-2xl overflow-hidden group cursor-pointer shadow-lg bg-card">
              <img
                alt="Modi"
                className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn52LZ3xvOH5M59KrTy2fDn5Nwq9Ge2XRLtk3mZ2jTFMM0NSOQc1wJIqS0OZWQs0uY_40xDeNdN0QQzmaQXeDVMEm2o4FdGBuPIY7yw4FT3C3dTnzBIK-y2pWqV9sNZ_46kWeeLTIjw_W-q2j164r7F9MJkYTRYmLtt8WjirFa0kcKqunjH-x2cR7vAUSvoQxVn4aqA53nGz5s5Q1L0Jwu2AsqYnwHS0Gy3gg5RfzHI9dVp-6taGRIocEDIlfFocsdPTTMlA1uMTpU"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 right-[-20px] h-3/4 w-3/4 opacity-40 mix-blend-overlay">
                <img alt="Silhouette" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9yH30PE3vG70vZ3tgu-NqaMu0odp50mqC60Gi5UK0HfVUm3DpY3Auk6TG9hlyLC2RbWpnG6Z2TV-ey_xM5EQuTfDRcsclghDwDlSwQsWajLhjFVr2lUvMVeRKuIJMX8M1AtcTPtv-EzqVaZ2YLPP6xjwQ8M7TEXgXguXikvtL9wsuNijE6LeWQXvFscsVKmTYMqDayUIo_pEYXhXiritRlZpLpf29F1Eg_74fMiNYIg_1uxxfCie9u5zXWdCdOxtVysX35P5bLC_3" />
              </div>
              <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-2 py-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-green-400 text-sm">
                  check_circle
                </span>
                <span className="text-white text-xs font-bold">High</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white z-10">
                <div className="flex items-center gap-2 mb-2">
                  <img
                    alt="India Flag"
                    className="w-6 h-4 rounded-sm object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcAVUX3AqNSCLlltz0mrZG1fzp-PsreBCZd01neQByiUlg2qWeu73ULHDnOuKT8eIyX6Z1M-M07-h5VzR2eqCy6LNIp1Ecp4PBwBbbZVvD0ck9yJMP63voLculCzF7VNuayloiXDeQiZujNMIn483-ptUQ0aCBuasDM_gKW-0KT3aFqRJGLl_-hiZrQpCmIxQ-r7P2nos8P6RtwPZmfJ2tImWI_OzP9PFv9841O2WXOJ59IVkrjHTlBkkFRznTd_RKBs4KF-CetrbN"
                  />
                  <span className="text-sm font-medium opacity-90">India</span>
                </div>
                <h4 className="text-xl font-bold mb-1">Narendra Modi</h4>
                <p className="text-xs text-slate-300 mb-3 uppercase tracking-wider">
                  Prime Minister
                </p>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">Approval</span>
                  <span className="text-lg font-bold text-green-400">76%</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-green-500 h-full rounded-full"
                    style={{ width: "76%" }}
                  ></div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Browse Metrics */}
      <div className="px-4 pb-8 md:pb-12">
        <h3 className="text-lg font-bold leading-tight tracking-tight mb-4">
          Browse Metrics
        </h3>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {[
            { label: "Economy", icon: "attach_money", color: "text-primary" },
            { label: "Health", icon: "medical_services", color: "text-red-500" },
            { label: "Policy", icon: "public", color: "text-purple-500" },
            { label: "Climate", icon: "eco", color: "text-green-500" },
          ].map((metric) => (
            <button key={metric.label} className="flex flex-col items-center gap-2 group">
              <div className={`w-14 h-14 rounded-2xl bg-card flex items-center justify-center ${metric.color} group-hover:bg-primary group-hover:text-white transition-colors duration-200 shadow-sm border border-border`}>
                <span className="material-symbols-outlined">{metric.icon}</span>
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {metric.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recently Updated */}
      <div className="px-4 pb-6">
        <h3 className="text-lg font-bold leading-tight tracking-tight mb-4">
          Recently Updated
        </h3>
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:grid-cols-3">
          {/* Item 1 */}
          <div className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden shrink-0">
              <img
                alt="France Flag"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM186tozrHsR3hvrFnFCAT3IMbjLro4p2qjfHLWpqEOOan56F3nnA1no79uq_3i73JTreVdt8lcbED6dEwBaFYAvGVqd3rGyy_ia-JA1D73wi1q4eH-OsVmS76TqE49DZLTfux4Uj3G2j0Sf_O8ubqPzFI9FpHop6viKrkJKbhmk6hRYiQkBWLB-s6q1Zx3PiNRCRp-UI-JoxDUsibsOVNm2cmA83NXN1s6xpe9to-b0baXufQwYm12BfMoFY8yDZB8sox7mQeuXpx"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold truncate">France</h4>
              <p className="text-xs text-muted-foreground truncate">
                Education score updated
              </p>
            </div>
            <div className="flex flex-col items-end shrink-0">
              <span className="text-xs font-bold text-green-500">+1.2</span>
              <span className="text-[10px] text-muted-foreground">2m ago</span>
            </div>
          </div>
          {/* Item 2 */}
          <div className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden shrink-0">
              <img
                alt="Brazil Flag"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFhtNXRetdnvAFGeUTrutsqenjXHX7cxdXDGmC8Si6ZWU7XHjhiXkFNs7BbdkzDcF78RwFpTqVOopABMMDgTTUjAAPGPZoBQmXVR9wXBijsVqvSHJ-XO2T-lWl7sKENs9pFDKsJDiUqs-e4EbbcSlQt54jI4cAupXAKxdXVDjncK6I-GFZOA1GmKmBI9rE18T_WynozbA3PJwbJzfZyLdoG7lMWmWsnV4PRVprN4IGmS3Ah1tptGhuy0AwPVDCwtVkB4o3eaNeJPQP"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold truncate">Brazil</h4>
              <p className="text-xs text-muted-foreground truncate">
                Environmental regulation
              </p>
            </div>
            <div className="flex flex-col items-end shrink-0">
              <span className="text-xs font-bold text-red-500">-0.5</span>
              <span className="text-[10px] text-muted-foreground">15m ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
